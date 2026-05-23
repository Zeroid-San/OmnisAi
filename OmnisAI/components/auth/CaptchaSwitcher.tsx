"use client";

import { useEffect, useState } from "react";

export function CaptchaSwitcher() {
  const [provider, setProvider] = useState<"hcaptcha" | "turnstile">("hcaptcha");
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://hcaptcha.com/1/api.js";
    script.async = true;
    script.defer = true;
    script.onerror = () => setProvider("turnstile");
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  useEffect(() => {
    if (provider === "turnstile") {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
      script.async = true;
      script.defer = true;
      script.onerror = () => setHasError(true);
      document.body.appendChild(script);

      return () => {
        document.body.removeChild(script);
      };
    }
  }, [provider]);

  if (hasError) {
    return (
      <div className="rounded-3xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 dark:border-rose-800 dark:bg-rose-950/70 dark:text-rose-200">
        CAPTCHA unavailable. Please refresh or try again later.
      </div>
    );
  }

  return (
    <div className="space-y-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950/70">
      <p className="text-sm text-slate-700 dark:text-slate-300">Bot protection</p>
      {provider === "hcaptcha" ? (
        <div className="h-24 w-full rounded-3xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-400">
          <p className="font-medium">hCaptcha</p>
          <p className="mt-2">Automatically loaded. If the widget fails, fallback to Cloudflare Turnstile.</p>
          <div className="mt-3" data-sitekey={process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY} data-callback="onSubmit"></div>
        </div>
      ) : (
        <div className="h-24 w-full rounded-3xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-950/80 dark:text-slate-400">
          <p className="font-medium">Cloudflare Turnstile</p>
          <p className="mt-2">Using fallback CAPTCHA for better availability.</p>
          <div className="mt-3 cf-turnstile" data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY} />
        </div>
      )}
    </div>
  );
}
