import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const links = [
  { label: 'Services', path: '/services' },
  { label: 'Products', path: '/products' },
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Blog', path: '/blog' },
  { label: 'Careers', path: '/careers' },
  { label: 'Support', path: '/support' },
  { label: 'Contact', path: '/contact' },
];

const contacts = [
  { label: 'averqonhq@gmail.com', href: 'mailto:averqonhq@gmail.com' },
  { label: 'hr@averqon.in', href: 'mailto:hr@averqon.in' },
  { label: '+91 8300864083', href: 'tel:+918300864083' },
];

const socials = [
  { label: 'LinkedIn', Icon: Linkedin, href: 'https://www.linkedin.com/company/averqon' },
  { label: 'Twitter', Icon: Twitter, href: 'https://twitter.com/averqon' },
  { label: 'Facebook', Icon: Facebook, href: 'https://facebook.com/averqon' },
  { label: 'Instagram', Icon: Instagram, href: 'https://instagram.com/averqon' },
];

const Footer = () => (
  <footer className="border-t border-white/10 bg-[#071827] text-slate-400">
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Link to="/" className="inline-flex items-center gap-3 self-start md:self-auto">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white">
            <img src="/logo.png" alt="Averqon Logo" width="24" height="24" loading="lazy" decoding="async" className="h-6 w-auto object-contain" />
          </span>
          <span className="text-lg font-bold tracking-tight text-white">Averqon</span>
        </Link>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
            {links.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-8 text-sm">
        {contacts.map((contact) => (
          <a key={contact.href} href={contact.href} className="transition-colors hover:text-white">
            {contact.label}
          </a>
        ))}
        <span>Chennai, Tamil Nadu</span>
      </div>

      {/* Left-aligned, with bottom room on phones, to stay clear of the chat button */}
      <div className="mt-8 flex flex-col gap-5 pb-16 sm:flex-row sm:items-center sm:gap-8 md:pb-0">
        <p className="text-xs">&copy; {new Date().getFullYear()} Averqon Technologies. All rights reserved.</p>
        <div className="flex items-center gap-5">
          {socials.map(({ label, Icon, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow Averqon on ${label}`}
              className="transition-colors hover:text-white"
            >
              <Icon size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
