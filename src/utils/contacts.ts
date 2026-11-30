export interface ContactLink {
  id: 'email' | 'linkedin' | 'github' | 'resume';
  label: string;
  value: string;
  href: string;
  isExternal: boolean;
}

interface ContactSource {
  email: string;
  resume: string;
  links: { linkedin: string; github: string };
}

// Builds the contact links shown across the site, leaving out any without a URL yet.
export function getContactLinks({ email, resume, links }: ContactSource): ContactLink[] {
  const contactLinks: ContactLink[] = [
    { id: 'email', label: 'Email', value: email, href: `mailto:${email}`, isExternal: false },
    { id: 'linkedin', label: 'LinkedIn', value: 'LinkedIn profile', href: links.linkedin, isExternal: true },
    { id: 'github', label: 'GitHub', value: 'GitHub profile', href: links.github, isExternal: true },
    { id: 'resume', label: 'Resume', value: 'Read the full script (PDF)', href: resume, isExternal: true },
  ];
  return contactLinks.filter((link) => link.href !== '');
}
