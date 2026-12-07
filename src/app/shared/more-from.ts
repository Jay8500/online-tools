import { Component, input } from '@angular/core';

/**
 * Our own products ("house ads"), clearly labelled as Spread Apps products — never styled like Google ads,
 * never placed next to an ad slot (AdSense policy). `footer` = small strip; `health` = one AI-Lab line.
 */
const PRODUCTS = [
  { name: 'Spread Apps Khata', emoji: '📒', line: 'Digital khata book for small shops: credit, stock and orders', url: 'https://khata.spreadapps.in/?ref=tools', logo: 'brand/khata-logo.svg', status: '', hidden: false },
  { name: 'Spread Apps AI-Lab', emoji: '🧪', line: 'Lab software: patient tokens, sample tracking, instant reports on WhatsApp', url: 'https://ailab.spreadapps.in/?ref=tools', logo: 'brand/ailab-logo.png', status: '', hidden: false },
  // status: shown as a small badge; set to '' when Circles leaves testing (Play Store release)
  { name: 'Circles', emoji: '⭕', logo: 'brand/circles-logo.svg', status: '🧪 In testing', line: 'Team tracker for small teams + the Spread Apps help desk', url: 'https://circles.spreadapps.in/?ref=tools', hidden: false },
  { name: 'DB Spread Bot', emoji: '🤖', logo: 'brand/dbbot-logo.svg', status: '', line: 'Ask your Supabase database questions in plain English', url: 'https://dbbot.spreadapps.in/?ref=tools', hidden: false },
  { name: 'Spread Studio', emoji: '🎬', logo: 'brand/studio-logo.svg', status: '', line: 'Make Shorts, record your screen, pretty screenshots', url: 'https://studio.spreadapps.in/?ref=tools', hidden: false },
  // Developer products — same list as more-from-apps.ts in engine / pulse / pay / studio
  { name: 'Spread Engine', emoji: '⚙️', logo: 'brand/engine-logo.svg', status: '', line: 'A ready Angular app in one command', url: 'https://engine.spreadapps.in/?ref=tools', hidden: false },
  { name: 'Spread Pulse', emoji: '💓', logo: 'brand/pulse-logo.svg', status: '', line: 'Find out why your Node.js API is slow', url: 'https://pulse.spreadapps.in/?ref=tools', hidden: false },
  { name: 'Pay Guard', emoji: '🛡️', logo: 'brand/pay-logo.svg', status: '', line: 'See why payment webhooks fail — in plain English', url: 'https://pay.spreadapps.in/?ref=tools', hidden: false },
];
const SHOWN = PRODUCTS.filter((p) => !p.hidden);
/** The AI-Lab line on health pages follows the AI-Lab switch above */
const SHOW_LAB = !PRODUCTS[0].hidden;

@Component({
  selector: 'app-more-from',
  template: `
    @if (variant() === 'health') {
      @if (showLab) {
      <p class="mt-6 rounded-xl border border-line bg-surface-2 px-3 py-2 text-xs text-muted">
        <span aria-hidden="true">🧪</span> Run a diagnostic lab? Our sister product <a [href]="products[0].url" target="_blank" rel="noopener" class="font-semibold text-brand underline">Spread Apps AI-Lab</a> handles tokens, sample tracking and instant reports on WhatsApp.
      </p>
      }
    } @else if (shown.length) {
      <section class="mx-auto max-w-6xl px-4 pb-6 text-sm" aria-labelledby="more-from-h">
        <p id="more-from-h" class="mb-2 text-xs font-semibold tracking-wide text-muted uppercase">More from Spread Apps</p>
        <div class="grid gap-2" [class.sm:grid-cols-2]="shown.length > 1" [class.lg:grid-cols-3]="shown.length === 3" [class.lg:grid-cols-4]="shown.length > 3">
          @for (p of shown; track p.name) {
            <a [href]="p.url" target="_blank" rel="noopener" class="flex items-center gap-3 rounded-xl border border-line px-3 py-2 hover:border-brand/50">
              @if (p.logo) { <img [src]="p.logo" alt="" width="32" height="32" class="size-8 shrink-0 rounded-lg" loading="lazy" /> } @else { <span class="text-2xl" aria-hidden="true">{{ p.emoji }}</span> }
              <span class="min-w-0">
                <b class="flex flex-wrap items-center gap-x-2">{{ p.name }} <span class="font-normal text-muted">↗</span>
                  @if (p.status) { <span class="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-semibold text-amber-700 dark:text-amber-300">{{ p.status }}</span> }
                </b>
                <span class="block text-xs text-muted">{{ p.line }}</span>
              </span>
            </a>
          }
        </div>
      </section>
    }
  `,
})
export class MoreFrom {
  readonly variant = input<'footer' | 'health'>('footer');
  protected readonly products = PRODUCTS;
  protected readonly shown = SHOWN;
  protected readonly showLab = SHOW_LAB;
}
