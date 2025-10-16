import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminSidenav = ({ schema, open, setOpen }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  // 👈 MOBILE CHECK
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 👇 20+ NEON STYLES
  const styles = {
    neon: { 
      bg: 'bg-gradient-to-br from-gray-900 via-purple-900/20 to-black/50 backdrop-blur-xl border-r border-blue-500/30',
      item: 'relative bg-gray-900/50 hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-purple-600/20 text-white border border-transparent hover:border-blue-500/50 rounded-lg overflow-hidden',
      itemActive: 'bg-gradient-to-r from-blue-600/30 to-purple-600/30 border-blue-500/70 shadow-lg shadow-blue-500/25',
      icon: 'text-blue-400 group-hover:text-white drop-shadow-lg', 
      iconPulse: 'animate-pulse',
      glow: 'hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] hover:shadow-blue-500/50 group-hover:shadow-purple-500/30',
      text: 'bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-sm',
      textGlow: 'hover:drop-shadow-lg',
      btn: 'bg-gray-800/50 hover:bg-blue-600/20 border border-blue-500/30 hover:border-blue-400/50 backdrop-blur',
      btnGlow: 'hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]',
      submenu: 'bg-black/30 border-l-2 border-blue-500/50 backdrop-blur-sm',
      submenuItem: 'hover:bg-blue-500/10 border-l-4 border-blue-500/70',
      overlay: 'fixed inset-0 bg-black/60 backdrop-blur-2xl z-40'
    }
  };

  const style = styles[schema.style] || styles.neon;
  const width = collapsed ? 64 : 256;

  // 👈 DESKTOP ALWAYS 256px, MOBILE TOGGLE
  const finalWidth = isMobile ? (open ? width : 0) : width;

  return (
    <>
      {/* MOBILE OVERLAY */}
      <AnimatePresence>
        {isMobile && open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={style.overlay}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* SIDENAV */}
      <motion.aside 
        initial={false}
        animate={{ width: finalWidth }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className={`${style.bg} h-screen fixed left-0 top-0 z-50 overflow-hidden`}
        style={{ width: finalWidth }}
      >
        {/* TOGGLE BUTTON - MOBILE ONLY */}
        {isMobile && open && (
          <button 
            onClick={() => setOpen(false)}
            className={`${style.btn} ${style.btnGlow} absolute top-4 right-4 p-2 rounded-full text-white`}
          >
            ×
          </button>
        )}

        {/* HEADER */}
        <div className="p-4 border-b border-blue-500/30">
          <motion.h1 
            className={`${style.text} ${style.textGlow} text-xl font-bold`}
            animate={{ opacity: collapsed ? 0 : 1 }}
          >
            {collapsed ? '' : schema.title}
          </motion.h1>
          
          {!isMobile && (
            <button 
              onClick={() => setCollapsed(!collapsed)} 
              className={`${style.btn} ${style.btnGlow} ml-2 p-1`}
            >
              {collapsed ? '→' : '←'}
            </button>
          )}
        </div>

        {/* MENU */}
        <nav className="p-2">
          <ul className="space-y-2">
            {schema.menu.map((item, i) => (
              <li key={i}>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveMenu(activeMenu === i ? null : i)}
                  className={`
                    ${style.item} 
                    ${activeMenu === i ? style.itemActive : ''} 
                    ${style.glow} 
                    w-full flex items-center p-4 rounded-lg text-left group transition-all duration-300
                  `}
                >
                  <span className={`${style.icon} ${style.iconPulse} mr-3 text-xl flex-shrink-0`}>
                    {item.icon}
                  </span>
                  
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className={`${style.text} ${style.textGlow}`}
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>

                  {activeMenu === i && (
                    <motion.div 
                      className="ml-auto w-2 h-2 bg-blue-500 rounded-full"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    />
                  )}
                </motion.button>

                {/* SUBMENU */}
                <AnimatePresence>
                  {activeMenu === i && item.submenu && !collapsed && (
                    <motion.ul
                      initial={{ height: 0, opacity: 0, x: -20 }}
                      animate={{ height: 'auto', opacity: 1, x: 0 }}
                      exit={{ height: 0, opacity: 0, x: -20 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className={`${style.submenu} ml-6 space-y-1 mt-2`}
                    >
                      {item.submenu.map((sub, j) => (
                        <motion.li key={j}>
                          <a 
                            href={sub.href} 
                            className={`${style.submenuItem} ${style.glow} p-3 text-sm rounded flex items-center transition-all`}
                          >
                            <span className="w-1 h-1 bg-blue-500 rounded-full mr-3"></span>
                            {sub.label}
                          </a>
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
        </nav>
      </motion.aside>
    </>
  );
};

export default AdminSidenav;