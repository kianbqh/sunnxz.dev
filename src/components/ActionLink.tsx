import { ArrowUpRightIcon, EnvelopeSimpleIcon, GithubLogoIcon } from "@phosphor-icons/react/ssr";

import type { ExternalLink } from "@/content/types";

export function ActionLink({
  link,
  externalLabel,
  className = "action-link",
}: {
  link: ExternalLink;
  externalLabel: string;
  className?: string;
}) {
  const Icon = link.id.includes("github")
    ? GithubLogoIcon
    : link.href.startsWith("mailto:") ? EnvelopeSimpleIcon : ArrowUpRightIcon;
  return (
    <a
      className={className}
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noreferrer" : undefined}
    >
      <span>{link.label}</span>
      <Icon aria-hidden="true" size={20} />
      {link.external && <span className="sr-only">({externalLabel})</span>}
    </a>
  );
}
