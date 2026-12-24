import { useEffect, useRef, useState, useImperativeHandle, forwardRef } from "react";
import { ShieldCheck, ShieldAlert } from "lucide-react";

/**
 * ReCaptcha — React 19 compatible Google reCAPTCHA v2 Component
 * 
 * Usage:
 *   <ReCaptcha ref={recaptchaRef} onVerify={(token) => setCaptchaToken(token)} />
 * 
 * Behavior:
 * - If VITE_RECAPTCHA_SITE_KEY is provided, renders the real Google reCAPTCHA widget.
 * - If VITE_RECAPTCHA_SITE_KEY is missing, gracefully falls back to Dev/Demo Mode
 *   with an automated verified state so forms continue to work without breaking.
 */
const ReCaptcha = forwardRef(({ onVerify, onExpire, className = "" }, ref) => {
  const containerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const onVerifyRef = useRef(onVerify);
  const onExpireRef = useRef(onExpire);
  const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    onVerifyRef.current = onVerify;
  }, [onVerify]);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  // Expose reset method to parent
  useImperativeHandle(ref, () => ({
    reset: () => {
      if (typeof window !== "undefined" && window.grecaptcha && widgetIdRef.current !== null) {
        try {
          window.grecaptcha.reset(widgetIdRef.current);
        } catch (e) {
          console.warn("reCAPTCHA reset warning:", e);
        }
      }
      if (!siteKey && import.meta.env.DEV && onVerifyRef.current) {
        onVerifyRef.current("demo_recaptcha_verified");
      }
    },
  }));

  useEffect(() => {
    // Only allow demo bypass in local development; never in production
    if (!siteKey) {
      if (import.meta.env.DEV && onVerifyRef.current) {
        onVerifyRef.current("demo_recaptcha_verified");
      }
      return;
    }

    let isMounted = true;
    let existingScript = null;

    const renderWidget = () => {
      if (!window.grecaptcha || !containerRef.current || widgetIdRef.current !== null) return;
      try {
        window.grecaptcha.ready(() => {
          if (!containerRef.current || widgetIdRef.current !== null) return;
          try {
            const id = window.grecaptcha.render(containerRef.current, {
              sitekey: siteKey,
              callback: (token) => {
                if (onVerifyRef.current) onVerifyRef.current(token);
              },
              "expired-callback": () => {
                if (onExpireRef.current) onExpireRef.current();
              },
              "error-callback": () => {
                if (isMounted) setError(true);
              },
            });
            widgetIdRef.current = id;
            if (isMounted) setIsLoaded(true);
          } catch (renderErr) {
            console.error("reCAPTCHA render error:", renderErr);
          }
        });
      } catch (err) {
        console.error("reCAPTCHA ready error:", err);
      }
    };

    // Load Google reCAPTCHA script if not already on page
    if (typeof window !== "undefined") {
      if (window.grecaptcha && window.grecaptcha.render) {
        renderWidget();
      } else {
        existingScript = document.getElementById("google-recaptcha-script");
        if (!existingScript) {
          const script = document.createElement("script");
          script.id = "google-recaptcha-script";
          script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
          script.async = true;
          script.defer = true;
          script.onload = () => {
            renderWidget();
          };
          script.onerror = () => {
            if (isMounted) setError(true);
          };
          document.head.appendChild(script);
        } else {
          existingScript.addEventListener("load", renderWidget);
        }
      }
    }

    return () => {
      isMounted = false;
      if (existingScript) {
        existingScript.removeEventListener("load", renderWidget);
      }
    };
  }, [siteKey]);

  // Dev mode banner if no API key is in .env; show error in production
  if (!siteKey) {
    if (!import.meta.env.DEV) {
      return (
        <div className={`flex items-center gap-2 text-xs text-amber-700 bg-amber-50 p-2.5 rounded-xl border border-amber-200 ${className}`}>
          <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0" />
          <span>reCAPTCHA site key is not configured.</span>
        </div>
      );
    }
    return (
      <div className={`flex items-center gap-2 p-2.5 rounded-xl border border-brand-blue/20 bg-blue-50/50 text-brand-dark text-xs ${className}`}>
        <ShieldCheck className="w-4 h-4 text-brand-blue flex-shrink-0" />
        <span className="text-gray-600">
          Spam Protection Active <span className="text-brand-blue font-semibold">(Dev Mode)</span>
        </span>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`flex items-center gap-2 text-xs text-amber-700 bg-amber-50 p-2.5 rounded-xl border border-amber-200 ${className}`}>
        <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0" />
        <span>reCAPTCHA failed to load. Please check your connection.</span>
      </div>
    );
  }

  return (
    <div className={`recaptcha-wrapper min-h-[78px] flex items-center justify-start ${className}`}>
      <div ref={containerRef} />
      {!isLoaded && (
        <div className="text-xs text-gray-400 animate-pulse">
          Loading verification...
        </div>
      )}
    </div>
  );
});

ReCaptcha.displayName = "ReCaptcha";

export default ReCaptcha;
