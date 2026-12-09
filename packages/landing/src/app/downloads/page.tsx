import type { Metadata } from 'next';
import Link from 'next/link';
import type { FC } from 'react';
import {
  PiAppleLogo,
  PiCode,
  PiLinuxLogo,
  PiPuzzlePiece,
  PiTerminal,
  PiWatch,
  PiWindowsLogo,
} from 'react-icons/pi';
import { SiJetbrains } from 'react-icons/si';

import DownloadsTemplate from '@/components/templates/DownloadsTemplate';
import type { DownloadCell } from '@/components/templates/DownloadsTemplate';

export const metadata: Metadata = {
  title: 'Downloads',
  description:
    'Download compiled .prg watchfaces for the Garmin Forerunner 55, the monkey CLI, and the VS Code, Zed, and JetBrains editor extensions.',
  alternates: { canonical: '/downloads/' },
};

const REPO = 'https://github.com/hieudoanm/companion.garmin.com';
const RELEASES = `${REPO}/releases/latest/download`;
const RELEASE_PAGE = `${REPO}/releases/latest`;

const WATCHFACES = [
  'barcode',
  'binary',
  'chronograph',
  'compass',
  'dotmatrix',
  'ecg',
  'hands',
  'maximalism',
  'minimalism',
  'moon',
  'pie',
  'rings',
  'roman',
  'spiral',
  'split',
  'timezones',
];

const WATCH: DownloadCell[] = [
  {
    name: 'Forerunner 55',
    icon: PiWatch,
    desc: '16 compiled .prg watchfaces for the Garmin Forerunner 55 (240×240 MIP), built by CI on every push to master.',
    assets: WATCHFACES.map((slug) => ({
      label: slug,
      href: `${RELEASES}/garmin-${slug}.prg`,
    })),
  },
];

const CLI: DownloadCell[] = [
  {
    name: 'macOS',
    icon: PiAppleLogo,
    desc: 'Apple Silicon and Intel Macs.',
    assets: [
      {
        label: 'Apple Silicon',
        href: `${RELEASES}/cli-monkey-aarch64-apple-darwin`,
      },
      { label: 'Intel', href: `${RELEASES}/cli-monkey-x86_64-apple-darwin` },
    ],
  },
  {
    name: 'Linux',
    icon: PiLinuxLogo,
    desc: 'x86_64 and ARM64 GNU/Linux distributions.',
    assets: [
      {
        label: 'x86_64',
        href: `${RELEASES}/cli-monkey-x86_64-unknown-linux-gnu`,
      },
      {
        label: 'ARM64',
        href: `${RELEASES}/cli-monkey-aarch64-unknown-linux-gnu`,
      },
    ],
  },
  {
    name: 'Windows',
    icon: PiWindowsLogo,
    desc: 'Windows 10/11, x86_64 and ARM64.',
    assets: [
      {
        label: '.exe',
        href: `${RELEASES}/cli-monkey-x86_64-pc-windows-msvc.exe`,
      },
      {
        label: 'ARM64 (.exe)',
        href: `${RELEASES}/cli-monkey-aarch64-pc-windows-msvc.exe`,
      },
    ],
  },
];

const EDITOR_EXT: DownloadCell[] = [
  {
    name: 'VS Code',
    icon: PiCode,
    desc: 'Visual Studio Code extension — lint, format, and preview Monkey C/Jungle.',
    assets: [
      {
        label: 'VS Code (.vsix)',
        href: `${RELEASES}/extension-vscode-monkey-c.vsix`,
      },
    ],
  },
  {
    name: 'Zed',
    icon: PiTerminal,
    desc: 'Zed editor extension — Tree-sitter grammar, themes, and runtime preview tasks.',
    assets: [
      {
        label: 'Zed (.tar.gz)',
        href: `${RELEASES}/extension-zed-monkey-c.tar.gz`,
      },
    ],
  },
  {
    name: 'JetBrains',
    icon: SiJetbrains,
    desc: 'IntelliJ Platform plugin for JetBrains IDEs — versioned asset on the release page.',
    assets: [{ label: 'JetBrains (.zip)', href: RELEASE_PAGE }],
  },
];

const Downloads: FC = () => (
  <DownloadsTemplate
    title="Downloads"
    tagline="Compiled watchfaces for the Garmin Forerunner 55, the monkey toolchain CLI, and editor extensions — everything from the latest release."
    releaseUrl={RELEASE_PAGE}
    sections={[
      { icon: PiTerminal, title: 'CLI', cells: CLI, dropdown: true },
      { icon: PiPuzzlePiece, title: 'Editors Extensions', cells: EDITOR_EXT },
      { icon: PiWatch, title: 'Watch', cells: WATCH, dropdown: true },
    ]}
    panels={[
      {
        icon: PiWatch,
        title: 'Install on your watch',
        body: (
          <>
            Connect the Forerunner 55 over USB and copy the <code>.prg</code>{' '}
            file into the <code>GARMIN/APPS</code> folder, then eject safely.
            These builds are signed with an ephemeral CI key — fine for
            sideloading, but they cannot go to the Connect IQ store. See the{' '}
            <Link href="/gallery/" className="text-primary">
              gallery
            </Link>{' '}
            for previews and the{' '}
            <Link href="/docs/" className="text-primary">
              build docs
            </Link>{' '}
            to compile your own.
          </>
        ),
        command:
          'cp garmin-hands.prg /Volumes/GARMIN/APPS/\n# safely eject, then pick the watchface in watch settings',
      },
    ]}
  />
);

export default Downloads;
