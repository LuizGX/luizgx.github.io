import type { getConfig } from "./config";

type SiteConfig = ReturnType<typeof getConfig>;

/** Menu entries shared by the header and the footer. */
export function getNavLinks(siteConfig: SiteConfig) {
  const t = siteConfig.ui;
  const { email, linkedin, github } = siteConfig.social;
  return [
    { href: "#hero", label: t.home, show: true },
    { href: "#about", label: t.about, show: true },
    { href: "#projects", label: t.projects, show: siteConfig.projects.length > 0 },
    { href: "#experience", label: t.experience, show: siteConfig.experience.length > 0 },
    { href: "#education", label: t.education, show: siteConfig.education.length > 0 },
    { href: "#contact", label: t.contact, show: Boolean(email || linkedin || github) },
  ].filter((l) => l.show);
}
