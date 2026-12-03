import React, { useState, useEffect, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { SeoManager } from './components/SeoManager';
import { HomeView } from './views/HomeView';
import { FaqView } from './views/FaqView';
import { ContactView } from './views/ContactView';
import { LegalView } from './views/LegalView';
import { BlogListView } from './views/BlogListView';
import { BlogPostView } from './views/BlogPostView';
import { AboutView } from './views/AboutView';
import { AdminSettingsView } from './views/AdminSettingsView';
import { getArticleBySlug } from './data/blogArticles';
import { Mp4ToMp3Tool } from './tools/Mp4ToMp3Tool';
import { WebmToMp4Tool } from './tools/WebmToMp4Tool';
import { MergePdfTool } from './tools/MergePdfTool';
import { JpgToPdfTool } from './tools/JpgToPdfTool';
import { PdfToJpgTool } from './tools/PdfToJpgTool';
import { CompressImageTool } from './tools/CompressImageTool';
import { getToolById } from './config/tools';
import { SEO_CONFIGS } from './config/seo';

function getInitialView(): string {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  
  if (path === '/') return 'home';
  if (path === '/tools') {
    window.history.replaceState({}, '', '/');
    return 'home';
  }
  if (path === '/tools/mp4-to-mp3') {
    window.history.replaceState({}, '', '/mp4-to-mp3');
    return 'mp4-to-mp3';
  }
  if (path === '/mp4-to-mp3') return 'mp4-to-mp3';

  if (path === '/tools/convert/webm-to-mp4' || path === '/tools/webm-to-mp4') {
    window.history.replaceState({}, '', '/webm-to-mp4');
    return 'webm-to-mp4';
  }
  if (path === '/webm-to-mp4') return 'webm-to-mp4';

  if (path === '/tools/merge-pdf') {
    window.history.replaceState({}, '', '/merge-pdf');
    return 'merge-pdf';
  }
  if (path === '/merge-pdf') return 'merge-pdf';

  if (path === '/tools/jpg-to-pdf') {
    window.history.replaceState({}, '', '/jpg-to-pdf');
    return 'jpg-to-pdf';
  }
  if (path === '/jpg-to-pdf') return 'jpg-to-pdf';

  if (path === '/tools/pdf-to-jpg') {
    window.history.replaceState({}, '', '/pdf-to-jpg');
    return 'pdf-to-jpg';
  }
  if (path === '/pdf-to-jpg') return 'pdf-to-jpg';

  if (path === '/tools/compress-image') {
    window.history.replaceState({}, '', '/compress-image');
    return 'compress-image';
  }
  if (path === '/compress-image') return 'compress-image';

  if (path === '/screen-record') return 'screen-record';
  if (path === '/blog') return 'blog';
  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '');
    return `blog/${slug}`;
  }
  if (path === '/faq') return 'faq';
  if (path === '/about') return 'about';
  if (path === '/contact') return 'contact';
  if (path === '/privacy') return 'privacy';
  if (path === '/terms') return 'terms';
  if (path === '/admin') return 'admin';
  if (path === '/settings') return 'settings';

  return 'home';
}

export function App() {
  const [currentView, setCurrentView] = useState<string>(getInitialView);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const trustpilotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trustpilotRef.current;
    if (!el) return;

    const initTrustpilot = () => {
      if (el.querySelector('iframe')) return true;
      const tp = (window as unknown as {
        Trustpilot?: { loadFromElement: (element: HTMLElement, force?: boolean) => void };
      }).Trustpilot;
      if (tp && typeof tp.loadFromElement === 'function') {
        tp.loadFromElement(el);
        return true;
      }
      return false;
    };

    if (initTrustpilot()) return;

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src*="widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"]'
    );
    if (!existingScript) return;

    const onLoad = () => initTrustpilot();
    existingScript.addEventListener('load', onLoad);
    const intervalId = window.setInterval(() => {
      if (initTrustpilot()) {
        window.clearInterval(intervalId);
      }
    }, 300);
    const timeoutId = window.setTimeout(() => window.clearInterval(intervalId), 8000);

    return () => {
      existingScript.removeEventListener('load', onLoad);
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  }, []);

  // Sync browser popstate (back/forward navigation)
  useEffect(() => {
    const handlePopState = () => {
      setCurrentView(getInitialView());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Ensure canonical URL is reflected in the address bar if loaded via alias
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const config = SEO_CONFIGS[currentView];
    if (config && config.canonicalPath) {
      const currentPath = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
      const canonicalPath = config.canonicalPath.toLowerCase().replace(/\/+$/, '') || '/';
      if (currentPath !== canonicalPath) {
        window.history.replaceState({}, '', config.canonicalPath + window.location.search);
      }
    }
  }, [currentView]);

  const navigateTo = (view: string) => {
    setCurrentView(view);
    const config = SEO_CONFIGS[view] || SEO_CONFIGS.home;
    const targetUrl = config.canonicalPath;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeTool = getToolById(currentView);

  const renderContent = () => {
    switch (currentView) {
      case 'home':
      case 'all-tools':
        return <HomeView onSelectTool={(toolId) => navigateTo(toolId)} />;
      case 'mp4-to-mp3':
        return <Mp4ToMp3Tool />;
      case 'webm-to-mp4':
        return <WebmToMp4Tool />;
      case 'merge-pdf':
        return <MergePdfTool />;
      case 'jpg-to-pdf':
        return <JpgToPdfTool />;
      case 'pdf-to-jpg':
        return <PdfToJpgTool />;
      case 'compress-image':
        return <CompressImageTool />;
      case 'faq':
        return <FaqView onSelectTool={(toolId) => navigateTo(toolId)} />;
      case 'contact':
        return <ContactView />;
      case 'privacy':
        return <LegalView type="privacy" />;
      case 'terms':
        return <LegalView type="terms" />;
      case 'blog':
        return <BlogListView onSelectArticle={(slug) => navigateTo(`blog/${slug}`)} />;
      case 'about':
        return <AboutView onNavigateHome={() => navigateTo('home')} />;
      case 'admin':
      case 'settings':
        return <AdminSettingsView />;
      default:
        if (currentView.startsWith('blog/')) {
          const slug = currentView.replace('blog/', '');
          const article = getArticleBySlug(slug);
          if (article) {
            return (
              <BlogPostView
                article={article}
                onBackToBlog={() => navigateTo('blog')}
                onNavigateHome={() => navigateTo('home')}
              />
            );
          }
          return <BlogListView onSelectArticle={(s) => navigateTo(`blog/${s}`)} />;
        }
        return <HomeView onSelectTool={(toolId) => navigateTo(toolId)} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF8] text-black antialiased selection:bg-[#D4AF37] selection:text-black">
      {/* SEO Engine */}
      <SeoManager currentView={currentView} />

      {/* Full-Width Top Header */}
      <Header
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        currentToolName={
          activeTool
            ? activeTool.name
            : currentView.startsWith('blog')
              ? 'Blog'
              : currentView === 'admin' || currentView === 'settings'
                ? 'Admin Settings'
                : undefined
        }
        onBackToHome={
          activeTool ||
          currentView.startsWith('blog') ||
          currentView === 'admin' ||
          currentView === 'settings'
            ? () => navigateTo('home')
            : undefined
        }
        onNavigateTools={() => navigateTo('all-tools')}
        onNavigateBlog={() => navigateTo('blog')}
      />

      <div className="flex flex-1 min-w-0 bg-[#FFFDF8]">
        {/* Desktop Sidebar & Mobile Drawer */}
        <Sidebar
          currentView={currentView}
          onNavigate={(view) => navigateTo(view)}
          isOpen={mobileMenuOpen}
          onClose={() => setMobileMenuOpen(false)}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#FFFDF8]">
          <main className="flex-1 p-5 sm:p-8 md:p-10 max-w-5xl w-full mx-auto">
            {renderContent()}
          </main>

          {/* SEO-Rich Crawlable Footer */}
          <footer className="mt-auto border-t-2 border-[#D4AF37] py-8 px-6 text-xs text-black bg-[#FFFDF8]">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <span className="font-bold text-black text-sm">Tindry</span>
                <p className="text-[11px] font-medium text-black mt-0.5">
                  Simple file tools that just work &middot; Zero uploads &middot; Complete privacy
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-black">
                  <a
                    href="/"
                    onClick={(e) => { e.preventDefault(); navigateTo('all-tools'); }}
                    className="hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    Tools
                  </a>
                  <a
                    href="/blog"
                    onClick={(e) => { e.preventDefault(); navigateTo('blog'); }}
                    className="hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    Blog
                  </a>
                  <a
                    href="/about"
                    onClick={(e) => { e.preventDefault(); navigateTo('about'); }}
                    className="hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    About
                  </a>
                  <a
                    href="/our-story"
                    className="hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    Our Story
                  </a>
                  <a
                    href="/faq"
                    onClick={(e) => { e.preventDefault(); navigateTo('faq'); }}
                    className="hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    FAQ
                  </a>
                  <a
                    href="/contact"
                    onClick={(e) => { e.preventDefault(); navigateTo('contact'); }}
                    className="hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    Contact
                  </a>
                  <a
                    href="/privacy"
                    onClick={(e) => { e.preventDefault(); navigateTo('privacy'); }}
                    className="hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    Privacy Policy
                  </a>
                  <a
                    href="/terms"
                    onClick={(e) => { e.preventDefault(); navigateTo('terms'); }}
                    className="hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    Terms of Service
                  </a>
                </nav>

                <div className="hidden sm:block h-3.5 w-px bg-[#D4AF37]/40" />

                {/* Official Social & Community Links */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {/* Official X / Twitter Profile Link */}
                  <a
                    href="https://x.com/TindryOfficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Follow Tindry on X"
                    className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-md border border-[#D4AF37] bg-transparent hover:bg-[#FFF9E6] text-black hover:text-[#D4AF37] transition-colors duration-200 text-xs font-semibold"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-3.5 h-3.5 fill-current text-[#D4AF37]"
                      aria-hidden="true"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    <span>Follow @TindryOfficial</span>
                  </a>

                  {/* Official Telegram Community Link */}
                  <a
                    href="https://t.me/TindryCommunity"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Join Tindry Community on Telegram"
                    className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-md border border-[#D4AF37] bg-transparent hover:bg-[#FFF9E6] text-black hover:text-[#D4AF37] transition-colors duration-200 text-xs font-semibold"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="w-3.5 h-3.5 fill-current text-[#D4AF37]"
                      aria-hidden="true"
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .36z" />
                    </svg>
                    <span>Join Tindry Community</span>
                  </a>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '24px 0' }}>
              <a
                href="https://techbasedirectory.com/product/tindry?utm_source=featured_embed"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: '#FFFDF8',
                  color: '#000000',
                  padding: '12px 22px',
                  borderRadius: '12px',
                  textDecoration: 'none',
                  fontWeight: 700,
                  fontFamily: 'inherit',
                  border: '1px solid #D4AF37',
                }}
              >
                ⭐ Featured on TechBaseDirectory — Tindry
              </a>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '0 0 8px 0' }}>
              <a href="https://zearches.com/site/resources-directories/tindry-com-9743c54d2f" rel="nofollow">
                <img src="https://zearches.com/assets/badges/zearches-listed.svg" alt="Listed on Zearches – Free website directory" width={220} height={60} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
              </a>
            </div>
            <div className="max-w-md w-full mx-auto px-4 my-4 flex flex-col items-center gap-3">
              {/* TrustBox widget - Review Collector */}
              <div
                ref={trustpilotRef}
                className="trustpilot-widget w-full"
                data-locale="en-US"
                data-template-id="56278e9abfbbba0bdcd568bc"
                data-businessunit-id="6b11a6d1dfcbffc160faf68d"
                data-style-height="52px"
                data-style-width="100%"
              >
                <a
                  href="https://www.trustpilot.com/review/tindry.com"
                  target="_blank"
                  rel="noopener"
                >
                  Trustpilot
                </a>
              </div>
              {/* End TrustBox widget */}
              <a
                href="https://www.trustpilot.com/review/tindry.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-black bg-white hover:border-[#00B67A] hover:bg-[#00B67A]/[0.06] text-black text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-200"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
                  <path
                    fill="#00B67A"
                    d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z"
                  />
                </svg>
                <span>Rate Tindry on Trustpilot</span>
              </a>
            </div>
            <div style={{ textAlign: 'center', padding: '15px', fontSize: '13px', color: '#000000' }}>
              © 2020 - {new Date().getFullYear()} Tindry. All rights reserved.
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
