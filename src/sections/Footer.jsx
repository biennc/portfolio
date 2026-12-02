import { personalInfo } from '../constants/index.js';

const Footer = () => {
  return (
    <footer className="c-space pt-7 pb-3 border-t border-black-300 flex justify-between items-center flex-wrap gap-5">
      <div className="text-white-500 flex gap-2">
        <p>{personalInfo.location}</p>
        <p>|</p>
        <a href={`mailto:${personalInfo.email}`} className="hover:text-white transition-colors">
          {personalInfo.email}
        </a>
      </div>

      <div className="flex gap-3">
        {personalInfo.socials.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target={social.href.startsWith('mailto:') ? undefined : '_blank'}
            rel={social.href.startsWith('mailto:') ? undefined : 'noreferrer'}
            aria-label={social.name}
            className="social-icon hover:bg-black-500 transition-colors">
            <img src={social.icon} alt={social.name} className="w-1/2 h-1/2" />
          </a>
        ))}
      </div>

      <p className="text-white-500">© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
