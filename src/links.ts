/** scheme://host:port of a web address, lower case, or '' when it is not one. */
export function originOf(url: string): string {
  const match = /^(https?):\/\/([^/?#\\]+)/i.exec(url);
  if (!match) return '';
  const scheme = match[1].toLowerCase();
  const host = match[2].toLowerCase().replace(scheme === 'https' ? /:443$/ : /:80$/, '');
  return `${scheme}://${host}`;
}

export const isSameSite = (url: string, site: string) =>
  originOf(url) !== '' && originOf(url) === originOf(site);

/** Other sites, WhatsApp, phone and mail links open in their own app. Anything else is ignored. */
export const isExternal = (url: string) =>
  /^(https?|tel|mailto|sms|whatsapp):/i.test(url);
