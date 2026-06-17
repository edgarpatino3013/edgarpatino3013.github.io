import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import { site } from '../data/site';

/**
 * Shared row of social/contact links, reused in hero, contact, and footer.
 * Hides the email entry while it's still a TODO placeholder.
 */
const SocialLinks = ({ size = 20, className = '' }) => {
  const hasEmail = site.email && !site.email.startsWith('TODO');

  const links = [
    { href: site.socials.github, label: 'GitHub', Icon: FaGithub },
    { href: site.socials.linkedin, label: 'LinkedIn', Icon: FaLinkedin },
    hasEmail && { href: `mailto:${site.email}`, label: 'Email', Icon: FiMail },
  ].filter(Boolean);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {links.map(({ href, label, Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith('mailto:') ? undefined : '_blank'}
          rel="noreferrer"
          aria-label={label}
          title={label}
          className="grid h-10 w-10 place-items-center rounded-lg border border-border bg-surface-2/50 text-content transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent hover:shadow-glow-sm"
        >
          <Icon size={size} />
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
