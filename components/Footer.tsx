import { HardHat, Mail } from "lucide-react";

const APP_URL = "https://constructionos-frontend.vercel.app";
const CONTACT_EMAIL = "arushreddymadireddy@gmail.com";

export function Footer() {
  return (
    <footer className="bg-dark border-t border-white/[0.06] py-12">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-amber/10 flex items-center justify-center">
                <HardHat size={14} className="text-amber" />
              </div>
              <span className="font-extrabold text-on-dark">
                Construction<span className="text-amber">OS</span>
              </span>
            </div>
            <p className="text-on-dark-soft text-sm max-w-xs">
              The operating system for construction sites - built for how
              Indian contractors actually run their sites.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-2 text-sm text-on-dark-soft hover:text-on-dark transition-colors"
            >
              <Mail size={14} />
              {CONTACT_EMAIL}
            </a>
            <div className="flex gap-5 text-sm">
              <a href={`${APP_URL}/login`} className="text-on-dark-soft hover:text-on-dark transition-colors">
                Log in
              </a>
              <a href={`${APP_URL}/signup`} className="text-on-dark-soft hover:text-on-dark transition-colors">
                Sign up
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mt-10 pt-6 text-xs text-on-dark-soft/60">
          &copy; {new Date().getFullYear()} ConstructionOS. Currently in pilot.
        </div>
      </div>
    </footer>
  );
}
