import React, { useState, useEffect } from 'react';

const Navbar = ({ schema }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const styles = {
    glass: { base: 'bg-white/95 backdrop-blur', scrolled: 'py-2 shadow-xl', text: 'text-gray-800', link: 'text-gray-700 hover:text-blue-600', cta: 'bg-blue-600 text-white', search: 'bg-white/20 text-gray-800', auth: 'bg-gray-200 text-gray-800' },
    blue: { base: 'bg-blue-600', scrolled: 'py-2 shadow-lg', text: 'text-white', link: 'text-white hover:text-blue-200', cta: 'bg-white text-blue-600', search: 'bg-white/20 text-white', auth: 'bg-white text-blue-600' },
    dark: { base: 'bg-gray-900', scrolled: 'py-2 shadow-xl', text: 'text-white', link: 'text-white hover:text-blue-400', cta: 'bg-white text-gray-900', search: 'bg-gray-800 text-white', auth: 'bg-gray-700 text-white' },
    restaurant: { base: 'bg-orange-500/90 backdrop-blur', scrolled: 'py-2 shadow-xl', text: 'text-white', link: 'text-white hover:text-orange-200', cta: 'bg-red-500 text-white', search: 'bg-white/20 text-white', auth: 'bg-red-400 text-white' },
    ecommerce: { base: 'bg-gradient-to-r from-green-500 to-teal-500', scrolled: 'py-2 shadow-xl', text: 'text-white', link: 'text-white hover:text-green-200', cta: 'bg-white text-green-500', search: 'bg-white/20 text-white', auth: 'bg-white text-green-500' }
  };

  const style = styles[schema.style] || styles.glass;
  const navClass = `fixed top-0 w-full z-40 ${style.base} ${scrolled ? style.scrolled : 'py-4'} transition-all px-6`; // z-40 (sidenav below)

  const toggleAuth = () => setIsLoggedIn(!isLoggedIn);

  return (
    <>
      <nav className={navClass}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className={`text-2xl font-bold ${style.text}`}>{schema.logo}</div>
          
          <div className="hidden md:flex items-center flex-1 justify-center space-x-8">
            {schema.search && (
              <input 
                type="text" 
                placeholder={schema.search.placeholder} 
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className={`${style.search} px-4 py-2 rounded-full w-64 focus:outline-none`}
              />
            )}
            {/* 👇 FIXED! Safe menu.map */}
            <ul className="flex space-x-8">
              {(schema.menu || []).map((item, i) => (  // ← SAFE! Empty array fallback
                <li key={i}>
                  <a href={`#${item.split(' ')[0].toLowerCase()}`} className={`${style.link} font-medium`}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="hidden md:flex items-center space-x-2">
            {schema.auth && (
              <button onClick={toggleAuth} className={`${style.auth} px-4 py-2 rounded-lg font-medium`}>
                {isLoggedIn ? '👋 Logout' : '👤 Login'}
              </button>
            )}
            <button className={`${style.cta} px-4 py-2 rounded-lg font-medium`}>
              {schema.cta}
            </button>
          </div>
          
          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            <div className={`${style.text} space-y-1.5`}>
              <span className={`block w-6 h-0.5 bg-current ${mobileOpen ? 'rotate-45 translate-y-1' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-current ${mobileOpen ? 'opacity-0' : ''}`}></span>
              <span className={`block w-6 h-0.5 bg-current ${mobileOpen ? '-rotate-45 -translate-y-1' : ''}`}></span>
            </div>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className={`md:hidden fixed top-16 w-full ${style.base} shadow-lg py-8 z-30`}>
          <div className="flex flex-col items-center space-y-4">
            {(schema.menu || []).map((item, i) => (
              <a key={i} href={`#${item.split(' ')[0].toLowerCase()}`} className={`${style.text} text-lg`} onClick={() => setMobileOpen(false)}>
                {item}
              </a>
            ))}
            {schema.auth && <button onClick={() => { toggleAuth(); setMobileOpen(false); }} className={`${style.auth} px-6 py-3 w-full`}>{isLoggedIn ? 'Logout' : 'Login'}</button>}
            <button className={`${style.cta} px-6 py-3 w-full`}>{schema.cta}</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;