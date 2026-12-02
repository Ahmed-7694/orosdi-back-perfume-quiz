import { Settings2, Sparkles } from 'lucide-react';

export type AppScreen = 'landing' | 'quiz' | 'results' | 'admin';

interface TopBarProps {
  currentScreen: AppScreen;
  storeUrl: string;
  onNavigate: (screen: AppScreen) => void;
  onStartQuiz: () => void;
  onScrollToTrending: () => void;
}

export function TopBar({
  currentScreen,
  storeUrl,
  onNavigate,
  onStartQuiz,
  onScrollToTrending,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 h-14 w-full border-b border-[#E6DFD3] bg-[#FAF8F5]/95 backdrop-blur-md">
      <div className="flex h-full w-full items-center justify-between gap-2 sm:gap-4 px-3 sm:px-6 lg:px-10 xl:px-14 lg:gap-8">
        {/* Zone 1: Single-line brand wordmark with safe truncation on tiny screens */}
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          className="font-display text-sm sm:text-lg font-bold tracking-tight text-[#181512] truncate min-w-0 max-w-[175px] sm:max-w-none shrink cursor-pointer text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7234]"
        >
          أورزدي باك | Orosdi Back
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[#665E55]"
        >
          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#181512] cursor-pointer ${
              currentScreen === 'landing'
                ? 'text-[#181512] underline underline-offset-8 decoration-[#9E7234]'
                : ''
            }`}
          >
            الرئيسية
          </button>
          <button
            type="button"
            onClick={onScrollToTrending}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#181512] cursor-pointer"
          >
            العطور الرائجة
          </button>
          <a
            href={storeUrl || 'https://www.orosdi-iq.com'}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#181512]"
          >
            المتجر الرسمي
          </a>
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors hover:text-[#181512] cursor-pointer ${
              currentScreen === 'admin'
                ? 'text-[#181512] underline underline-offset-8 decoration-[#9E7234]'
                : ''
            }`}
          >
            <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>لوحة التحكم</span>
          </button>
        </nav>

        {/* Zone 3: Primary action + mobile quick admin access */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              onNavigate(currentScreen === 'admin' ? 'landing' : 'admin')
            }
            aria-label="لوحة التحكم السريعة"
            className="md:hidden inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-lg border border-[#E6DFD3] bg-white text-[#665E55] hover:text-[#181512] transition-colors cursor-pointer"
          >
            <Settings2 className="h-4 w-4" aria-hidden="true" />
          </button>

          {currentScreen === 'quiz' ? (
            <button
              type="button"
              onClick={() => onNavigate('landing')}
              className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[#E6DFD3] bg-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-[#181512] hover:bg-[#F3EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              إلغاء الاختبار
            </button>
          ) : (
            <button
              type="button"
              onClick={onStartQuiz}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-[#181512] px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-[#FAF8F5] hover:bg-[#2F2923] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles
                className="h-3.5 w-3.5 text-[#D8B47A] shrink-0"
                aria-hidden="true"
              />
              <span>ابدأ الاختبار</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
