<script>
  import { t } from '../i18n.js'
  import { Terminal, Router, GitFork, Smartphone, Monitor, LayoutDashboard, Download as DownloadIcon, Copy, Check } from '@lucide/svelte'
  let { lang } = $props()
  const tr = (k) => t(lang, k)

  const BETA_TAG = 'v0.9.5-beta.1'
  const PKG_VER = '0.9.5.beta.1'
  let copiedId = $state('')

  async function copyCmd(id, cmd) {
    try {
      await navigator.clipboard.writeText(cmd)
      copiedId = id
      setTimeout(() => copiedId === id && (copiedId = ''), 1600)
    } catch { /* ignore clipboard denial */ }
  }

  const quickCommands = [
    {
      id: 'unix',
      labelKey: 'dl.quickUnix',
      cmd: 'curl -fsSL https://raw.githubusercontent.com/fluxpeer/fluxpeer/next/scripts/install.sh | sh',
    },
    {
      id: 'win',
      labelKey: 'dl.quickWindows',
      cmd: 'irm https://raw.githubusercontent.com/fluxpeer/fluxpeer/next/scripts/install.ps1 | iex',
    },
    {
      id: 'brew',
      labelKey: 'dl.quickBrew',
      cmd: 'brew install fluxpeer/tap/fluxpeer',
    },
    {
      id: 'scoop',
      labelKey: 'dl.quickScoop',
      cmd: 'scoop bucket add fluxpeer https://github.com/fluxpeer/scoop-bucket && scoop install fluxpeer',
    },
  ]

  const items = [
    {
      icon: Terminal,
      t: 'dl.cli.t',
      d: 'dl.cli.d',
      link: 'dl.cli.link',
      href: 'https://github.com/fluxpeer/fluxpeer',
      release: `https://github.com/fluxpeer/fluxpeer/releases/tag/${BETA_TAG}`,
      downloads: [
        { label: 'Linux amd64 (.deb)', href: `https://github.com/fluxpeer/fluxpeer/releases/download/${BETA_TAG}/fluxpeer_${PKG_VER}_amd64.deb` },
        { label: 'Linux arm64 (.deb)', href: `https://github.com/fluxpeer/fluxpeer/releases/download/${BETA_TAG}/fluxpeer_${PKG_VER}_arm64.deb` },
        { label: 'Linux x86_64 (.rpm)', href: `https://github.com/fluxpeer/fluxpeer/releases/download/${BETA_TAG}/fluxpeer-${PKG_VER}-1.x86_64.rpm` },
        { label: 'macOS arm64 (.tar.gz)', href: `https://github.com/fluxpeer/fluxpeer/releases/download/${BETA_TAG}/fluxpeer-${BETA_TAG}-aarch64-apple-darwin.tar.gz` },
        { label: 'Windows x64 (.zip)', href: `https://github.com/fluxpeer/fluxpeer/releases/download/${BETA_TAG}/fluxpeer-${BETA_TAG}-x86_64-pc-windows-msvc.zip` },
      ],
    },
    {
      icon: Monitor,
      t: 'dl.desktop.t',
      d: 'dl.desktop.d',
      link: 'dl.desktop.link',
      href: 'https://github.com/fluxpeer/fluxpeer-desktop',
      release: `https://github.com/fluxpeer/fluxpeer-desktop/releases/tag/${BETA_TAG}`,
      downloads: [
        { label: 'macOS Apple Silicon (.dmg)', href: `https://github.com/fluxpeer/fluxpeer-desktop/releases/download/${BETA_TAG}/fluxpeer-desktop-${BETA_TAG}-aarch64-apple-darwin.dmg` },
        { label: 'macOS Intel (.dmg)', href: `https://github.com/fluxpeer/fluxpeer-desktop/releases/download/${BETA_TAG}/fluxpeer-desktop-${BETA_TAG}-x86_64-apple-darwin.dmg` },
        { label: 'Windows x64 (setup.exe)', href: `https://github.com/fluxpeer/fluxpeer-desktop/releases/download/${BETA_TAG}/fluxpeer-desktop-${BETA_TAG}-x86_64-pc-windows-msvc-setup.exe` },
        { label: 'Linux amd64 (.deb)', href: `https://github.com/fluxpeer/fluxpeer-desktop/releases/download/${BETA_TAG}/fluxpeer-desktop_${PKG_VER}_amd64.deb` },
        { label: 'Linux x86_64 (.rpm)', href: `https://github.com/fluxpeer/fluxpeer-desktop/releases/download/${BETA_TAG}/fluxpeer-desktop-${PKG_VER}-1.x86_64.rpm` },
      ],
    },
    {
      icon: Smartphone,
      t: 'dl.mobile.t',
      d: 'dl.mobile.d',
      link: 'dl.mobile.link',
      href: 'https://github.com/fluxpeer/fluxpeer-app',
      release: `https://github.com/fluxpeer/fluxpeer-app/releases/tag/${BETA_TAG}`,
      downloads: [
        { label: 'Android (.apk)', href: `https://github.com/fluxpeer/fluxpeer-app/releases/download/${BETA_TAG}/fluxpeer-android-${BETA_TAG}.apk` },
      ],
    },
    {
      icon: LayoutDashboard,
      t: 'dl.admin.t',
      d: 'dl.admin.d',
      link: 'dl.admin.link',
      href: 'https://github.com/fluxpeer/fluxpeer-admin',
      release: `https://github.com/fluxpeer/fluxpeer-admin/releases/tag/${BETA_TAG}`,
      downloads: [
        { label: 'Admin dist (.tar.gz)', href: `https://github.com/fluxpeer/fluxpeer-admin/releases/download/${BETA_TAG}/fluxpeer-admin-${BETA_TAG}.tar.gz` },
      ],
    },
    {
      icon: Router,
      t: 'dl.openwrt.t',
      d: 'dl.openwrt.d',
      link: 'dl.openwrt.link',
      href: 'https://github.com/fluxpeer/fluxpeer-openwrt',
      release: null,
      downloads: [],
    },
  ]
</script>

<section class="mx-auto max-w-4xl px-5 py-16">
  <div class="flex flex-wrap items-center gap-3">
    <h1 class="text-3xl font-semibold text-fg">{tr('dl.title')}</h1>
    <span class="rounded-lg bg-ok-bg px-2.5 py-0.5 font-mono text-xs font-medium text-ok" dir="ltr">{BETA_TAG}</span>
  </div>
  <p class="mt-2 text-muted">{tr('dl.subtitle')}</p>

  <!-- Quick install commands -->
  <div class="mt-8 rounded-[10px] border border-line bg-card p-6">
    <h2 class="text-[17px] font-semibold text-fg mb-4">{tr('dl.quickTitle')}</h2>
    <div class="space-y-3">
      {#each quickCommands as q}
        <div>
          <div class="mb-1 text-xs font-medium text-muted">{tr(q.labelKey)}</div>
          <div class="flex items-center gap-2 rounded-lg border border-line bg-bg px-3 py-2">
            <code dir="ltr" class="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-xs text-fg">{q.cmd}</code>
            <button
              class="inline-flex h-7 shrink-0 items-center gap-1 rounded-lg border border-line-strong bg-surface px-2.5 text-xs font-medium text-fg hover:bg-selected transition-colors cursor-pointer"
              onclick={() => copyCmd(q.id, q.cmd)}
            >
              {#if copiedId === q.id}<Check size={12} class="text-ok" /> {tr('dl.copied')}{:else}<Copy size={12} /> {tr('dl.copy')}{/if}
            </button>
          </div>
        </div>
      {/each}
    </div>
  </div>

  <!-- Prebuilt packages & installers -->
  <div class="mt-6 space-y-4">
    {#each items as it}
      <div class="rounded-[10px] border border-line bg-card p-6 flex flex-col gap-4">
        <div class="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-surface text-fg">
            <it.icon size={20} />
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="text-[17px] font-semibold text-fg">{tr(it.t)}</h3>
            <p class="mt-1 text-sm text-muted leading-relaxed">{tr(it.d)}</p>
            <a href={it.href} target="_blank" rel="noreferrer" class="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-fg">
              <GitFork size={14} /> {tr(it.link)}
            </a>
          </div>
          {#if it.release}
            <a
              href={it.release}
              target="_blank"
              rel="noreferrer"
              class="inline-flex items-center gap-1.5 text-xs font-medium text-on-primary bg-primary hover:bg-primary-hover rounded-lg px-3.5 py-2 self-start sm:self-center transition-colors shrink-0"
            >
              <DownloadIcon size={13} /> {tr('dl.allAssets')} ({BETA_TAG})
            </a>
          {:else}
            <a href={it.href} target="_blank" rel="noreferrer" class="text-xs font-medium text-warn bg-warn-bg rounded-lg px-3 py-1.5 self-start sm:self-center shrink-0">
              {tr('dl.viewSource')}
            </a>
          {/if}
        </div>
        {#if it.downloads.length}
          <div class="flex flex-wrap gap-2 border-t border-line pt-4">
            {#each it.downloads as d}
              <a
                href={d.href}
                target="_blank"
                rel="noreferrer"
                dir="ltr"
                class="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-2.5 py-1.5 text-xs font-medium text-fg hover:bg-selected transition-colors"
              >
                <DownloadIcon size={12} /> {d.label}
              </a>
            {/each}
          </div>
        {/if}
      </div>
    {/each}
  </div>
  <p class="mt-5 text-sm text-muted">{tr('dl.binSoon')}</p>
</section>
