import Image from "next/image"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0b0d10] border-t border-[#2a2f38] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Image src="/images/logo.png" alt="Kitsune Logo" width={120} height={35} className="h-8 w-auto" />
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            {/* X/Twitter */}
            <a
              href="https://x.com/Kitsune9T_"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#bfc5c9] hover:text-[#46D7C7] transition-colors"
              aria-label="Follow Kitsune on X (Twitter)"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a
              href="https://linktr.ee/kitsune9t"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#bfc5c9] hover:text-[#46D7C7] transition-colors"
              aria-label="Visit Kitsune Linktree"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.953 15.066l-.007.046-.007.045 4.007-4.008-.074-4.053-3.92 3.921-1.037-1.037 3.921-3.92-4.053-.074-4.008 4.007.046-.007.045-.007L.82 8.026 4.829 4.017.866 0h4.008l2.961 2.961 2.96-2.96h4.008l-3.962 4.016L14.8 8.026l-2.046 1.963.045.007.046.007-4.008-4.007-.074 4.053 3.921 3.92-1.037 1.037-3.92-3.921-4.053.074 4.007 4.008-.007-.046-.007-.045 1.963 2.046-4.008 4.008.962 3.962h-4.008l-2.96-2.96-2.961 2.96H.82l3.962-4.008L.82 15.066h4.008z" />
              </svg>
            </a>

            {/* Telegram (Coming Soon) */}
            <span
              className="inline-flex items-center gap-2 text-[#bfc5c9]/50 cursor-not-allowed"
              title="Telegram coming soon"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
              <span className="text-xs bg-[#2a2f38] px-2 py-1 rounded-full">Soon</span>
            </span>

            <a
              href="https://kitsune9t.gitbook.io/kitsune-docs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#bfc5c9] hover:text-[#46D7C7] transition-colors"
              aria-label="Visit Kitsune Documentation"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10.802 17.77a.703.703 0 1 1-.002 1.406.703.703 0 0 1 .002-1.406m11.024-4.347a.703.703 0 1 1 .001-1.406.703.703 0 0 1-.001 1.406m0-2.876a2.176 2.176 0 0 0-2.174 2.174c0 .233.039.465.115.691l-7.181 3.823a2.165 2.165 0 0 0-1.784-.937c-.829 0-1.584.475-1.95 1.216l-6.451-3.402c-.682-.358-1.192-1.48-1.138-2.502.028-.533.212-.947.493-1.107.178-.1.392-.092.62.027l.042.023c1.71.9 7.304 3.847 7.54 3.956.363.169.565.237 1.185-.057l11.564-6.014c.17-.064.368-.227.368-.474 0-.342-.354-.477-.355-.477-.658-.315-1.669-.788-2.655-1.25-2.108-.987-4.497-2.105-5.546-2.655-.906-.474-1.635-.074-1.765.006l-.252.125C7.78 6.048 1.46 9.178 1.1 9.397.457 9.789.058 10.57.006 11.539c-.08 1.537.703 3.14 1.824 3.727l6.822 3.518a2.175 2.175 0 0 0 2.15 1.862 2.177 2.177 0 0 0 2.173-2.14l7.514-4.073c.38.298.853.461 1.337.461A2.176 2.176 0 0 0 24 12.72a2.176 2.176 0 0 0-2.174-2.174" />
              </svg>
            </a>
          </div>

          {/* Copyright */}
          <p className="text-[#bfc5c9]/60 text-sm">&copy; {currentYear} Kitsune. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
