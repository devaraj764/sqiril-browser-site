// What the landing and download pages show: the version (content/version.json, see scripts/sync-docs.mjs) and the installers.
// File names match "artifactName" in the app's package.json "build" section; the release workflow attaches them to the
// GitHub release tagged v<version>, and the pages workflow copies them into downloads/ so the download page serves
// them itself (no redirect to GitHub).
export const VERSION = import.meta.env.SQIRIL_VERSION || '0.0.0';
export const REPO = 'https://github.com/devaraj764/sqiril-browser';
export const RELEASES = `${REPO}/releases`;
const BASE = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
const file = (name) => `${BASE}downloads/${name}`;

export const PLATFORMS = [
  {
    id: 'mac', name: 'macOS', needs: 'macOS 12 or newer',
    files: [
      { label: 'Apple silicon', detail: 'M1 and newer · .dmg', href: file(`Sqiril-Browser-${VERSION}-mac-arm64.dmg`) },
      { label: 'Intel', detail: 'x64 · .dmg', href: file(`Sqiril-Browser-${VERSION}-mac-x64.dmg`) },
    ],
    steps: ['Open the .dmg and drag Sqiril Browser into Applications.', 'The first time, open System Settings › Privacy & Security and press Open Anyway (builds are not notarized yet).'],
  },
  {
    id: 'windows', name: 'Windows', needs: 'Windows 10 or 11, 64-bit',
    files: [{ label: 'Installer', detail: 'x64 · .exe', href: file(`Sqiril-Browser-${VERSION}-windows-x64-setup.exe`) }],
    steps: ['Run the installer. It installs for your user, no admin rights needed.', 'If SmartScreen warns, choose More info, then Run anyway (builds are not signed yet).'],
  },
  {
    id: 'linux', name: 'Linux', needs: '64-bit, any distribution',
    files: [
      { label: 'AppImage', detail: 'Any distribution · x86_64', href: file(`Sqiril-Browser-${VERSION}-linux-x86_64.AppImage`) },
      { label: 'Debian / Ubuntu', detail: '.deb · amd64', href: file(`sqiril-browser_${VERSION}_amd64.deb`) },
    ],
    steps: ['AppImage: chmod +x the file, then run it. It needs FUSE 2 (Ubuntu 24: apt install libfuse2t64).', '.deb: sudo apt install ./sqiril-browser_*.deb'],
  },
];
