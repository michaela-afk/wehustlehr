export default function Footer() {
  return (
    <footer className="bg-[#1C1C2A] py-10 px-6">
      <div className="max-w-6xl mx-auto relative flex items-center justify-center gap-6">
        {/* Logo — absolute left */}
        <a href="#hero" aria-label="We Hustle HR — home" className="absolute left-0">
          <img
            src="/logo-cream.svg"
            alt="We Hustle HR"
            style={{ height: 36 }}
          />
        </a>

        {/* Copyright — truly centered */}
        <p className="text-[#FAF9F7]/50 text-sm text-center">
          © 2025 We Hustle HR. All rights reserved.
        </p>

        {/* Links — absolute right */}
        <div className="absolute right-0 flex items-center gap-6">
          <a
            href="https://www.linkedin.com/company/106350116/admin/dashboard/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FAF9F7]/60 text-sm font-medium hover:text-[#FFD84D] transition-colors duration-200"
          >
            LinkedIn
          </a>
          <a
            href="mailto:info@suhr.cz"
            className="text-[#FAF9F7]/60 text-sm font-medium hover:text-[#FFD84D] transition-colors duration-200"
          >
            info@suhr.cz
          </a>
        </div>
      </div>

      {/* Superpowered by Sloneek */}
      <div className="flex items-center justify-center mt-6">
        <a
          href="https://sloneek.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[#FAF9F7]/60 hover:text-[#FAF9F7]/90 transition-colors duration-200"
        >
          <span className="text-xs font-medium whitespace-nowrap">
            Superpowered by sloneek.com
          </span>
          <img
            src="/sloneek-logo.svg"
            alt="Sloneek"
            style={{ height: 30, filter: "brightness(0) invert(1)" }}
          />
        </a>
      </div>
    </footer>
  );
}
