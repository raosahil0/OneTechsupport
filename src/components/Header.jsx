import { Link, NavLink, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { Menu, X, ArrowRight, User } from "lucide-react";
import logoWebp from "../assets/logo.webp";
import logoPng from "../assets/logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const progressBarRef = useRef(null);
  const lastAuthStateRef = useRef(null);

  const location = useLocation();

  // Close mobile drawer whenever route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let ticking = false;

    const updateScrollUI = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        const next = y > 15;
        return prev === next ? prev : next;
      });

      if (progressBarRef.current) {
        const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = totalScroll > 0 ? Math.min(1, Math.max(0, y / totalScroll)) : 0;
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    };

    updateScrollUI();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const checkUser = async () => {
      try {
        // Only load Supabase SDK if an active session key exists in localStorage
        const hasSession = Object.keys(localStorage).some(
          (k) => k.includes("auth-token") || k.includes("supabase")
        );
        if (!hasSession) {
          if (lastAuthStateRef.current !== false) {
            lastAuthStateRef.current = false;
            setCurrentUser(null);
          }
          return;
        }
        // Avoid redundant network calls on every navigation when session state hasn't changed
        const isAuthRoute =
          location.pathname === "/login" ||
          location.pathname === "/dashboard" ||
          location.pathname === "/admin";
        if (lastAuthStateRef.current === true && !isAuthRoute) {
          return;
        }
        const { getCurrentClient } = await import("../services/databaseService");
        const user = await getCurrentClient();
        lastAuthStateRef.current = Boolean(user);
        setCurrentUser(user);
      } catch (err) {
        console.error("Auth check failed:", err);
      }
    };
    checkUser();
  }, [location.pathname]);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-semibold transition-all relative py-1.5 ${
      isActive
        ? "text-brand-blue font-bold"
        : "text-slate-700 hover:text-brand-blue"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200/90 py-3"
          : "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/70 py-4.5"
      }`}
    >
      {/* GPU-accelerated Scroll Progress Bar (zero React re-renders on scroll) */}
      <div
        ref={progressBarRef}
        className="absolute top-0 left-0 right-0 h-1 z-50 bg-brand-blue origin-left will-change-transform"
        style={{ transform: "scaleX(0)" }}
      />

      <div className="w-full max-w-[98%] 2xl:max-w-[1750px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 flex justify-between items-center">
        {/* Brand Logo - Crisp original logo for clean white header */}
        <Link to="/" className="flex items-center group py-0.5" aria-label="SKONE Tech Support Home">
          <picture>
            <source srcSet={logoWebp} type="image/webp" />
            <img
              src={logoPng}
              width="168"
              height="48"
              fetchPriority="high"
              decoding="async"
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
              alt="SKONE Tech Support Logo"
            />
          </picture>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8" aria-label="Main Navigation">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/services" className={navLinkClass}>
            Services
          </NavLink>
          <NavLink to="/projects" className={navLinkClass}>
            Projects
          </NavLink>
          <NavLink to="/blog" className={navLinkClass}>
            Insights
          </NavLink>
          <NavLink to="/clients" className={navLinkClass}>
            Reviews
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* CTA Button - Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to={currentUser ? "/dashboard" : "/login"}
            className="text-xs font-bold px-4 py-2.5 rounded-xl transition-all duration-200 shadow-sm flex items-center gap-1.5 cursor-pointer border border-brand-blue/30 hover:border-brand-blue text-brand-blue hover:bg-blue-50"
          >
            <User className="w-3.5 h-3.5" /> {currentUser ? "Dashboard" : "Client Portal"}
          </Link>
          <Link
            to="/contact"
            className="bg-brand-blue hover:bg-blue-600 text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            Get Support <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Hamburger Menu Button - Mobile */}
        <button
          className="md:hidden p-1.5 focus:outline-none rounded-lg transition-colors cursor-pointer text-slate-700 hover:bg-gray-100"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Dropdown Menu */}
      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-40 md:hidden"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
          <nav 
            id="mobile-nav"
            aria-label="Mobile Navigation"
            className="fixed top-20 right-6 left-6 shadow-2xl rounded-2xl p-6 z-50 md:hidden flex flex-col space-y-4 animate-in fade-in slide-in-from-top-4 duration-200 bg-white/95 border border-gray-200 text-slate-900 backdrop-blur-md"
          >
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-base font-bold py-2 px-3 rounded-xl transition-colors ${
                  isActive ? "bg-blue-50 text-brand-blue" : "text-slate-700 hover:bg-slate-50"
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `text-base font-bold py-2 px-3 rounded-xl transition-colors ${
                  isActive ? "bg-blue-50 text-brand-blue" : "text-slate-700 hover:bg-slate-50"
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </NavLink>
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                `text-base font-bold py-2 px-3 rounded-xl transition-colors ${
                  isActive ? "bg-blue-50 text-brand-blue" : "text-slate-700 hover:bg-slate-50"
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Projects
            </NavLink>
            <NavLink
              to="/blog"
              className={({ isActive }) =>
                `text-base font-bold py-2 px-3 rounded-xl transition-colors ${
                  isActive ? "bg-blue-50 text-brand-blue" : "text-slate-700 hover:bg-slate-50"
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Insights
            </NavLink>
            <NavLink
              to="/clients"
              className={({ isActive }) =>
                `text-base font-bold py-2 px-3 rounded-xl transition-colors ${
                  isActive ? "bg-blue-50 text-brand-blue" : "text-slate-700 hover:bg-slate-50"
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Reviews
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `text-base font-bold py-2 px-3 rounded-xl transition-colors ${
                  isActive ? "bg-blue-50 text-brand-blue" : "text-slate-700 hover:bg-slate-50"
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `text-base font-bold py-2 px-3 rounded-xl transition-colors ${
                  isActive ? "bg-blue-50 text-brand-blue" : "text-slate-700 hover:bg-slate-50"
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </NavLink>

            <Link
              to={currentUser ? "/dashboard" : "/login"}
              className="border border-brand-blue/30 text-brand-blue hover:bg-blue-50 font-bold py-3.5 rounded-xl text-center shadow-sm transition-all flex items-center justify-center gap-2"
              onClick={() => setIsMenuOpen(false)}
            >
              <User className="w-4 h-4" /> {currentUser ? "Client Dashboard" : "Client Portal Login"}
            </Link>

            <Link
              to="/contact"
              className="bg-brand-blue text-white font-bold py-3.5 rounded-xl text-center shadow-md hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Get Support <ArrowRight className="w-4 h-4" />
            </Link>
          </nav>
        </>
      )}
    </header>
  );
};

export default Header;
