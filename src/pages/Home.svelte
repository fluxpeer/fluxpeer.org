<script>
  import { t } from '../i18n.js'
  import { Network, Waypoints, Server, Terminal, Router, Cpu, Boxes, Gauge, MonitorSmartphone, Split, Shuffle, ExternalLink } from '@lucide/svelte'
  let { lang } = $props()
  const tr = (k) => t(lang, k)

  const why = [
    { icon: Network, t: 'why.mesh.t', d: 'why.mesh.d' },
    { icon: Waypoints, t: 'why.anticensor.t', d: 'why.anticensor.d' },
    { icon: Server, t: 'why.selfhost.t', d: 'why.selfhost.d' },
  ]
  const caps = [
    { icon: Waypoints, t: 'caps.nat.t', d: 'caps.nat.d' },
    { icon: Gauge, t: 'caps.perf.t', d: 'caps.perf.d' },
    { icon: MonitorSmartphone, t: 'caps.cross.t', d: 'caps.cross.d' },
    { icon: Split, t: 'caps.exit.t', d: 'caps.exit.d' },
    { icon: Shuffle, t: 'caps.relay.t', d: 'caps.relay.d' },
    { icon: Network, t: 'caps.subnet.t', d: 'caps.subnet.d' },
  ]
  const stack = [
    { icon: Terminal, k: 'stack.cli' },
    { icon: Router, k: 'stack.openwrt' },
    { icon: Cpu, k: 'stack.engine' },
    { icon: Boxes, k: 'stack.sdk' },
  ]
  const family = [
    { name: 'sylvode.org', k: 'eco.sylvode', href: 'https://sylvode.org' },
    { name: 'fluxpeer', k: 'eco.fluxpeer', href: '#/', current: true },
    { name: 'openprx', k: 'eco.openprx', href: 'https://openprx.dev' },
    { name: 'ramflux', k: 'eco.ramflux', href: 'https://ramflux.org' },
  ]
</script>

<!-- Hero -->
<section class="hero-glow">
  <div class="mx-auto max-w-6xl px-5 pt-20 pb-16 text-center">
    <span class="inline-block text-xs text-accent border border-line rounded-full px-3 py-1 mb-7">{tr('hero.badge')}</span>
    <p class="max-w-2xl mx-auto text-[21px] text-muted leading-relaxed">{tr('hero.subtitle')}</p>
    <div class="mt-10 flex flex-wrap items-center justify-center gap-3">
      <a href="#/download" class="bg-brand hover:bg-brand-strong text-white rounded-lg px-5 py-2.5 font-medium transition">{tr('hero.ctaDownload')}</a>
      <a href="#/docs" class="border border-line hover:bg-surface rounded-lg px-5 py-2.5 transition">{tr('hero.ctaDocs')}</a>
    </div>
  </div>
</section>

<!-- Why -->
<section class="mx-auto max-w-6xl px-5 py-16">
  <h2 class="text-2xl font-semibold mb-8">{tr('why.title')}</h2>
  <div class="grid md:grid-cols-3 gap-5">
    {#each why as f}
      <div class="rounded-xl border border-line bg-surface p-6">
        <f.icon size={22} class="text-brand-strong" />
        <h3 class="mt-4 font-semibold">{tr(f.t)}</h3>
        <p class="mt-2 text-sm text-muted leading-relaxed">{tr(f.d)}</p>
      </div>
    {/each}
  </div>
</section>

<!-- Capabilities -->
<section class="mx-auto max-w-6xl px-5 py-16 border-t border-line">
  <h2 class="text-2xl font-semibold mb-8">{tr('caps.title')}</h2>
  <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
    {#each caps as c}
      <div class="rounded-xl border border-line bg-surface p-5">
        <c.icon size={20} class="text-accent" />
        <h3 class="mt-3 font-semibold text-[15px]">{tr(c.t)}</h3>
        <p class="mt-1.5 text-sm text-muted leading-relaxed">{tr(c.d)}</p>
      </div>
    {/each}
  </div>
</section>

<!-- Open stack -->
<section class="mx-auto max-w-6xl px-5 py-16 border-t border-line">
  <h2 class="text-2xl font-semibold">{tr('stack.title')}</h2>
  <p class="mt-2 text-muted">{tr('stack.desc')}</p>
  <div class="mt-8 grid sm:grid-cols-2 gap-4">
    {#each stack as s}
      <div class="flex items-start gap-3 rounded-lg border border-line bg-surface p-4">
        <s.icon size={20} class="text-accent mt-0.5 shrink-0" />
        <span class="text-sm">{tr(s.k)}</span>
      </div>
    {/each}
  </div>
</section>

<!-- Sylvode family -->
<section class="mx-auto max-w-6xl px-5 py-16 border-t border-line">
  <div class="flex flex-wrap items-baseline justify-between gap-4">
    <div>
      <h2 class="text-2xl font-semibold">{tr('eco.title')}</h2>
      <p class="mt-2 max-w-3xl text-muted leading-relaxed">{tr('eco.desc')}</p>
    </div>
    <a
      href="https://sylvode.org"
      target="_blank"
      rel="noreferrer"
      class="inline-flex items-center gap-1.5 text-sm text-brand-strong hover:text-accent font-medium"
    >
      {tr('eco.link')} <ExternalLink size={14} />
    </a>
  </div>
  <div class="mt-8 grid sm:grid-cols-2 gap-4">
    {#each family as item}
      {#if item.current}
        <div class="rounded-xl border border-brand-strong/50 bg-surface p-5">
          <div class="text-sm font-semibold text-fg">{item.name}</div>
          <p class="mt-1.5 text-sm text-muted leading-relaxed">{tr(item.k)}</p>
        </div>
      {:else}
        <a
          href={item.href}
          target="_blank"
          rel="noreferrer"
          class="group rounded-xl border border-line bg-surface hover:border-brand-strong/40 p-5 transition block"
        >
          <div class="flex items-center justify-between gap-2 text-sm font-semibold text-fg group-hover:text-brand-strong transition">
            <span>{item.name}</span>
            <ExternalLink size={14} class="text-muted group-hover:text-brand-strong transition" />
          </div>
          <p class="mt-1.5 text-sm text-muted leading-relaxed">{tr(item.k)}</p>
        </a>
      {/if}
    {/each}
  </div>
</section>
