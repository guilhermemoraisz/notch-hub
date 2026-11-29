# Bluetooth battery helper for Notch Hub. Reads the same device properties the
# Windows Settings "Bluetooth & devices" page shows, through CfgMgr32 (fast,
# unlike Get-PnpDevice/CIM which take seconds).
#
# stdout: one JSON line {"devices":[{id,name,kind,battery}]} at start and
#         whenever the list of connected devices or a battery level changes.
# Exits on its own when the owner (Electron) process is gone.
param([Parameter(Mandatory = $true)][int]$OwnerPid)

$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false

Add-Type -WarningAction SilentlyContinue -TypeDefinition @'
using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.InteropServices;
using System.Text;

namespace NotchHub {
  public static class Batteries {
    [StructLayout(LayoutKind.Sequential)]
    struct DEVPROPKEY { public Guid fmtid; public uint pid; public DEVPROPKEY(string g, uint p) { fmtid = new Guid(g); pid = p; } }

    [DllImport("cfgmgr32.dll", CharSet = CharSet.Unicode)]
    static extern int CM_Get_Device_ID_List_SizeW(out uint len, string filter, uint flags);
    [DllImport("cfgmgr32.dll", CharSet = CharSet.Unicode)]
    static extern int CM_Get_Device_ID_ListW(string filter, char[] buffer, uint len, uint flags);
    [DllImport("cfgmgr32.dll", CharSet = CharSet.Unicode)]
    static extern int CM_Locate_DevNodeW(out uint devInst, string id, uint flags);
    [DllImport("cfgmgr32.dll", CharSet = CharSet.Unicode)]
    static extern int CM_Get_DevNode_PropertyW(uint devInst, ref DEVPROPKEY key, out uint type, byte[] buffer, ref uint size, uint flags);

    const uint CM_GETIDLIST_FILTER_ENUMERATOR = 0x1;
    const uint CM_GETIDLIST_FILTER_PRESENT = 0x100;

    static DEVPROPKEY BatteryKey = new DEVPROPKEY("104EA319-6EE2-4701-BD47-8DDBF425BBE5", 2);
    static DEVPROPKEY ConnectedKey = new DEVPROPKEY("83DA6326-97A6-4088-9453-A1923F573B29", 15);
    static DEVPROPKEY FriendlyNameKey = new DEVPROPKEY("A45C254E-DF1C-4EFD-8020-67D146A850E0", 14);
    static DEVPROPKEY DeviceDescKey = new DEVPROPKEY("A45C254E-DF1C-4EFD-8020-67D146A850E0", 2);
    static DEVPROPKEY ClassGuidKey = new DEVPROPKEY("A45C254E-DF1C-4EFD-8020-67D146A850E0", 10);
    static DEVPROPKEY ContainerKey = new DEVPROPKEY("8C7ED206-3F8A-4827-B3AB-AE9E1FAEFC6C", 2);
    static DEVPROPKEY ClassOfDeviceKey = new DEVPROPKEY("2BD67D8B-8BEB-48D5-87E0-6CDA3428040A", 10);

    static readonly Guid MouseClass = new Guid("4D36E96F-E325-11CE-BFC1-08002BE10318");
    static readonly Guid KeyboardClass = new Guid("4D36E96B-E325-11CE-BFC1-08002BE10318");
    static readonly Guid MediaClass = new Guid("4D36E96C-E325-11CE-BFC1-08002BE10318");

    class Node { public string Id; public Guid Container; public Guid Class; public int Battery = -1; public bool Connected; public string Name; public uint Cod; }

    static byte[] Prop(uint inst, DEVPROPKEY key) {
      uint type, size = 0;
      CM_Get_DevNode_PropertyW(inst, ref key, out type, null, ref size, 0);
      if (size == 0) return null;
      var buf = new byte[size];
      return CM_Get_DevNode_PropertyW(inst, ref key, out type, buf, ref size, 0) == 0 ? buf : null;
    }

    static string Str(uint inst, DEVPROPKEY key) {
      var b = Prop(inst, key);
      return b == null ? null : Encoding.Unicode.GetString(b).TrimEnd('\0');
    }

    static IEnumerable<string> Ids(string enumerator) {
      uint len;
      uint flags = CM_GETIDLIST_FILTER_ENUMERATOR | CM_GETIDLIST_FILTER_PRESENT;
      if (CM_Get_Device_ID_List_SizeW(out len, enumerator, flags) != 0 || len == 0) return new string[0];
      var buf = new char[len];
      if (CM_Get_Device_ID_ListW(enumerator, buf, len, flags) != 0) return new string[0];
      return new string(buf).Split(new[] { '\0' }, StringSplitOptions.RemoveEmptyEntries);
    }

    static Node Read(string id) {
      uint inst;
      if (CM_Locate_DevNodeW(out inst, id, 0) != 0) return null;
      var container = Prop(inst, ContainerKey);
      if (container == null || container.Length != 16) return null;
      var n = new Node { Id = id, Container = new Guid(container) };
      var cls = Prop(inst, ClassGuidKey);
      if (cls != null && cls.Length == 16) n.Class = new Guid(cls);
      var bat = Prop(inst, BatteryKey);
      if (bat != null && bat.Length >= 1) n.Battery = bat[0];
      var conn = Prop(inst, ConnectedKey);
      n.Connected = conn != null && conn.Length >= 1 && conn[0] != 0;
      var cod = Prop(inst, ClassOfDeviceKey);
      if (cod != null && cod.Length >= 4) n.Cod = BitConverter.ToUInt32(cod, 0);
      n.Name = Str(inst, FriendlyNameKey) ?? Str(inst, DeviceDescKey);
      return n;
    }

    static string Json(string s) {
      var sb = new StringBuilder("\"");
      foreach (var c in s ?? "") {
        if (c == '"' || c == '\\') sb.Append('\\').Append(c);
        else if (c < 0x20) sb.AppendFormat("\\u{0:x4}", (int)c);
        else sb.Append(c);
      }
      return sb.Append('"').ToString();
    }

    // The physical device is the container: its Bluetooth node has the name and
    // battery, its HID/audio children tell what kind of device it is.
    public static string Scan() {
      var nodes = new List<Node>();
      foreach (var e in new[] { "BTHLE", "BTHENUM", "HID", "BTHHFENUM" })
        foreach (var id in Ids(e)) { var n = Read(id); if (n != null) nodes.Add(n); }

      var order = new List<KeyValuePair<int, string>>();
      foreach (var g in nodes.GroupBy(n => n.Container)) {
        var withBattery = g.Where(n => n.Battery >= 0 && n.Battery <= 100).ToList();
        if (withBattery.Count == 0 || !g.Any(n => n.Connected)) continue;
        var bt = g.Where(n => n.Id.StartsWith("BTHLE\\DEV_", StringComparison.OrdinalIgnoreCase) || n.Id.StartsWith("BTHENUM\\DEV_", StringComparison.OrdinalIgnoreCase)).FirstOrDefault();
        var name = (bt ?? withBattery[0]).Name;
        uint cod = g.Select(n => n.Cod).FirstOrDefault(c => c != 0);
        uint major = (cod >> 8) & 0x1F;
        uint minor = (cod >> 6) & 0x3;
        string kind;
        int rank;
        // A mouse often also exposes a keyboard collection, so mouse wins.
        if (g.Any(n => n.Class == MouseClass) || (major == 5 && minor == 2)) { kind = "mouse"; rank = 1; }
        else if (g.Any(n => n.Class == KeyboardClass) || (major == 5 && (minor & 1) == 1)) { kind = "keyboard"; rank = 0; }
        else if (major == 4 || g.Any(n => n.Class == MediaClass)) { kind = "headset"; rank = 2; }
        else { kind = "other"; rank = 3; }
        var json = "{\"id\":" + Json(g.Key.ToString()) + ",\"name\":" + Json(name) + ",\"kind\":\"" + kind + "\",\"battery\":" + withBattery.Min(n => n.Battery) + "}";
        order.Add(new KeyValuePair<int, string>(rank * 1000 + order.Count, json));
      }
      return "{\"devices\":[" + string.Join(",", order.OrderBy(p => p.Key).Select(p => p.Value)) + "]}";
    }
  }
}
'@

$last = $null
while ($true) {
  try {
    $line = [NotchHub.Batteries]::Scan()
    if ($line -ne $last) {
      [Console]::Out.WriteLine($line)
      [Console]::Out.Flush()
      $last = $line
    }
  } catch {
    [Console]::Error.WriteLine($_.Exception.Message)
  }
  # Battery levels move slowly; this mostly catches a headset connecting.
  for ($i = 0; $i -lt 15; $i++) {
    if (-not (Get-Process -Id $OwnerPid -ErrorAction SilentlyContinue)) { exit 0 }
    Start-Sleep -Seconds 1
  }
}
