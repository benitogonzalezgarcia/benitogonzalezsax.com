// GA4 already collects page views, 90% scroll, YouTube plays, outbound clicks,
// downloads and form_start by itself. This adds what it cannot see.

type Params = Record<string, string | number>;

// Astro bundles the Google tag as a module, so its gtag() is not global.
// gtag.js only accepts `arguments` objects in the dataLayer, not arrays.
function gtag(..._args: [command: 'event', name: string, params: Params]) {
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer ??= []).push(arguments);
}

// Previews and local copies share the live GA4 property: keep test clicks out.
const isLiveSite = location.hostname === new URL(import.meta.env.SITE).hostname;

const track = (name: string, params: Params = {}) => {
  if (isLiveSite) gtag('event', name, params);
};

const getPlacement = (link: HTMLAnchorElement): string => {
  if (link.dataset.cta) return link.dataset.cta;
  if (link.matches('[data-floating-cta], [data-floating-videos-cta]')) return 'floating';

  const area = link.closest('details[id], section[id], header, footer');
  if (!area) return 'page';
  return area.tagName === 'HEADER' ? 'menu' : area.id || 'footer';
};

const getContactMethod = (link: HTMLAnchorElement): string | undefined => {
  if (link.hostname === 'wa.me') return 'whatsapp';
  if (link.protocol === 'tel:') return 'phone';
  if (link.protocol === 'mailto:') return 'email';
};

// Hash links and restored positions also scroll the page; only count the visitor's own.
let isVisitorScrolling = false;

for (const gesture of ['wheel', 'touchmove', 'keydown', 'pointerdown']) {
  window.addEventListener(gesture, () => (isVisitorScrolling = true), { passive: true });
}

const trackLink = (link: HTMLAnchorElement) => {
  const method = getContactMethod(link);

  if (method) {
    track('contact_click', { label: method, placement: getPlacement(link) });
  } else if (link.hash && link.origin === location.origin) {
    isVisitorScrolling = false;
    track('cta_click', { label: link.hash.slice(1), placement: getPlacement(link) });
  }
};

// Sections rendered open may still fire their first toggle after this runs.
const openFromStart = new Set<EventTarget>(document.querySelectorAll('details[open]'));

const trackOpening = ({ target }: Event) => {
  if (!(target instanceof HTMLDetailsElement)) return;
  if (openFromStart.delete(target) || !target.open) return;

  const summary = target.querySelector('summary');

  if (target.matches('[data-accordion-section]')) {
    const title = summary?.querySelector('span')?.textContent?.trim();
    track('section_open', { label: target.id || title || 'unknown' });
  } else {
    track('faq_open', { label: (summary?.textContent ?? '').trim().slice(0, 100) });
  }
};

// Unlike a click, toggle also covers sections opened by a button. It does not bubble.
document.addEventListener('toggle', trackOpening, { capture: true });

document.addEventListener(
  'click',
  (event) => {
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest('a');
    if (link) return trackLink(link);

    const form = event.target.closest('[data-action="whatsapp"]')?.closest('form');
    if (form?.checkValidity()) track('form_send', { label: 'whatsapp' });
  },
  { capture: true },
);

const form = document.getElementById('lead-form');

if (form) {
  // The browser only fires submit once every required field is valid.
  form.addEventListener('submit', () => track('form_send', { label: 'email' }));

  const formObserver = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      track('form_view');
      formObserver.disconnect();
    },
    { threshold: 0.3 },
  );
  formObserver.observe(form);
}

const pendingDepths = [25, 50, 75];

const trackScroll = () => {
  const { scrollHeight } = document.documentElement;
  const percent = ((window.scrollY + window.innerHeight) / scrollHeight) * 100;

  while (pendingDepths.length && percent >= pendingDepths[0]) {
    const depth = pendingDepths.shift()!;
    if (isVisitorScrolling) track('scroll_depth', { percent_scrolled: depth });
  }

  if (!pendingDepths.length) window.removeEventListener('scroll', trackScroll);
};

window.addEventListener('scroll', trackScroll, { passive: true });
