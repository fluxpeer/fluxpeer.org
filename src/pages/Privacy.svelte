<script>
  import { t } from '../i18n.js'
  import { ShieldCheck, Server, Smartphone, Mail } from '@lucide/svelte'
  let { lang } = $props()
  const tr = (k) => t(lang, k)

  const sections = [
    { icon: ShieldCheck, t: 'privacy.nologs.t', d: 'privacy.nologs.d' },
    { icon: Server, t: 'privacy.selfhost.t', d: 'privacy.selfhost.d' },
    { icon: Smartphone, t: 'privacy.permissions.t', d: 'privacy.permissions.d' },
    { icon: Mail, t: 'privacy.contact.t', d: 'privacy.contact.d', href: 'mailto:security@fluxpeer.org', linkText: 'security@fluxpeer.org' },
  ]
</script>

<section class="mx-auto max-w-4xl px-5 py-16">
  <h1 class="text-3xl font-semibold text-fg">{tr('privacy.title')}</h1>
  <p class="mt-3 text-muted leading-relaxed">{tr('privacy.subtitle')}</p>
  <div class="mt-4 flex flex-wrap gap-3 text-sm">
    <a href="/privacy" class="rounded-[6px] border border-line-strong px-3 py-1.5 font-medium text-fg hover:bg-surface">Full Privacy Policy</a>
    <a href="/terms" class="rounded-[6px] border border-line-strong px-3 py-1.5 font-medium text-fg hover:bg-surface">Terms of Use</a>
    <a href="/account-deletion" class="rounded-[6px] border border-line-strong px-3 py-1.5 font-medium text-fg hover:bg-surface">Data Deletion</a>
    <a href="/support" class="rounded-[6px] border border-line-strong px-3 py-1.5 font-medium text-fg hover:bg-surface">Support</a>
  </div>

  <div class="mt-8 space-y-4">
    {#each sections as section}
      <div class="rounded-[10px] border border-line bg-card p-6 flex items-start gap-4">
        <div class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] bg-surface text-fg">
          <section.icon size={19} />
        </div>
        <div>
          <h2 class="text-[17px] font-semibold text-fg">{tr(section.t)}</h2>
          <p class="mt-2 text-sm text-muted leading-relaxed">{tr(section.d)}</p>
          {#if section.href}
            <a href={section.href} target="_blank" rel="noreferrer" class="mt-3 inline-block text-sm font-medium text-fg underline underline-offset-4 hover:opacity-80">
              {section.link ? tr(section.link) : section.linkText}
            </a>
          {/if}
        </div>
      </div>
    {/each}
  </div>
</section>
