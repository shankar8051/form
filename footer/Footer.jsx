import React from 'react';

const Footer = ({ schema }) => {
  const styles = {
    glass: { bg: 'bg-white/95 backdrop-blur border-t border-gray-200', text: 'text-gray-800', link: 'hover:text-blue-600' },
    dark: { bg: 'bg-gray-900 border-t border-gray-800', text: 'text-white', link: 'hover:text-blue-400' },
    blue: { bg: 'bg-blue-600 border-t border-blue-500', text: 'text-white', link: 'hover:text-blue-200' },
    gradient: { bg: 'bg-gradient-to-r from-purple-600 to-blue-600', text: 'text-white', link: 'hover:text-white/80' }
  };

  const style = styles[schema.style] || styles.glass;
  const textClass = `${style.text} ${style.link}`;

  return (
    <>
      {/* Desktop Footer - Multi-Column */}
      <footer className={`hidden md:block ${style.bg} py-12 px-6`}>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: About */}
          <div>
            <h3 className="text-xl font-bold mb-4">{schema.logo}</h3>
            <p className="text-sm mb-4 opacity-80">{schema.about || 'World leading brand with innovative solutions.'}</p>
            <div className="flex space-x-4">
              {schema.social?.map((s, i) => (
                <a key={i} href={s.href} className="text-2xl hover:scale-110 transition-all">{s.icon}</a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {schema.links?.map((l, i) => (
                <li key={i}><a href={l.href} className={textClass}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              {schema.services?.map((s, i) => (
                <li key={i}><a href={s.href} className={textClass}>{s.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
            <div className="flex flex-col space-y-2">
              <input type="email" placeholder="Your email" className="px-3 py-2 rounded text-gray-700 focus:outline-none" />
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-all">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-6 text-center text-sm opacity-70">
          © 2025 {schema.logo}. All rights reserved.
        </div>
      </footer>

      {/* Mobile Footer - Tabs */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur border-t border-gray-200 dark:bg-gray-900 dark:border-gray-800 z-40">
        <div className="flex justify-around py-2">
          {schema.tabs?.map((tab, i) => (
            <a key={i} href={tab.href} className="flex flex-col items-center space-y-1 text-xs transition-all hover:scale-110">
              <span className="text-xl">{tab.icon}</span>
              <span className={`${style.text}`}>{tab.label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Spacer for Mobile Tabs */}
      <div className="md:hidden pb-16"></div>
    </>
  );
};

export default Footer;