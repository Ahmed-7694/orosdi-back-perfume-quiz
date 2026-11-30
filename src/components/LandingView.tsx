import { ArrowLeft, CheckCircle2, ExternalLink, Gift, ShieldCheck, Truck } from 'lucide-react';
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
    <main className="pb-16">
      {/* Slim static Trust Bar (<= 40px height on desktop, clean wrap on mobile) */}
      <div className="border-b border-[#E6DFD3] bg-[#F3EFE8]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1.5 px-4 py-2 text-xs font-medium text-[#4A423A]">
          <span className="inline-flex items-center gap-1.5">
            <Truck className="h-3.5 w-3.5 text-[#9E7234]" aria-hidden="true" />
            توصيل مجاني لكل محافظات العراق
          </span>
          <span className="hidden sm:inline text-[#C9BFB0]" aria-hidden="true">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#9E7234]" aria-hidden="true" />
            الدفع نقداً عند الاستلام
          </span>
          <span className="hidden sm:inline text-[#C9BFB0]" aria-hidden="true">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Gift className="h-3.5 w-3.5 text-[#9E7234]" aria-hidden="true" />
            هدية ZARA مجانية عند طلب عطرين
          </span>
        </div>
      </div>

      {/* Luxury Split Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 lg:pt-12 lg:pb-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs sm:text-sm font-medium text-[#9E7234]">
              مستشار العطور الشخصي · أورزدي باك بغداد
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.2] tracking-tight text-[#181512]">
              اكتشف بصمتك العطرية في ٣٠ ثانية
            </h1>
            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-[#665E55]">
              أجب عن ٥ أسئلة سريعة حول ذوقك وأجوائك المفضلة، وسيرشّح لك مستشار
              أورزدي باك العطري أدق ٣ عطور أصلية تناسب شخصيتك وتثبت في أجواء
              العراق.
            </p>

            {/* Primary CTA Cluster */}
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#181512] px-7 py-3.5 text-base font-semibold text-[#FAF8F5] shadow-sm transition-all duration-200 hover:bg-[#2F2923] active:scale-[0.98] whitespace-nowrap cursor-pointer"
              >
                <span>ابدأ اختبار العطور الآن</span>
                <ArrowLeft className="h-4 w-4 text-[#D8B47A]" aria-hidden="true" />
              </button>

              <a
                href={storeUrl || 'https://www.orosdi-iq.com'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onOpenStoreClick()}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl border border-[#D8CFC1] bg-white px-6 py-3.5 text-sm font-semibold text-[#181512] transition-colors hover:bg-[#F3EFE8] whitespace-nowrap"
              >
                <span>تصفح المتجر مباشرة</span>
                <ExternalLink className="h-4 w-4 text-[#665E55]" aria-hidden="true" />
              </a>
            </div>

            {/* Clean inline guarantees */}
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E6DFD3] pt-5 text-xs sm:text-sm text-[#665E55]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#9E7234]" aria-hidden="true" />
                تحليل فوري لـ ٤ عائلات عطرية
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#9E7234]" aria-hidden="true" />
                عطور أصلية ١٠٠٪
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#9E7234]" aria-hidden="true" />
                طلب مباشر عبر واتساب
              </span>
            </div>
          </div>

          {/* Editorial Media Column */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[440px] overflow-hidden rounded-2xl border border-[#E6DFD3] bg-[#EBE4D8]">
              <SafeImage
                src={HERO_IMAGE_URL}
                alt="مجموعة عطور أورزدي باك الفاخرة على الحجر الطبيعي"
                title="أورزدي باك للعطور الفاخرة"
                eager
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#181512]/80 via-[#181512]/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-[#E5CFA8]">
                  تشكيلة مختارة بعناية · بغداد
                </p>
                <p className="mt-1 font-display text-base sm:text-lg font-bold text-white">
                  عبق التراث العراقي بتركيبات عطرية عالمية
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions Section */}
      <section className="border-y border-[#E6DFD3] bg-white">
        <div className="mx-auto grid max-w-6xl divide-y divide-[#E6DFD3] sm:grid-cols-3 sm:divide-y-0 sm:divide-x sm:divide-x-reverse">
          <div className="px-6 py-7">
            <span className="text-xs font-semibold text-[#9E7234] tabular-nums">
              01 · دقة الاختيار
            </span>
            <h2 className="mt-2 font-display text-lg font-bold text-[#181512]">
              استشارة عطرية مخصصة
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#665E55]">
              خوارزمية أوزان دقيقة تحلل تفضيلاتك للوقت والنوتات ومستوى الفوحان
              لترشيح العطر الأنسب لك.
            </p>
          </div>
          <div className="px-6 py-7">
            <span className="text-xs font-semibold text-[#9E7234] tabular-nums">
              02 · ضمان الأصالة
            </span>
            <h2 className="mt-2 font-display text-lg font-bold text-[#181512]">
              ثبات عالٍ وجودة مضمونة
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#665E55]">
              تركيبات أو دو برفيوم وإكستريت منتقاة بعناية لتمنحك ثباتاً ممتازاً
              في الأجواء الدافئة والباردة.
            </p>
          </div>
          <div className="px-6 py-7">
            <span className="text-xs font-semibold text-[#9E7234] tabular-nums">
              03 · خدمة العراق الكاملة
            </span>
            <h2 className="mt-2 font-display text-lg font-bold text-[#181512]">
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
        className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:pt-16"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E6DFD3] pb-5">
          <div>
            <p className="text-xs font-semibold text-[#9E7234]">
              الأكثر طلباً هذا الأسبوع
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#181512]">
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
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredList.map((perfume) => {
              const family = FRAGRANCE_FAMILIES[perfume.primaryFamily];
              return (
                <article
                  key={perfume.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="aspect-square w-full overflow-hidden bg-[#F3EFE8]">
                    <SafeImage
                      src={perfume.imageUrl}
                      alt={perfume.name}
                      title={perfume.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center gap-2 text-xs text-[#665E55]">
                      <span>{family.name}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{perfume.sizeMl} مل</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-[#181512]">
                      {perfume.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#665E55]">
                      {perfume.notesSummary}
                    </p>

                    <div className="mt-auto pt-4 flex items-baseline justify-between gap-3 border-t border-[#F0EAE0]">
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
