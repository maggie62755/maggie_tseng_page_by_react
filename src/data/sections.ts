// One list drives the nav, the section headings and the 1–5 keyboard shortcuts,
// so each heading reads the same word as the nav link that jumps to it.
export const sections = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'life', label: 'Life' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof sections)[number]['id'];

/** Text with Chinese characters gets lang="zh-Hant" so it is read and hyphenated correctly. */
export const langOf = (text: string) => (/[㐀-鿿]/.test(text) ? 'zh-Hant' : undefined);
