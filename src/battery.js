const { spawn } = require('child_process');
const path = require('path');
const readline = require('readline');

// PowerShell cannot read files inside an asar archive.
const SCRIPT = path.join(__dirname, 'battery-watcher.ps1').replace('app.asar', 'app.asar.unpacked');
const KINDS = new Set(['keyboard', 'mouse', 'headset', 'other']);

/**
 * Starts the Bluetooth battery watcher (see battery-watcher.ps1).
 * onDevices(devices) fires with the connected devices that report a battery:
 * [{ id, name, kind: 'keyboard'|'mouse'|'headset'|'other', battery: 0-100 }].
 * Returns a function that stops the helper.
 */
function startBatteryWatcher({ onDevices }) {
  const proc = spawn(
    'powershell.exe',
    ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', SCRIPT, '-OwnerPid', String(process.pid)],
    { windowsHide: true },
  );
  proc.stdout.setEncoding('utf8');

  readline.createInterface({ input: proc.stdout }).on('line', (line) => {
    try {
      const devices = (JSON.parse(line).devices ?? []).filter(
        (d) => typeof d.id === 'string' && KINDS.has(d.kind) && Number.isInteger(d.battery),
      );
      onDevices(devices);
    } catch {
      /* ignore non-JSON noise */
    }
  });

  let stderr = '';
  proc.stderr.on('data', (d) => (stderr += d));
  proc.on('exit', (code) => {
    if (code) console.error(`[battery] helper saiu (código ${code}) ${stderr.trim().slice(0, 500)}`);
    onDevices([]);
  });

  return () => {
    if (proc.exitCode === null) proc.kill();
  };
}

module.exports = { startBatteryWatcher };
