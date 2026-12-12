// Consultation form helpers shared by Services, PathwayFinder and Consult (client-side only).
export function scrollToConsult() {
  const target = document.getElementById('consult');
  if (!target) return;
  const lenis = (window as any).__lenis;
  if (lenis) lenis.scrollTo(target, { offset: -24 });
  else target.scrollIntoView({ block: 'start' });
}

// Sets the interest and message fields, opens the form on the "Your plans" step, then scrolls to it.
export function prefillConsult({ interest, message }: { interest?: string; message?: string }) {
  const form = document.getElementById('consult-form') as HTMLFormElement | null;
  if (form) {
    if (interest) (form.elements.namedItem('interest') as HTMLSelectElement).value = interest;
    if (message) (form.elements.namedItem('message') as HTMLTextAreaElement).value = message;
    document.dispatchEvent(new CustomEvent('consult:goto', { detail: 2 }));
  }
  scrollToConsult();
}

export function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

export function isPhone(v: string) {
  return v.replace(/\D/g, '').length >= 10;
}
