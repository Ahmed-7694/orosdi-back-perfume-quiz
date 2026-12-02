import { useEffect, useMemo, useState } from 'react';
import { AdminPanelView } from './components/AdminPanelView';
import { LandingView } from './components/LandingView';
import { QuizView } from './components/QuizView';
import { ResultsView } from './components/ResultsView';
import { AppScreen, TopBar } from './components/TopBar';
import { QUIZ_QUESTIONS } from './config/fragranceConfig';
import { AppConfigState, PerfumeItem } from './types/fragrance';
import { initMetaPixel, trackPixelEvent } from './utils/metaPixel';
import { calculateQuizResult } from './utils/scoring';
import { loadAppConfig, resetAppConfig, saveAppConfig } from './utils/storage';

export default function App() {
  const [config, setConfig] = useState<AppConfigState>(() => loadAppConfig());
  const [screen, setScreen] = useState<AppScreen>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('admin') === '1') return 'admin';
    }
    return 'landing';
  });
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  useEffect(() => {
    if (config.metaPixelId) {
      initMetaPixel(config.metaPixelId);
    }
  }, [config.metaPixelId]);

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigate = (nextScreen: AppScreen) => {
    setScreen(nextScreen);
    scrollToTop();
  };

  const handleStartQuiz = () => {
    setAnswers({});
    setCurrentStep(0);
    setScreen('quiz');
    scrollToTop();
    trackPixelEvent('QuizStarted', {
      source: screen,
    });
  };

  const handleSelectOption = (questionId: string, optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const quizResult = useMemo(
    () => calculateQuizResult(answers, config.catalog),
    [answers, config.catalog]
  );

  const handlePrevStep = () => {
    if (currentStep === 0) {
      handleNavigate('landing');
      return;
    }
    setCurrentStep((prev) => Math.max(0, prev - 1));
    scrollToTop();
  };

  const handleNextStep = () => {
    const isLast = currentStep >= QUIZ_QUESTIONS.length - 1;
    if (!isLast) {
      setCurrentStep((prev) => prev + 1);
      scrollToTop();
      return;
    }

    const computed = calculateQuizResult(answers, config.catalog);
    setScreen('results');
    scrollToTop();

    trackPixelEvent('QuizCompleted', {
      matched_family: computed.topFamily.id,
      match_percentage: computed.topMatchPercentage,
      top_perfume: computed.recommendations[0]?.perfume.name || '',
    });
    trackPixelEvent('Lead', {
      content_name: computed.topFamily.name,
      content_category: 'Perfume Quiz',
    });
  };

  const handleWhatsAppClick = (
    perfume: PerfumeItem,
    source: 'card' | 'bottom_cta'
  ) => {
    trackPixelEvent('WhatsAppOrderClick', {
      perfume_name: perfume.name,
      price_iqd: perfume.priceIqd,
      family: perfume.primaryFamily,
      source,
    });
    trackPixelEvent('Contact', {
      content_name: perfume.name,
      value: perfume.priceIqd,
      currency: 'IQD',
    });
  };

  const handleStoreClick = (perfume?: PerfumeItem) => {
    trackPixelEvent('StoreViewClick', {
      perfume_name: perfume?.name || 'store_home',
      store_url: perfume?.storeUrl || config.storeUrl,
    });
    trackPixelEvent('ViewContent', {
      content_name: perfume?.name || 'Orosdi Back Store',
      content_type: perfume ? 'product' : 'website',
      value: perfume?.priceIqd || 0,
      currency: 'IQD',
    });
  };

  const handleScrollToTrending = () => {
    if (screen !== 'landing') {
      setScreen('landing');
      setTimeout(() => {
        document
          .getElementById('trending-scents')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document
      .getElementById('trending-scents')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSaveConfig = (nextConfig: AppConfigState) => {
    saveAppConfig(nextConfig);
    setConfig(nextConfig);
  };

  const handleResetConfig = (): AppConfigState => {
    const defaults = resetAppConfig();
    setConfig(defaults);
    return defaults;
  };

  return (
    <div className="min-h-dvh w-full flex flex-col bg-[#FAF8F5] text-[#181512]">
      <TopBar
        currentScreen={screen}
        storeUrl={config.storeUrl}
        onNavigate={handleNavigate}
        onStartQuiz={handleStartQuiz}
        onScrollToTrending={handleScrollToTrending}
      />

      <div className="flex-1 flex flex-col w-full">
        {screen === 'landing' && (
          <LandingView
            catalog={config.catalog}
            storeUrl={config.storeUrl}
            onStartQuiz={handleStartQuiz}
            onOpenStoreClick={handleStoreClick}
          />
        )}

        {screen === 'quiz' && (
          <QuizView
            currentStep={currentStep}
            answers={answers}
            onSelectOption={handleSelectOption}
            onPrev={handlePrevStep}
            onNext={handleNextStep}
          />
        )}

        {screen === 'results' && (
          <ResultsView
            result={quizResult}
            whatsappNumber={config.whatsappNumber}
            storeUrl={config.storeUrl}
            onRetakeQuiz={handleStartQuiz}
            onWhatsAppClick={handleWhatsAppClick}
            onStoreClick={handleStoreClick}
          />
        )}

        {screen === 'admin' && (
          <AdminPanelView
            config={config}
            onSaveConfig={handleSaveConfig}
            onResetConfig={handleResetConfig}
            onBackToHome={() => handleNavigate('landing')}
          />
        )}
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="w-full border-t border-[#E6DFD3] bg-white">
        <div className="flex w-full flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 px-4 py-4 sm:px-6 lg:px-10 xl:px-14 text-xs text-[#665E55] text-center sm:text-right">
          <p>© {new Date().getFullYear()} أورزدي باك | Orosdi Back — جميع الحقوق محفوظة</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1">
            <button
              type="button"
              onClick={handleStartQuiz}
              className="min-h-[38px] inline-flex items-center hover:text-[#181512] transition-colors cursor-pointer"
            >
              اختبار العطور
            </button>
            <a
              href={config.storeUrl || 'https://www.orosdi-iq.com'}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleStoreClick()}
              className="min-h-[38px] inline-flex items-center hover:text-[#181512] transition-colors"
            >
              المتجر الإلكتروني
            </a>
            <button
              type="button"
              onClick={() => handleNavigate('admin')}
              className="min-h-[38px] inline-flex items-center hover:text-[#181512] transition-colors cursor-pointer"
            >
              لوحة التحكم السريعة
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
