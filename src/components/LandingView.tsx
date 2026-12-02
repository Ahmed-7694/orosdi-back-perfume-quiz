import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Gift,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  FRAGRANCE_FAMILIES,
  HERO_IMAGE_URL,
} from '../config/fragranceConfig';
import { PerfumeItem } from '../types/fragrance';
import { formatIqd } from '../utils/scoring';
import { SafeImage } from './SafeImage';

interface LandingViewProps {
  catalog: PerfumeItem[];
  storeUrl: string;
  onStartQuiz: () => void;
  onOpenStoreClick: (perfume?: PerfumeItem) => void;
}

export function LandingView({
  catalog,
  storeUrl,
  onStartQuiz,
  onOpenStoreClick,
}: LandingViewProps) {
  const activeCatalog = catalog.filter((item) => item.active);
  const trendingPerfumes = activeCatalog
    .filter((item) => item.trending)
    .slice(0, 3);
  const featuredList =
    trendingPerfumes.length >= 3
      ? trendingPerfumes
      : activeCatalog.slice(0, 3);

  return (
    <main className="w-full pb-10 sm:pb-14">
      {/* Slim static Trust Bar */}
      <div className="w-full border-b border-[#E6DFD3] bg-[#F3EFE8]">
        <div className="flex w-full flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-1.5 px-3 sm:px-6 lg:px-10 xl:px-14 py-2 text-[11px] sm:text-xs font-medium text-[#4A423A] text-center">
          <span className="inline-flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5 text-[#9E7234] shrink-0" aria-hidden="true" />
            <span>توصيل مجاني لكل محافظات العراق</span>
          </span>
          <span className="hidden sm:inline text-[#C9BFB0]" aria-hidden="true">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#9E7234] shrink-0" aria-hidden="true" />
            <span>الدفع نقداً عند الاستلام</span>
          </span>
          <span className="hidden sm:inline text-[#C9BFB0]" aria-hidden="true">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Gift className="h-3.5 w-3.5 text-[#9E7234] shrink-0" aria-hidden="true" />
            <span>هدية ZARA مجانية عند طلب عطرين</span>
          </span>
        </div>
      </div>

      {/* Luxury Split Hero Section */}
      <section className="w-full px-4 pt-5 pb-8 sm:px-6 sm:pt-8 sm:pb-10 lg:px-10 xl:px-14 lg:py-10">
        <div className="grid items-stretch gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs sm:text-sm font-medium text-[#9E7234]">
              مستشار العطور الشخصي · أورزدي باك بغداد
            </p>
            <h1 className="mt-2.5 sm:mt-3 font-display text-[clamp(1.75rem,4vw,3.15rem)] font-extrabold leading-[1.2] tracking-tight text-[#181512]">
              اكتشف بصمتك العطرية في ٣٠ ثانية
            </h1>
            <p className="mt-3.5 sm:mt-4 max-w-xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#665E55]">
              أجب عن ٥ أسئلة سريعة حول ذوقك وأجوائك المفضلة، وسيرشّح لك مستشار
              أورزدي باك العطري أدق ٣ عطور أصلية تناسب شخصيتك وتثبت في أجواء
              العراق.
            </p>

            {/* Primary CTA Cluster */}
            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex min-h-[50px] sm:min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#181512] px-6 sm:px-7 py-3.5 text-sm sm:text-base font-semibold text-[#FAF8F5] shadow-sm transition-all duration-200 hover:bg-[#2F2923] active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <span>ابدأ اختبار العطور الآن</span>
                <ArrowLeft className="h-4 w-4 text-[#D8B47A] shrink-0" aria-hidden="true" />
              </button>

              <a
                href={storeUrl || 'https://www.orosdi-iq.com'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onOpenStoreClick()}
                className="inline-flex min-h-[50px] sm:min-h-[52px] items-center justify-center gap-2 rounded-xl border border-[#D8CFC1] bg-white px-5 sm:px-6 py-3.5 text-sm font-semibold text-[#181512] transition-colors hover:bg-[#F3EFE8] whitespace-nowrap"
              >
                <span>تصفح المتجر مباشرة</span>
                <ExternalLink className="h-4 w-4 text-[#665E55] shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Clean inline guarantees */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 border-t border-[#E6DFD3] pt-4 sm:pt-5 text-xs sm:text-sm text-[#665E55]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#9E7234] shrink-0" aria-hidden="true" />
                <span>تحليل فوري لـ ٤ عائلات عطرية</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#9E7234] shrink-0" aria-hidden="true" />
                <span>عطور أصلية ١٠٠٪</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#9E7234] shrink-0" aria-hidden="true" />
                <span>طلب مباشر عبر واتساب</span>
              </span>
            </div>
          </div>

          {/* Editorial Media Column */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[430px] w-full overflow-hidden rounded-2xl border border-[#E6DFD3] bg-[#EBE4D8]">
              <SafeImage
                src={HERO_IMAGE_URL}
                alt="مجموعة عطور أورزدي باك الفاخرة على الحجر الطبيعي"
                title="أورزدي باك للعطور الفاخرة"
                eager
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181512]/80 via-[#181512]/35 to-transparent p-4 sm:p-6">
                <p className="text-[11px] sm:text-xs font-medium text-[#E5CFA8]">
                  تشكيلة مختارة بعناية · بغداد
                </p>
                <p className="mt-1 font-display text-sm sm:text-lg font-bold text-white">
                  عبق التراث العراقي بتركيبات عطرية عالمية
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions Section */}
      <section className="w-full border-y border-[#E6DFD3] bg-white">
        <div className="grid w-full divide-y divide-[#E6DFD3] md:grid-cols-3 md:divide-y-0 md:divide-x md:divide-x-reverse">
          <div className="px-4 py-6 sm:px-6 lg:px-10 xl:px-14 lg:py-7">
            <span className="text-xs font-semibold text-[#9E7234] tabular-nums">
              01 · دقة الاختيار
            </span>
            <h2 className="mt-2 font-display text-base sm:text-lg font-bold text-[#181512]">
              استشارة عطرية مخصصة
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#665E55]">
              خوارزمية أوزان دقيقة تحلل تفضيلاتك للوقت والنوتات ومستوى الفوحان
              لترشيح العطر الأنسب لك.
            </p>
          </div>
          <div className="px-4 py-6 sm:px-6 lg:px-10 xl:px-14 lg:py-7">
            <span className="text-xs font-semibold text-[#9E7234] tabular-nums">
              02 · ضمان الأصالة
            </span>
            <h2 className="mt-2 font-display text-base sm:text-lg font-bold text-[#181512]">
              ثبات عالٍ وجودة مضمونة
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#665E55]">
              تركيبات أو دو برفيوم وإكستريت منتقاة بعناية لتمنحك ثباتاً ممتازاً
              في الأجواء الدافئة والباردة.
            </p>
          </div>
          <div className="px-4 py-6 sm:px-6 lg:px-10 xl:px-14 lg:py-7">
            <span className="text-xs font-semibold text-[#9E7234] tabular-nums">
              03 · خدمة العراق الكاملة
            </span>
            <h2 className="mt-2 font-display text-base sm:text-lg font-bold text-[#181512]">
              توصيل مجاني وهدية ZARA
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#665E55]">
              توصيل سريع ومجاني لباب البيت في بغداد وجميع المحافظات، مع هدية
              عطر ZARA عند طلب عبوتين.
            </p>
          </div>
        </div>
      </section>

      {/* Trending Scents Preview */}
      <section
        id="trending-scents"
        className="w-full px-4 pt-8 sm:px-6 sm:pt-10 lg:px-10 xl:px-14 lg:pt-12"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 border-b border-[#E6DFD3] pb-4 sm:pb-5">
          <div>
            <p className="text-xs font-semibold text-[#9E7234]">
              الأكثر طلباً هذا الأسبوع
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#181512]">
              لمحة من العطور الرائجة في أورزدي باك
            </h2>
          </div>
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex min-h-[44px] items-center gap-1.5 self-start sm:self-auto text-sm font-semibold text-[#181512] underline underline-offset-8 decoration-[#9E7234] hover:text-[#9E7234] transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>اكتشف أيّها يناسبك</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {featuredList.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#E6DFD3] bg-white p-8 text-center">
            <p className="text-sm text-[#665E55]">
              لا توجد عطور نشطة في الكتالوج حالياً. يمكنك تفعيل العطور من لوحة
              التحكم السريعة.
            </p>
          </div>
        ) : (
          <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {featuredList.map((perfume) => {
              const family = FRAGRANCE_FAMILIES[perfume.primaryFamily];
              return (
                <article
                  key={perfume.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-[4/3] sm:aspect-square w-full overflow-hidden bg-[#F3EFE8]">
                    <SafeImage
                      src={perfume.imageUrl}
                      alt={perfume.name}
                      title={perfume.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#665E55]">
                      <span>{family.name}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{perfume.sizeMl} مل</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold text-[#181512]">
                      {perfume.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#665E55]">
                      {perfume.notesSummary}
                    </p>

                    <div className="mt-auto pt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#F0EAE0]">
                      <div className="flex items-baseline gap-2">
                        <span className="text-base font-bold text-[#181512] tabular-nums">
                          {formatIqd(perfume.priceIqd)}
                        </span>
                        {perfume.originalPriceIqd &&
                          perfume.originalPriceIqd > perfume.priceIqd && (
                            <span className="text-xs text-[#8C8378] line-through tabular-nums">
                              {formatIqd(perfume.originalPriceIqd)}
                            </span>
                          )}
                      </div>
                      <button
                        type="button"
                        onClick={onStartQuiz}
                        className="min-h-[40px] text-xs font-semibold text-[#9E7234] hover:text-[#181512] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        اختبر التطابق ←
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
