import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** THERANOX wordmark with an orbital monogram (two orbits = two divisions). */
@Component({
  selector: 'tx-brand-logo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg class="mark" viewBox="0 0 40 40" aria-hidden="true">
      <defs>
        <linearGradient id="tx-logo-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="var(--bio)" />
          <stop offset="1" stop-color="var(--tech)" />
        </linearGradient>
      </defs>
      <ellipse class="orbit orbit--a" cx="20" cy="20" rx="17" ry="7" />
      <ellipse class="orbit orbit--b" cx="20" cy="20" rx="17" ry="7" />
      <path d="M13 14h14M20 14v14" stroke="url(#tx-logo-gradient)" stroke-width="3" stroke-linecap="round" fill="none" />
      <circle cx="20" cy="20" r="1.8" fill="var(--text-hi)" />
    </svg>
    <span class="word">
      <span class="name">THERANOX</span>
      @if (showTagline()) { <span class="tagline mono">{{ tagline() }}</span> }
    </span>
  `,
  styles: `
    :host { display: inline-flex; align-items: center; gap: var(--space-3); color: var(--text-hi); }
    .mark { width: 38px; height: 38px; overflow: visible; }
    .orbit { fill: none; stroke: url(#tx-logo-gradient); stroke-width: 1; opacity: .7; transform-origin: 20px 20px; }
    .orbit--a { transform: rotate(30deg); }
    .orbit--b { transform: rotate(-30deg); }
    :host:hover .orbit--a { animation: spin 6s linear infinite; }
    :host:hover .orbit--b { animation: spin 6s linear infinite reverse; }
    .word { display: grid; line-height: 1.1; }
    .name { font-family: var(--font-display); font-weight: 700; font-size: 1.15rem; letter-spacing: .16em; }
    .tagline { font-size: .58rem; letter-spacing: .14em; text-transform: uppercase; color: var(--text-lo); white-space: nowrap; }
    @media (max-width: 520px) { .tagline { display: none; } .name { font-size: 1rem; letter-spacing: .1em; } .mark { width: 32px; height: 32px; } }
    @keyframes spin { from { transform: rotate(30deg); } to { transform: rotate(390deg); } }
  `,
})
export class BrandLogoComponent {
  readonly showTagline = input(true);
  readonly tagline = input('Scientific & Advanced Technologies');
}
