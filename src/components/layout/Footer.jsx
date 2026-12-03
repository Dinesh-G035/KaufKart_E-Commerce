import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { APP_NAME, FOOTER_LINKS } from '../../utils/constants';

const socialIcons = { Facebook: FiFacebook, Twitter: FiTwitter, Instagram: FiInstagram, YouTube: FiYoutube };

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-12 md:py-14">
      <div className="container-custom">

        {/* TOP SECTION */}
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr] lg:gap-16">

          {/* LEFT - BRAND */}
          <div className="space-y-6">
            <div className="mb-3 flex items-center gap-3">
              <div className="h-11 w-11 overflow-hidden rounded-xl bg-white">
                <img src="/kaufkart-mark.png" alt="" className="h-full w-full object-contain" />
              </div>  
              <span className="text-2xl font-extrabold tracking-tight text-white">
                {APP_NAME.slice(0, 4)}<span className="text-[#F45112]">{APP_NAME.slice(4)}</span>
              </span>
            </div>

            <p className="text-slate-300 text-sm leading-7 lg:max-w-md">
              Your trusted destination for premium fashion, electronics, and daily essentials.
              Discover unbeatable quality and seamless service today.
            </p>

            <div className="flex gap-3">
              {FOOTER_LINKS.social.map((item) => {
                const Icon = socialIcons[item.name];
                return (
                  <a key={item.name} href={item.path} aria-label={item.name} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 text-slate-300 hover:border-white hover:text-white transition">
                    {Icon && <Icon className="w-5 h-5" />}
                  </a>
                );
              })}
            </div>
          </div>

          {/* RIGHT - LINKS */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:gap-10">

            {/* Company */}
            <div>
              <h3 className="text-sm font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                {FOOTER_LINKS.about.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-slate-300 hover:text-white text-sm transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div className=''>
              <h3 className="text-sm font-semibold mb-4">Support</h3>
              <ul className="space-y-2">
                {FOOTER_LINKS.help.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-slate-300 hover:text-white text-sm transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-sm font-semibold mb-4">Contact</h3>
              <ul className="space-y-3 text-slate-300 text-sm">

                <li className="flex items-start gap-2">
                  <FiMapPin className="mt-1 shrink-0" />
                  <span>123 Tech Avenue, Bangalore</span>
                </li>

                <li className="flex items-center gap-2">
                  <FiPhone />
                  <span>+91 98765 43210</span>
                </li>

                <li className="flex items-center gap-2">
                  <FiMail />
                  <span>support@{APP_NAME.toLowerCase()}.com</span>
                </li>

              </ul>
            </div>

          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-12 border-t border-slate-700 pt-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {FOOTER_LINKS.policy.map((link) => (
              <Link key={link.name} to={link.path} className="text-slate-400 hover:text-white text-sm transition-colors">
                {link.name}
              </Link>
            ))}
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;