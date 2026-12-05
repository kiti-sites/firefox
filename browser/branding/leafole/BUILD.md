# Leafole Browser — M0/M1 (Build Foundation + Branding)

## Status

- M0/M1 source changes prepared in this checkout.
- **Build/launch not completed in this environment** because MozillaBuild is not installed (see Validation).

## What was added

- `browser/branding/leafole/` — Leafole branding package (name, icons, about branding, installer metadata, default prefs).
- `browser/branding/leafole/pref/leafole.js` — Leafole default prefs (vertical tabs enabled via existing Firefox prefs, no Leafole telemetry, no sponsored new-tab content).
- `browser/branding/leafole/mozconfig.leafole` — canonical mozconfig (keep this one).

## Windows build prerequisites (verify before building)

Required (Mozilla Firefox Windows build requirements for Gecko/Firefox 164.0a1 source):

- MozillaBuild (mach on Windows requires it; default `C:\mozilla-build`, or set `MOZILLABUILD`). Install from the official Mozilla source: https://ftp.mozilla.org/pub/mozilla/libraries/win32/MozillaBuildSetup-Latest.exe (verify against Mozilla's build docs before use).
- Visual Studio 2022 (or supported VS Build Tools) with Desktop development with C++, MSVC v143 toolchain, and Windows 10/11 SDK (10.0.22621+ recommended by Mozilla docs).
- Enough disk space (~40GB+ full build; less for artifact builds).
- `mach bootstrap` installs Rust/Node/tooling as needed.

Do not download executables from unofficial sources. Do not run installers automatically without authorization.

Bootstrap (from MozillaBuild/start-shell environment, after install):

```powershell
./mach bootstrap --application-choice=browser_artifact_mode
```

## Reproducible build (artifact, recommended for M0/M1)

PowerShell:

```powershell
$env:MOZCONFIG = "$PWD\browser\branding\leafole\mozconfig.leafole"
./mach build
```

cmd:

```cmd
set MOZCONFIG=%CD%\browser\branding\leafole\mozconfig.leafole
mach build
```

Run:

```powershell
$env:MOZCONFIG = "$PWD\browser\branding\leafole\mozconfig.leafole"
./mach run
```

## Validation checklist

- [ ] `./mach build` completes successfully.
- [ ] `./mach run` launches Leafole Browser.
- [ ] Window/title/about shows "Leafole Browser" / Leafole Labs.
- [ ] Vertical tabs are enabled by default (`sidebar.revamp=true`, `sidebar.verticalTabs=true`).
- [ ] Normal browsing, tabs, settings, and DevTools open.
- [ ] No new Leafole telemetry/sponsored defaults added.

## Environment validation (this session)

- Firefox source: `164.0a1` (local checkout).
- Python: `C:\Users\rafae\AppData\Local\Programs\Python\Python312\python.exe`.
- Git: `C:\Program Files\Git\cmd\git.exe`.
- Visual Studio directory present: `C:\Program Files\Microsoft Visual Studio\2022` and `C:\Program Files (x86)\Microsoft Visual Studio\2022`.
- Windows SDK present: `C:\Program Files (x86)\Windows Kits\10`.
- MozillaBuild: **NOT FOUND** at `C:\mozilla-build` (blocker). `mach` exits with: `AssertionError: MozillaBuild was not found at "C:\mozilla-build"`.
- Build attempted: no (blocked before configure/build).
- Launch attempted: no (blocked).

## Known limitations / TODO

- macOS-specific branding binaries copied from the unofficial template (`.icns`, `Assets.car`) still need original Leafole replacements before macOS packaging.
- Installer/update URLs and certificate/signing metadata are Leafole placeholders; no update channel or signing infrastructure is configured.
- `MOZ_APP_VENDOR` is implied as `Mozilla` by `browser/moz.configure`; the canonical Leafole mozconfig exports `MOZ_APP_VENDOR="Leafole Labs"` for Leafole builds. Confirm effective vendor in built metadata.
- Full (non-artifact) release build and installer signing not validated.
