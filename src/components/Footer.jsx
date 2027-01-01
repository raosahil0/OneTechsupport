import { Mail, Phone, MapPin, Share2, Send, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import logoDarkWebp from "../assets/logo-dark-bg.webp";
import logoDarkPng from "../assets/logo-dark-bg.png";
import { checkRateLimit, recordAttempt, isBotSubmission } from "../utils/rateLimiter";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newsletterMessage, setNewsletterMessage] = useState("");

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setNewsletterMessage("");

    // 1. Honeypot check for bots
    if (isBotSubmission(honeypot)) {
      setNewsletterMessage("Subscribed successfully! Thank you.");
      setEmail("");
      return;
    }

    // 2. Client-side rate limiting check
    const rateCheck = checkRateLimit("newsletter_form", {
      minIntervalMs: 20000,
      maxPerWindow: 3,
      windowMs: 5 * 60 * 1000,
    });
    if (!rateCheck.allowed) {
      setNewsletterMessage(rateCheck.message);
      return;
    }

    setIsSubmitting(true);

    try {
      const { saveLead } = await import("../services/databaseService");
      await saveLead({ email: email.trim().toLowerCase(), source: "newsletter" });
      recordAttempt("newsletter_form");
      setNewsletterMessage("Subscribed successfully! Thank you.");
      setEmail("");
    } catch (error) {
      console.error("Failed to subscribe:", error);
      setNewsletterMessage(error?.message || "Error subscribing. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-slate-950 text-white pt-20 border-t border-slate-900 font-sans">
      {/* Main Footer Grid */}
      <div className="w-full max-w-[98%] 2xl:max-w-[1750px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 pb-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Column 1: Company Profile */}
        <div className="lg:col-span-2 space-y-5">
          <Link to="/" className="inline-block group" aria-label="SKONE Tech Support Home">
            <picture>
              <source srcSet={logoDarkWebp} type="image/webp" />
              <img
                src={logoDarkPng}
                alt="SKONE Tech Support"
                width="168"
                height="44"
                loading="lazy"
                decoding="async"
                className="h-10 sm:h-11 w-auto object-contain transition-opacity duration-300 group-hover:opacity-90"
              />
            </picture>
          </Link>
          <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
            Secure Cloud Solutions, Enterprise IT Support & Custom Software Engineering. We deliver SLA-backed managed systems designed to scale tech operations for modern enterprises.
          </p>
          <div className="space-y-2.5 text-xs text-slate-400 pt-2">
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-blue flex-shrink-0" />
              <a href="mailto:skonetechsupport@gmail.com" className="hover:text-white transition-colors">skonetechsupport@gmail.com</a>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-brand-blue flex-shrink-0" />
              <a href="tel:+917678627526" className="hover:text-white transition-colors">+91 7678627526</a>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
              <span>Gurugram, Delhi, Noida, Jaipur, Bhiwadi, Dharuhera, Rewari, Chandigarh, Neemrana, Behror</span>
            </p>
          </div>
        </div>

        {/* Column 2: Core Services */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200">Services</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link to="/app-and-web-development" className="hover:text-white transition-colors">App & Web Development</Link></li>
            <li><Link to="/software-development" className="hover:text-white transition-colors">Software Development</Link></li>
            <li><Link to="/tech-support" className="hover:text-white transition-colors">24/7 Tech Support</Link></li>
            <li><Link to="/it-support" className="hover:text-white transition-colors">IT Support Services</Link></li>
            <li><Link to="/managed-it-services" className="hover:text-white transition-colors">Managed IT Services</Link></li>
            <li><Link to="/network-support" className="hover:text-white transition-colors">Network Support</Link></li>
            <li><Link to="/server-support" className="hover:text-white transition-colors">Server Maintenance</Link></li>
            <li><Link to="/cyber-security" className="hover:text-white transition-colors">Cybersecurity Services</Link></li>
            <li><Link to="/computer-repair" className="hover:text-white transition-colors">Computer & Laptop Repair</Link></li>
            <li><Link to="/printer-support" className="hover:text-white transition-colors">Printer Support</Link></li>
            <li><Link to="/annual-maintenance-contract" className="hover:text-white transition-colors">IT Annual Maintenance (AMC)</Link></li>
          </ul>
        </div>

        {/* Column 3: Industries We Serve */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200">Industries</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link to="/about" className="hover:text-white transition-colors">Healthcare</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">Finance & Banking</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">Government Sector</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">Retail & Logistics</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">Tech Startups</Link></li>
          </ul>
        </div>

        {/* Column 4: Quick Connections & Socials */}
        <div className="space-y-4">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-200">Quick Links</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/projects" className="hover:text-white transition-colors">Projects Portfolio</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Latest Insights</Link></li>
            <li><Link to="/clients" className="hover:text-white transition-colors">Client Reviews</Link></li>
            <li><Link to="/login" className="hover:text-white transition-colors">Client Portal</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Get Support</Link></li>
          </ul>
          
          <div className="pt-4 flex items-center gap-3 text-slate-400">
            <a 
              href="https://instagram.com/thekeda.r" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white transition-colors p-2 bg-slate-900 border border-slate-800 rounded-xl"
              aria-label="Instagram"
            >
              <Share2 className="w-3.5 h-3.5" />
            </a>
            <a 
              href="https://wa.me/917678627526" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white transition-colors p-2 bg-slate-900 border border-slate-800 rounded-xl"
              aria-label="WhatsApp"
            >
              <Send className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Newsletter Block */}
      <div className="border-t border-slate-900 py-10 bg-slate-950">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h4 className="text-base font-bold text-slate-200">Stay Tuned for Insights</h4>
            <p className="text-xs text-slate-400 mt-1">Get strategic IT consulting tips, updates, and news direct to your inbox.</p>
          </div>
          
          <form 
            onSubmit={handleNewsletterSubmit}
            className="w-full md:max-w-sm flex flex-col gap-2"
          >
            {/* Honeypot field for bot trapping */}
            <input
              type="text"
              name="user_subscribe_hp"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex="-1"
              autoComplete="off"
              style={{ display: "none", opacity: 0, position: "absolute", left: "-9999px" }}
              aria-hidden="true"
            />
            <div className="flex items-center gap-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address for newsletter
              </label>
              <input 
                id="newsletter-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                aria-label="Email address for newsletter"
                className="flex-1 px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-blue"
              />
              <button 
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2.5 bg-brand-blue hover:bg-blue-700 text-white font-extrabold rounded-xl text-xs transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? "Syncing..." : "Subscribe"}
              </button>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
              <ShieldCheck className="w-3 h-3 text-brand-blue" />
              <span>Protected by anti-spam rate limiting</span>
            </div>
          </form>
        </div>
        
        {newsletterMessage && (
          <p className="text-center text-[10px] font-bold text-blue-300 mt-3">{newsletterMessage}</p>
        )}
      </div>

      {/* Copyright Footer */}
      <div className="border-t border-slate-950/20 py-6 bg-slate-950 text-center">
        <div className="w-full max-w-[98%] 2xl:max-w-[1750px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-semibold text-slate-500">
          <p>&copy; 2026 SKONE Tech Support. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
