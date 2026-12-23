<script>
  import Mark from './Mark.svelte'
  import Home from './pages/Home.svelte'
  import Download from './pages/Download.svelte'
  import Docs from './pages/Docs.svelte'
  import Privacy from './pages/Privacy.svelte'
  import { UI_LANGS, isRtl, t } from './i18n.js'
  import { Menu, X, Sun, Moon, Monitor } from '@lucide/svelte'

  let lang = $state(localStorage.getItem('fp_lang') || 'en')
  let theme = $state(localStorage.getItem('fp_theme') || 'system')
  let route = $state(location.hash.replace(/^#/, '') || '/')
  let menuOpen = $state(false)

  $effect(() => {
    localStorage.setItem('fp_lang', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = isRtl(lang) ? 'rtl' : 'ltr'
  })

  $effect(() => {
    localStorage.setItem('fp_theme', theme)
    if (theme === 'light' || theme === 'dark') {
      document.documentElement.dataset.theme = theme
    } else {
      delete document.documentElement.dataset.theme
    }
  })

  const onHash = () => {
    route = location.hash.replace(/^#/, '') || '/'
    menuOpen = false
  }

  const tr = (k) => t(lang, k)
  const section = $derived(route.split('/')[1] || 'home')
</script>

<svelte:window on:hashchange={onHash} />

<div class="min-h-screen flex flex-col bg-bg text-fg">
  <!-- Nav -->
  <header class="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
    <nav class="mx-auto max-w-6xl px-5 h-14 flex items-center gap-3">
      <a href="#/" class="flex items-center gap-2.5 font-semibold text-lg text-fg">
        <Mark size={26} />
        fluxpeer
      </a>
      <div class="hidden md:flex items-center gap-6 text-sm text-muted ms-3">
        <a href="#/docs" class:text-fg={section === 'docs'} class:font-medium={section === 'docs'} class="hover:text-fg transition-colors">{tr('nav.docs')}</a>
        <a href="#/download" class:text-fg={section === 'download'} class:font-medium={section === 'download'} class="hover:text-fg transition-colors">{tr('nav.download')}</a>
        <a href="/privacy" class:text-fg={section === 'privacy'} class:font-medium={section === 'privacy'} class="hover:text-fg transition-colors">{tr('nav.privacy')}</a>
      </div>
      <div class="flex-1"></div>
      <div class="hidden sm:inline-flex items-center gap-0.5 rounded-[6px] border border-line-soft bg-surface p-0.5 text-xs" role="group" aria-label="Theme">
        <button class="rounded-[4px] p-1.5 transition-colors {theme === 'system' ? 'border border-line bg-card text-fg' : 'text-muted hover:text-fg'}" onclick={() => (theme = 'system')} title={tr('theme.system')}><Monitor size={13} /></button>
        <button class="rounded-[4px] p-1.5 transition-colors {theme === 'light' ? 'border border-line bg-card text-fg' : 'text-muted hover:text-fg'}" onclick={() => (theme = 'light')} title={tr('theme.light')}><Sun size={13} /></button>
        <button class="rounded-[4px] p-1.5 transition-colors {theme === 'dark' ? 'border border-line bg-card text-fg' : 'text-muted hover:text-fg'}" onclick={() => (theme = 'dark')} title={tr('theme.dark')}><Moon size={13} /></button>
      </div>
      <select aria-label="Language" bind:value={lang} class="h-8 rounded-lg border border-input-border bg-input px-2.5 text-xs text-fg">
        {#each UI_LANGS as l}
          <option value={l.code}>{l.label}</option>
        {/each}
      </select>
      <a href="https://github.com/fluxpeer" target="_blank" rel="noreferrer" class="hidden md:inline-block text-sm text-muted hover:text-fg transition-colors">
        {tr('nav.github')}
      </a>
      <button class="md:hidden rounded-lg p-1.5 text-muted hover:bg-surface hover:text-fg" onclick={() => (menuOpen = !menuOpen)} aria-label="Menu">
        {#if menuOpen}<X size={20} />{:else}<Menu size={20} />{/if}
      </button>
    </nav>
    {#if menuOpen}
      <div class="md:hidden border-t border-line bg-nav px-5 py-4 flex flex-col gap-3.5 text-sm">
        <a href="#/docs" class="text-muted hover:text-fg">{tr('nav.docs')}</a>
        <a href="#/download" class="text-muted hover:text-fg">{tr('nav.download')}</a>
        <a href="/privacy" class="text-muted hover:text-fg">{tr('nav.privacy')}</a>
        <a href="https://github.com/fluxpeer" target="_blank" rel="noreferrer" class="text-muted hover:text-fg">{tr('nav.github')}</a>
        <div class="inline-flex w-fit items-center gap-0.5 rounded-[6px] border border-line-soft bg-surface p-0.5 text-xs">
          <button class="rounded-[4px] px-2 py-1 {theme === 'system' ? 'border border-line bg-card text-fg font-medium' : 'text-muted'}" onclick={() => (theme = 'system')}>{tr('theme.system')}</button>
          <button class="rounded-[4px] px-2 py-1 {theme === 'light' ? 'border border-line bg-card text-fg font-medium' : 'text-muted'}" onclick={() => (theme = 'light')}>{tr('theme.light')}</button>
          <button class="rounded-[4px] px-2 py-1 {theme === 'dark' ? 'border border-line bg-card text-fg font-medium' : 'text-muted'}" onclick={() => (theme = 'dark')}>{tr('theme.dark')}</button>
        </div>
      </div>
    {/if}
  </header>

  <main class="flex-1">
    {#if section === 'docs'}
      <Docs {lang} {route} />
    {:else if section === 'download'}
      <Download {lang} />
    {:else if section === 'privacy'}
      <Privacy {lang} />
    {:else}
      <Home {lang} />
    {/if}
  </main>

  <footer class="border-t border-line mt-10 bg-nav">
    <div class="mx-auto max-w-6xl px-5 py-12 grid gap-10 sm:grid-cols-2 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
      <div>
        <a href="#/" class="flex items-center gap-2.5 font-semibold text-lg text-fg"><Mark size={24} /> fluxpeer</a>
        <p class="mt-3 text-sm text-muted max-w-xs leading-relaxed">{tr('footer.tagline')}</p>
        <p class="mt-4 text-xs text-muted">
          {tr('footer.rights')} · <a class="hover:text-fg underline underline-offset-2" href="https://sylvode.org" target="_blank" rel="noreferrer">sylvode.org</a>
        </p>
      </div>
      <div>
        <div class="text-sm font-semibold mb-3 text-fg">{tr('footer.product')}</div>
        <ul class="space-y-2.5 text-sm text-muted">
          <li><a class="hover:text-fg" href="#/docs">{tr('nav.docs')}</a></li>
          <li><a class="hover:text-fg" href="#/download">{tr('nav.download')}</a></li>
          <li><a class="hover:text-fg" href="/privacy">{tr('footer.privacy')}</a></li>
          <li><a class="hover:text-fg" href="/terms">Terms</a></li>
          <li><a class="hover:text-fg" href="/account-deletion">Data Deletion</a></li>
          <li><a class="hover:text-fg" href="/support">Support</a></li>
        </ul>
      </div>
      <div>
        <div class="text-sm font-semibold mb-3 text-fg">{tr('footer.openSrc')}</div>
        <ul class="space-y-2.5 text-sm text-muted">
          <li><a class="hover:text-fg" href="https://github.com/fluxpeer" target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a class="hover:text-fg" href="#/docs/dev/contrib">{tr('docs.dev.contrib')}</a></li>
          <li><a class="hover:text-fg" href="#/docs/dev/build">{tr('docs.dev.build')}</a></li>
        </ul>
      </div>
      <div>
        <div class="text-sm font-semibold mb-3 text-fg">{tr('footer.ecosystem')}</div>
        <ul class="space-y-2.5 text-sm text-muted">
          <li><a class="hover:text-fg" href="https://sylvode.org" target="_blank" rel="noreferrer">sylvode.org</a></li>
          <li><a class="hover:text-fg" href="https://docs.sylvode.org" target="_blank" rel="noreferrer">docs.sylvode.org</a></li>
          <li><a class="hover:text-fg" href="https://ramflux.org" target="_blank" rel="noreferrer">ramflux</a></li>
        </ul>
      </div>
    </div>
  </footer>
</div>
