import { Search, X, ChevronDown, Menu } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { categoryData } from '../data/productData';
import { useLanguage } from '../context/LanguageContext';
import AboutModal from './AboutModal';

export default function Header() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [aboutOpen, setAboutOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileProductsOpen(false);
    setSearchQuery('');
  };

  // Close search and mobile menu on Escape key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setSearchQuery('');
        setMobileOpen(false);
        setMobileProductsOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Clear search query when searchOpen becomes false
  useEffect(() => {
    if (!searchOpen) {
      setSearchQuery('');
    }
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = aboutOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [aboutOpen]);

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    // Navigate to products page with search query parameter
    navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    setSearchOpen(false);
    closeMobileMenu();
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <>
      <header className="relative backdrop-blur-lg border-b border-white/10 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center space-x-3">
              <img src="/BBST_Green.png?v=2" alt="Bright Business Services and Trading" width={1328} height={250} className="h-11 md:h-9 lg:h-14 w-auto object-contain" />
              <div></div>
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <nav className="flex items-center space-x-8">
                <Link to="/" className="text-black-700 hover:text-green-700 font-medium transition-colors">{t.nav.home}</Link>
                <div
                  className="relative"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                >
                  <Link
                    to="/products"
                    className="flex items-center gap-1 text-black-700 hover:text-green-700 font-medium transition-colors"
                  >
                    {t.nav.products}
                    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`} />
                  </Link>
                  {productsOpen && (
                    <div className="absolute left-0 top-full pt-2 w-72 z-50">
                      <div className="bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden">
                        <div className="py-1">
                          {categoryData.map((cat) => (
                            <Link
                              key={cat.slug}
                              to={`/products/${cat.slug}`}
                              className="flex items-center gap-3 px-4 py-3 text-sm text-slate-700 hover:bg-[#013220] hover:text-white transition-colors group"
                              onClick={() => setProductsOpen(false)}
                            >
                              <img
                                src={cat.image}
                                alt={cat.name}
                                className="w-8 h-8 rounded-md object-cover flex-shrink-0"
                              />
                              <span className="font-medium leading-tight">{t.categoryNames[cat.slug] || cat.name}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setAboutOpen(true)}
                  className="text-black-700 hover:text-green-700 font-medium transition-colors"
                >
                  {t.nav.about}
                </button>
                <Link to="/contact" className="text-black-700 hover:text-green-700 font-medium transition-colors">{t.nav.contact}</Link>
                <a
                  href="https://bbst.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-[#013220] text-white text-sm font-semibold hover:bg-[#024a2f] transition-colors"
                >
                  Tech
                </a>
              </nav>

              <div className="flex items-center gap-1">
                {searchOpen ? (
                  <div className="flex items-center bg-slate-100 rounded-full px-3 py-1.5 gap-2 transition-all w-64">
                    <Search className="w-4 h-4 text-black-500 flex-shrink-0" />
                    <input
                      autoFocus
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={handleSearchKeyDown}
                      placeholder={t.search.placeholder}
                      className="bg-transparent text-sm text-black-800 placeholder-slate-400 outline-none w-full"
                    />
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={handleSearch} 
                        className="text-green-700 hover:text-green-900 transition-colors"
                        title="Search"
                      >
                        <Search className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => { setSearchOpen(false); setSearchQuery(''); }} 
                        className="text-black-400 hover:text-slate-600 transition-colors"
                        title="Close"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setSearchOpen(true)}
                    className="p-2 rounded-full text-black-600 hover:text-green-700 hover:bg-green-50 transition-colors"
                  >
                    <Search className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => (mobileOpen ? closeMobileMenu() : setMobileOpen(true))}
              className="md:hidden p-2.5 -mr-2.5 rounded-full text-slate-800 hover:text-green-700 hover:bg-green-50 transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            id="mobile-menu"
            className="md:hidden absolute inset-x-0 top-full bg-white border-t border-slate-100 shadow-xl max-h-[calc(100dvh-7.5rem)] overflow-y-auto overscroll-contain"
          >
            <div className="px-4 py-4">
              <form
                role="search"
                onSubmit={(e) => { e.preventDefault(); handleSearch(); }}
                className="flex items-center bg-slate-100 rounded-full pl-4 pr-1 mb-3"
              >
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.search.placeholder}
                  aria-label="Search products"
                  className="bg-transparent text-base text-slate-800 placeholder-slate-500 outline-none w-full min-w-0 py-2.5"
                />
                <button type="submit" aria-label="Search" className="p-3 text-slate-600 hover:text-green-700 transition-colors">
                  <Search className="w-5 h-5" />
                </button>
              </form>

              <nav aria-label="Mobile">
                <Link to="/" onClick={closeMobileMenu} className="block w-full text-left px-3 py-3 rounded-lg text-slate-800 font-medium hover:text-green-700 hover:bg-green-50 transition-colors">{t.nav.home}</Link>

                <div className="flex items-center">
                  <Link to="/products" onClick={closeMobileMenu} className="block w-full text-left px-3 py-3 rounded-lg text-slate-800 font-medium hover:text-green-700 hover:bg-green-50 transition-colors">{t.nav.products}</Link>
                  <button
                    type="button"
                    onClick={() => setMobileProductsOpen((v) => !v)}
                    className="p-3 rounded-lg text-slate-600 hover:text-green-700 hover:bg-green-50 transition-colors"
                    aria-label={mobileProductsOpen ? 'Hide product categories' : 'Show product categories'}
                    aria-expanded={mobileProductsOpen}
                  >
                    <ChevronDown className={`w-5 h-5 transition-transform duration-200 ${mobileProductsOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                {mobileProductsOpen && (
                  <div className="ml-3 pl-2 border-l-2 border-green-100">
                    {categoryData.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/products/${cat.slug}`}
                        onClick={closeMobileMenu}
                        className="block px-3 py-3 rounded-lg text-sm text-slate-700 hover:text-green-700 hover:bg-green-50 transition-colors"
                      >
                        {t.categoryNames[cat.slug] || cat.name}
                      </Link>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => { closeMobileMenu(); setAboutOpen(true); }}
                  className="block w-full text-left px-3 py-3 rounded-lg text-slate-800 font-medium hover:text-green-700 hover:bg-green-50 transition-colors"
                >
                  {t.nav.about}
                </button>
                <Link to="/contact" onClick={closeMobileMenu} className="block w-full text-left px-3 py-3 rounded-lg text-slate-800 font-medium hover:text-green-700 hover:bg-green-50 transition-colors">{t.nav.contact}</Link>
                <a
                  href="https://bbst.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  className="block mt-3 px-4 py-3 rounded-full bg-[#013220] text-white text-center font-semibold hover:bg-[#024a2f] transition-colors"
                >
                  Tech
                </a>
              </nav>
            </div>
          </div>
        )}
      </header>
      <AboutModal open={aboutOpen} onClose={() => setAboutOpen(false)} />
    </>
  );
}
