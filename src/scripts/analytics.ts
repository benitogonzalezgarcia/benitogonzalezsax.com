// GA4 already collects page views, 90% scroll, YouTube plays, outbound clicks,
// downloads and form_start by itself. This adds what it cannot see.

type Params = Record<string, string | number>;

// Astro bundles the Google tag as a module, so its gtag() is not global.
// gtag.js only accepts `arguments` objects in the dataLayer, not arrays.
function gtag(..._args: [command: 'event', name: string, params: Params]) {
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer ??= []).push(arguments);
}

const track = (name: string, params: Params = {}) => gtag('event', name, params);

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

const trackLink = (link: HTMLAnchorElement) => {
  const method = getContactMethod(link);

  if (method) {
    track('contact_click', { label: method, placement: getPlacement(link) });
  } else if (link.hash && link.origin === location.origin) {
    track('cta_click', { label: link.hash.slice(1), placement: getPlacement(link) });
  }
};

const trackOpening = (summary: HTMLElement) => {
  const details = summary.parentElement;
  if (!(details instanceof HTMLDetailsElement) || details.open) return;

  if (details.id) {
    track('section_open', { label: details.id });
  } else {
    track('faq_open', { label: (summary.textContent ?? '').trim().slice(0, 100) });
  }
};

document.addEventListener(
  'click',
  (event) => {
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest('a');
    if (link) return trackLink(link);

    const summary = event.target.closest('summary');
    if (summary) return trackOpening(summary);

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
    track('scroll_depth', { percent_scrolled: pendingDepths.shift()! });
  }

  if (!pendingDepths.length) window.removeEventListener('scroll', trackScroll);
};

window.addEventListener('scroll', trackScroll, { passive: true });
