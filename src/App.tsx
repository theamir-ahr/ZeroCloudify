import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { PrivacyBanner } from './components/PrivacyBanner';
import { InstantSearch } from './components/InstantSearch';
import { DropZone } from './components/DropZone';
import { QueueManager } from './components/QueueManager';
import { ConversionSettingsModal } from './components/ConversionSettingsModal';
import { FilePreviewModal } from './components/FilePreviewModal';
import { ProgrammaticSeoShell } from './components/ProgrammaticSeoShell';
import { SponsorPlaceholder } from './components/SponsorPlaceholder';
import { OfflineModal } from './components/OfflineModal';
import { AioDirectoryModal } from './components/AioDirectoryModal';
import { AboutModal } from './components/AboutModal';
import { ContactModal } from './components/ContactModal';
import { PrivacyModal } from './components/PrivacyModal';
import { TermsModal } from './components/TermsModal';
import { MobileMenuDrawer } from './components/MobileMenuDrawer';
import { Footer } from './components/Footer';

import { globalQueue } from './services/conversionQueue';
import { ConversionTask, ConversionOptionSettings } from './types';
import { getOrSynthesizePair, SUPPORTED_FORMATS } from './data/convertersRegistry';

export default function App() {
  // Routing state
  const [currentFrom, setCurrentFrom] = useState<string>('png');
  const [currentTo, setCurrentTo] = useState<string>('webp');

  // Queue state
  const [tasks, setTasks] = useState<ConversionTask[]>([]);
  const [activeCount, setActiveCount] = useState<number>(0);

  // Modals state
  const [previewTask, setPreviewTask] = useState<ConversionTask | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isOfflineModalOpen, setIsOfflineModalOpen] = useState<boolean>(false);
  const [isAioModalOpen, setIsAioModalOpen] = useState<boolean>(false);

  // Mandatory Policy & Compliance Modals (Google AdSense / Adsterra Readiness)
  const [isAboutOpen, setIsAboutOpen] = useState<boolean>(false);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState<boolean>(false);
  const [isTermsOpen, setIsTermsOpen] = useState<boolean>(false);

  // Mobile menu drawer state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Global settings state
  const [options, setOptions] = useState<ConversionOptionSettings>({
    imageQuality: 0.9,
    imageScale: 1.0,
    maintainAspectRatio: true,
    audioBitrate: 192,
    audioSampleRate: 44100,
    extractAudioOnly: false,
    serverlessFallback: false,
    pdfOrientation: 'portrait',
    pdfPageSize: 'a4',
  });

  // Parse path or URL on initial load for programmatic SEO routes: /convert/[from]-to-[to] or policy routes
  useEffect(() => {
    const parseUrlRoute = () => {
      const path = window.location.pathname.toLowerCase();
      const params = new URLSearchParams(window.location.search);
      const hash = window.location.hash.toLowerCase();

      // Reset policy modals first so browser Back/Forward closes them cleanly
      setIsAboutOpen(false);
      setIsContactOpen(false);
      setIsPrivacyOpen(false);
      setIsTermsOpen(false);

      // Check for standalone policy routes
      if (path === '/about' || hash === '#about' || params.get('page') === 'about') {
        setIsAboutOpen(true);
        return;
      }
      if (path === '/contact' || hash === '#contact' || params.get('page') === 'contact') {
        setIsContactOpen(true);
        return;
      }
      if (path === '/privacy' || path === '/privacy-policy' || hash === '#privacy' || params.get('page') === 'privacy') {
        setIsPrivacyOpen(true);
        return;
      }
      if (path === '/terms' || path === '/terms-and-conditions' || hash === '#terms' || params.get('page') === 'terms') {
        setIsTermsOpen(true);
        return;
      }

      const match = path.match(/\/convert\/([a-z0-9]+)-to-([a-z0-9]+)/i);
      if (match && match[1] && match[2]) {
        setCurrentFrom(match[1].toLowerCase());
        setCurrentTo(match[2].toLowerCase());
        return;
      }

      // Check search query parameters ?from=pdf&to=docx
      const fromParam = params.get('from');
      const toParam = params.get('to');
      if (fromParam && toParam) {
        setCurrentFrom(fromParam.toLowerCase());
        setCurrentTo(toParam.toLowerCase());
      }
    };

    parseUrlRoute();

    const onPopState = () => parseUrlRoute();
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Subscribe to queue changes
  useEffect(() => {
    const unsubscribe = globalQueue.subscribe((updatedTasks) => {
      setTasks(updatedTasks);
      setActiveCount(globalQueue.getActiveCount());
    });
    return unsubscribe;
  }, []);

  // Reactive instant routing handler
  const handleSelectPair = useCallback((from: string, to: string) => {
    setCurrentFrom(from.toLowerCase());
    setCurrentTo(to.toLowerCase());

    const newPath = `/convert/${from.toLowerCase()}-to-${to.toLowerCase()}`;
    if (window.location.pathname !== newPath) {
      window.history.pushState(null, '', newPath);
    }
    // Smooth scroll back to dropzone if scrolled down
    window.scrollTo({ top: 140, behavior: 'smooth' });
  }, []);

  // Handle files dropped
  const handleFilesDropped = (files: File[]) => {
    if (files.length === 0) return;

    // Detect format of first file to auto-align 'from' if needed
    const firstExt = files[0].name.split('.').pop()?.toLowerCase();
    let targetToUse = currentTo;
    if (firstExt && SUPPORTED_FORMATS[firstExt] && firstExt !== currentFrom) {
      const fromMeta = SUPPORTED_FORMATS[firstExt];
      const newTo = fromMeta.supportedTargets.includes(currentTo)
        ? currentTo
        : fromMeta.supportedTargets[0] || 'pdf';
      setCurrentFrom(firstExt);
      setCurrentTo(newTo);
      targetToUse = newTo;
    }

    globalQueue.addFiles(files, targetToUse, options);
  };

  // Reset to Home
  const handleResetToHome = () => {
    setCurrentFrom('png');
    setCurrentTo('webp');
    if (window.location.pathname !== '/' || window.location.search || window.location.hash) {
      window.history.pushState(null, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPage = (pageName: 'about' | 'contact' | 'privacy' | 'terms') => {
    if (pageName === 'about') setIsAboutOpen(true);
    if (pageName === 'contact') setIsContactOpen(true);
    if (pageName === 'privacy') setIsPrivacyOpen(true);
    if (pageName === 'terms') setIsTermsOpen(true);

    window.history.pushState(null, '', `/${pageName}`);
  };

  const handleClosePageModal = (pageName: 'about' | 'contact' | 'privacy' | 'terms') => {
    if (pageName === 'about') setIsAboutOpen(false);
    if (pageName === 'contact') setIsContactOpen(false);
    if (pageName === 'privacy') setIsPrivacyOpen(false);
    if (pageName === 'terms') setIsTermsOpen(false);

    // Restore converter path
    const fallbackPath = `/convert/${currentFrom}-to-${currentTo}`;
    window.history.pushState(null, '', fallbackPath);
  };

  const currentPair = getOrSynthesizePair(currentFrom, currentTo);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900 selection:bg-emerald-600 selection:text-white">
      {/* Top Sticky Navigation */}
      <Navbar
        onOpenOfflineTest={() => setIsOfflineModalOpen(true)}
        onOpenAioDirectory={() => setIsAioModalOpen(true)}
        onResetToHome={handleResetToHome}
        onOpenAbout={() => handleOpenPage('about')}
        onOpenContact={() => handleOpenPage('contact')}
        onOpenPrivacy={() => handleOpenPage('privacy')}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        activeCount={activeCount}
      />

      {/* Main Content Body */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-3 sm:px-6 lg:px-8 pt-3 sm:pt-10 pb-12 sm:pb-16 space-y-4 sm:space-y-10">
        {/* Value Proposition & Trust Display */}
        <PrivacyBanner onOpenOfflineTest={() => setIsOfflineModalOpen(true)} />

        {/* Centralized Google-Style Instant Interface (Zero Layout Shift) */}
        <InstantSearch
          onSelectPair={handleSelectPair}
          currentFrom={currentFrom}
          currentTo={currentTo}
        />

        {/* Universal Dropzone / Mobile Tap Station */}
        <DropZone
          onFilesDropped={handleFilesDropped}
          selectedFrom={currentFrom}
          selectedTo={currentTo}
          onFromChange={(from) => {
            const meta = SUPPORTED_FORMATS[from];
            const newTo = meta?.supportedTargets.includes(currentTo)
              ? currentTo
              : meta?.supportedTargets[0] || 'pdf';
            handleSelectPair(from, newTo);
          }}
          onToChange={(to) => handleSelectPair(currentFrom, to)}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />

        {/* Queue Manager & Batch Downloader */}
        <QueueManager
          tasks={tasks}
          onPreviewTask={(task) => setPreviewTask(task)}
        />

        {/* Non-intrusive Sponsor Placement (Zero CLS) */}
        <SponsorPlaceholder />

        {/* Programmatic SEO & AIO Content Shell (/convert/[from]-to-[to]) */}
        <ProgrammaticSeoShell
          pair={currentPair}
          onSelectPair={handleSelectPair}
        />
      </main>

      {/* Functional & Converter Modals */}
      <ConversionSettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        options={options}
        onChangeOptions={(newOpts) => setOptions((prev) => ({ ...prev, ...newOpts }))}
      />

      <FilePreviewModal
        task={previewTask}
        onClose={() => setPreviewTask(null)}
      />

      <OfflineModal
        isOpen={isOfflineModalOpen}
        onClose={() => setIsOfflineModalOpen(false)}
      />

      <AioDirectoryModal
        isOpen={isAioModalOpen}
        onClose={() => setIsAioModalOpen(false)}
        onSelectPair={handleSelectPair}
      />

      {/* Mandatory Compliance Modals (Google AdSense & Adsterra Readiness) */}
      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => handleClosePageModal('about')}
        onOpenContact={() => handleOpenPage('contact')}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => handleClosePageModal('contact')}
      />

      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => handleClosePageModal('privacy')}
        onOpenContact={() => handleOpenPage('contact')}
      />

      <TermsModal
        isOpen={isTermsOpen}
        onClose={() => handleClosePageModal('terms')}
        onOpenContact={() => handleOpenPage('contact')}
      />

      {/* Mobile-Only Action Drawer */}
      <MobileMenuDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenOfflineTest={() => setIsOfflineModalOpen(true)}
        onOpenAioDirectory={() => setIsAioModalOpen(true)}
        onOpenAbout={() => handleOpenPage('about')}
        onOpenContact={() => handleOpenPage('contact')}
        onOpenPrivacy={() => handleOpenPage('privacy')}
        onOpenTerms={() => handleOpenPage('terms')}
      />

      {/* Global Footer (Desktop & Mobile) */}
      <Footer
        onSelectPair={handleSelectPair}
        onOpenOfflineTest={() => setIsOfflineModalOpen(true)}
        onOpenAioDirectory={() => setIsAioModalOpen(true)}
        onOpenAbout={() => handleOpenPage('about')}
        onOpenContact={() => handleOpenPage('contact')}
        onOpenPrivacy={() => handleOpenPage('privacy')}
        onOpenTerms={() => handleOpenPage('terms')}
      />
    </div>
  );
}
