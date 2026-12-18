import { useState, useMemo, useEffect } from 'react';
import {
  ArrowUpRight,
  ChevronRight,
  Home,
  Info,
  Layers,
} from 'lucide-react';
import {
  CHURCH_CHANNELS,
  CHURCH_INFO,
  getNativeDeepLinkUrl,
  type PlatformId,
} from './data/churchData';
import { ChannelIcon } from './components/ChannelIcon';
import { SplashIntro } from './components/SplashIntro';

type NavSection = 'home' | 'channels' | 'about';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [selectedPlatform, setSelectedPlatform] = useState<PlatformId>('facebook');
  const [activeNav, setActiveNav] = useState<NavSection>('home');

  useEffect(() => {
    const sections: NavSection[] = ['home', 'channels', 'about'];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current: NavSection = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveNav(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const activeChannel = useMemo(
    () => CHURCH_CHANNELS.find((c) => c.id === selectedPlatform) ?? CHURCH_CHANNELS[0],
    [selectedPlatform],
  );

  const scrollToSection = (id: NavSection) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveNav(id);
  };

  const handleOpenChannel = (
    e: React.MouseEvent<HTMLAnchorElement>,
    platform: PlatformId,
    url: string,
  ) => {
    const isAndroid = /Android/i.test(navigator.userAgent);
    if (isAndroid) {
      e.preventDefault();
      window.location.href = getNativeDeepLinkUrl(platform, url);
    }
  };

  return (
    <div className="min-h-screen bg-arch-pattern text-[#161936] selection:bg-[#3A4074] selection:text-white relative overflow-x-hidden">
      {/* Modern Minimalist Splash Screen */}
      <SplashIntro
        isOpen={showSplash}
        onComplete={() => setShowSplash(false)}
      />

      {/* Top Bar */}
      <header className="sticky top-0 z-30 h-14 md:h-16 bg-[#FAFBFD]/90 backdrop-blur-md border-b border-[#E5E8F2]">
        <div className="max-w-5xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="flex items-center gap-2.5 min-w-0 shrink group focus-visible:outline-2 focus-visible:outline-[#3A4074] rounded-lg"
          >
            <img
              src={CHURCH_INFO.logoSrc}
              alt={CHURCH_INFO.name}
              className="w-8 h-8 rounded-full object-contain bg-white ring-1 ring-[#DDE1EE] shrink-0 transition-transform duration-200 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <span className="font-display font-bold text-xs sm:text-base tracking-tight text-[#161936] truncate">
              {CHURCH_INFO.name}
            </span>
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525875]"
            aria-label="ማውጫ"
          >
            {[
              { id: 'home' as const, label: 'መነሻ' },
              { id: 'channels' as const, label: 'ቻናሎች' },
              { id: 'about' as const, label: 'ስለ እኛ' },
            ].map((link) => {
              const isActive = activeNav === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.id);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#161936] focus-visible:outline-2 focus-visible:outline-[#3A4074] rounded ${
                    isActive ? 'text-[#161936] font-semibold' : ''
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#3A4074] origin-left transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('channels')}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#3A4074] hover:bg-[#2C3263] active:scale-[0.98] rounded-xl transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3A4074]"
            >
              <span>ቻናሎች</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main className="pb-20 md:pb-0 relative">
        {/* HOME SECTION */}
        <section
          id="home"
          className="scroll-mt-20 relative pt-10 pb-14 sm:pt-16 sm:pb-20 border-b border-[#E5E8F2]"
        >
          {/* Subtle architectural arch structure in hero background */}
          <svg
            className="pointer-events-none absolute right-0 top-0 h-full w-full max-w-3xl opacity-[0.06]"
            viewBox="0 0 600 500"
            fill="none"
            preserveAspectRatio="xMaxYMin slice"
            aria-hidden="true"
          >
            <circle cx="480" cy="140" r="190" stroke="#3A4074" strokeWidth="1" />
            <circle cx="480" cy="140" r="250" stroke="#3A4074" strokeWidth="1" strokeDasharray="5 7" />
            <path d="M290 500V240c0-105 85-190 190-190s190 85 190 190v260" stroke="#3A4074" strokeWidth="1" />
          </svg>

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: Friendly & Short Welcome */}
              <div className="lg:col-span-6 lg:pt-4">
                <p className="hero-stagger-1 text-xs sm:text-sm font-semibold text-[#4C5494]">
                  እንኳን ደህና መጡ
                </p>

                <h1
                  className="hero-stagger-2 mt-3 font-display font-bold tracking-tight text-[#161936] leading-[1.22]"
                  style={{
                    fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
                    textWrap: 'balance',
                  }}
                >
                  በሚከተሉት አድራሻዎች ይከተሉን
                </h1>

                <p className="hero-stagger-3 mt-4 text-base text-[#525875] leading-relaxed max-w-md">
                  መዝሙሮችን፣ ትምህርቶችን እና መረጃዎችን በቀላሉ እዚህ ያገኛሉ።
                </p>

                <div className="hero-stagger-3 mt-7 pt-5 border-t border-[#E5E8F2] inline-flex items-center gap-3 text-sm text-[#525875]">
                  <span className="font-semibold text-[#161936]">{CHURCH_INFO.verse}</span>
                  <span aria-hidden="true">·</span>
                  <span>{CHURCH_INFO.verseRef}</span>
                </div>
              </div>

              {/* Right: Clean 1-Tap Channel List */}
              <div className="lg:col-span-6 hero-stagger-3">
                <div className="space-y-3">
                  {CHURCH_CHANNELS.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => handleOpenChannel(e, channel.id, channel.url)}
                      className="group flex items-center gap-4 min-h-[72px] px-5 py-3.5 bg-white/95 backdrop-blur-xs border border-[#E5E8F2] hover:border-[#3A4074]/40 rounded-2xl transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#3A4074]"
                    >
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${channel.accentBg} ${channel.accentText}`}
                      >
                        <ChannelIcon platform={channel.id} className="w-5 h-5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <span className="block font-display text-base font-bold text-[#161936] group-hover:text-[#3A4074] transition-colors">
                          {channel.name}
                        </span>
                        <span className="block text-xs sm:text-sm text-[#646A87] mt-0.5 truncate">
                          {channel.subtitle}
                        </span>
                      </div>

                      <ChevronRight
                        className="w-5 h-5 text-[#8D93AE] group-hover:text-[#3A4074] group-hover:translate-x-1 transition-all duration-150 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHANNELS SECTION */}
        <section id="channels" className="scroll-mt-20 py-14 sm:py-20 relative">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#4C5494]">የሚፈልጉትን ይምረጡ</p>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#161936]">
                  ቻናሎቻችን
                </h2>
              </div>

              <div
                className="inline-flex items-center p-1 bg-[#ECEFF7]/90 backdrop-blur-xs rounded-xl max-w-full overflow-x-auto"
                role="tablist"
                aria-label="ቻናል ይምረጡ"
              >
                {CHURCH_CHANNELS.map((c) => {
                  const active = selectedPlatform === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedPlatform(c.id)}
                      className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#3A4074] text-white shadow-xs'
                          : 'text-[#525875] hover:text-[#161936]'
                      }`}
                    >
                      {c.shortName}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              key={activeChannel.id}
              className="panel-animate mt-6 bg-white/95 backdrop-blur-xs border border-[#E5E8F2] rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              <div className="md:col-span-7 space-y-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${activeChannel.accentBg} ${activeChannel.accentText}`}
                  >
                    <ChannelIcon platform={activeChannel.id} className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#161936]">
                      {activeChannel.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#646A87]">{activeChannel.subtitle}</p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#525875] leading-relaxed">
                  {activeChannel.description}
                </p>

                <div className="pt-2">
                  <a
                    href={activeChannel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => handleOpenChannel(e, activeChannel.id, activeChannel.url)}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 bg-[#3A4074] hover:bg-[#2C3263] active:scale-[0.98] text-white text-sm sm:text-base font-semibold rounded-xl transition-all duration-150 whitespace-nowrap"
                  >
                    <span>{activeChannel.actionLabel}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="bg-splash-pattern rounded-2xl bg-[#1F244D] text-white p-6 flex flex-col justify-between min-h-[190px] relative overflow-hidden">
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 w-40 h-40 rounded-full"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(169,176,240,0.22) 0%, transparent 70%)',
                    }}
                  />
                  <div className="flex items-center justify-between gap-3 relative z-10">
                    <img
                      src={CHURCH_INFO.logoSrc}
                      alt=""
                      aria-hidden="true"
                      className="w-11 h-11 rounded-full bg-white object-contain p-0.5"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-xs font-medium text-[#C8CEEC]">
                      {activeChannel.shortName}
                    </span>
                  </div>
                  <div className="mt-6 relative z-10">
                    <p className="font-display text-base font-bold text-white">
                      {CHURCH_INFO.name}
                    </p>
                    <p className="mt-1.5 text-xs text-[#C8CEEC]">{activeChannel.subtitle}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="scroll-mt-20 pb-14 sm:pb-20 relative">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="bg-white/95 backdrop-blur-xs border border-[#E5E8F2] rounded-2xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative overflow-hidden">
              {/* Subtle geometric corner ring */}
              <svg
                className="pointer-events-none absolute -right-16 -bottom-16 w-64 h-64 opacity-[0.05]"
                viewBox="0 0 200 200"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="100" cy="100" r="80" stroke="#3A4074" strokeWidth="1.5" />
                <circle cx="100" cy="100" r="55" stroke="#3A4074" strokeWidth="1" strokeDasharray="4 6" />
              </svg>

              <div className="md:col-span-4 flex justify-center relative z-10">
                <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full border border-[#E5E8F2] bg-[#FAFBFD] p-3 flex items-center justify-center">
                  <img
                    src={CHURCH_INFO.logoSrc}
                    alt={CHURCH_INFO.name}
                    className="w-full h-full object-contain rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="md:col-span-8 space-y-3 text-center md:text-left relative z-10">
                <p className="text-xs font-semibold text-[#4C5494]">ስለ እኛ</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#161936]">
                  {CHURCH_INFO.name}
                </h2>
                <p className="text-sm sm:text-base text-[#525875] leading-relaxed">
                  {CHURCH_INFO.verse} <span aria-hidden="true">·</span> {CHURCH_INFO.verseRef}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E5E8F2] bg-white/90 backdrop-blur-xs pb-20 md:pb-8 pt-7">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#646A87]">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 text-center sm:text-left">
            <span className="font-semibold text-[#161936]">{CHURCH_INFO.name}</span>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <span>{CHURCH_INFO.address}</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="hover:text-[#161936] transition-colors"
            >
              መነሻ
            </a>
            <a
              href="#channels"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('channels');
              }}
              className="hover:text-[#161936] transition-colors"
            >
              ቻናሎች
            </a>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('about');
              }}
              className="hover:text-[#161936] transition-colors"
            >
              ስለ እኛ
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav
        className="fixed bottom-0 inset-x-0 z-30 md:hidden bg-white/95 backdrop-blur-md border-t border-[#E5E8F2] pb-safe"
        aria-label="የታች ማውጫ"
      >
        <div className="grid grid-cols-3 h-14">
          {[
            { id: 'home' as const, label: 'መነሻ', icon: Home },
            { id: 'channels' as const, label: 'ቻናሎች', icon: Layers },
            { id: 'about' as const, label: 'ስለ እኛ', icon: Info },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeNav === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => scrollToSection(tab.id)}
                className={`flex flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-colors cursor-pointer ${
                  isActive ? 'text-[#3A4074]' : 'text-[#646A87]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
