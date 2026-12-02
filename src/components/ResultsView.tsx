import {
  ExternalLink,
  Gift,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { PerfumeItem, QuizResult } from '../types/fragrance';
import { buildWhatsAppUrl, formatIqd } from '../utils/scoring';
import { SafeImage } from './SafeImage';

interface ResultsViewProps {
  result: QuizResult;
  whatsappNumber: string;
  storeUrl: string;
  onRetakeQuiz: () => void;
  onWhatsAppClick: (perfume: PerfumeItem, source: 'card' | 'bottom_cta') => void;
  onStoreClick: (perfume?: PerfumeItem) => void;
}

export function ResultsView({
  result,
  whatsappNumber,
  storeUrl,
  onRetakeQuiz,
  onWhatsAppClick,
  onStoreClick,
}: ResultsViewProps) {
  const { topFamily, topMatchPercentage, breakdown, recommendations } = result;
  const topRecommendation = recommendations[0]?.perfume;

  const primaryWhatsappMessage = topRecommendation
    ? `مرحباً أورزدي باك، أكملت اختبار العطور وكانت نتيجتي (${topFamily.name}) بنسبة تطابق ${topMatchPercentage}%. أرغب بطلب العطر الأول الموصى به لي: ${topRecommendation.name} (${formatIqd(topRecommendation.priceIqd)}).`
    : `مرحباً أورزدي باك، أكملت اختبار العطور وكانت نتيجتي (${topFamily.name}) بنسبة تطابق ${topMatchPercentage}%. أرغب بمساعدتكم لاختيار العطر المناسب.`;

  const primaryWhatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    primaryWhatsappMessage
  );

  const rankLabels = [
    'الترشيح الأول لك',
    'الترشيح الثاني',
    'الترشيح الثالث',
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      {/* Fragrance Family Profile Summary */}
      <section className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-white p-4 sm:p-8 lg:p-10">
        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs sm:text-sm font-semibold text-[#9E7234]">
              نتيجة تحليلك العطري · {topFamily.englishName}
            </p>
            <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="font-display text-[clamp(1.5rem,3.5vw,2.35rem)] font-extrabold text-[#181512]">
                {topFamily.name}
              </h1>
              <span className="font-display text-[clamp(1.35rem,3vw,2rem)] font-extrabold text-[#9E7234] tabular-nums">
                {topMatchPercentage}% تطابق
              </span>
            </div>
            <p className="mt-2 text-sm font-medium text-[#4A423A]">
              {topFamily.tagline}
            </p>
            <p className="mt-3 sm:mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#665E55]">
              {topFamily.description}
            </p>

            {/* Unboxed Metadata Notes */}
            <div className="mt-5 sm:mt-6 space-y-2 border-t border-[#F0EAE0] pt-4 sm:pt-5 text-xs sm:text-sm">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#181512]">
                <span className="font-semibold text-[#665E55]">أبرز النوتات:</span>
                <span>{topFamily.signatureNotes.join(' · ')}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#665E55]">
                <span>{topFamily.sillageLevel}</span>
                <span aria-hidden="true">·</span>
                <span>{topFamily.bestTime}</span>
              </div>
            </div>
          </div>

          {/* 4-Family Match Breakdown */}
          <div className="rounded-xl bg-[#FAF8F5] p-4 sm:p-5 border border-[#EFE9DF] lg:col-span-5">
            <h2 className="font-display text-sm font-bold text-[#181512]">
              توزيع بصمتك عبر العائلات الأربع
            </h2>
            <div className="mt-4 space-y-3.5">
              {breakdown.map((entry, idx) => (
                <div key={entry.family.id}>
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                    <span
                      className={
                        idx === 0
                          ? 'font-semibold text-[#181512]'
                          : 'text-[#665E55]'
                      }
                    >
                      {entry.family.name}
                    </span>
                    <span className="font-semibold text-[#181512] tabular-nums shrink-0">
                      {entry.percentage}%
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E6DFD3]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${entry.percentage}%`,
                        backgroundColor:
                          idx === 0 ? entry.family.accentHex : '#B5AA99',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Top 3 Perfume Recommendations */}
      <section className="mt-8 sm:mt-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#E6DFD3] pb-4">
          <div>
            <p className="text-xs font-semibold text-[#9E7234]">
              مختارة حسب إجاباتك
            </p>
            <h2 className="mt-1 font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#181512]">
              أفضل ٣ عطور نرشّحها لك الآن
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#665E55]">
            توصيل مجاني لكل العراق · هدية ZARA عند طلب عطرين
          </p>
        </div>

        {recommendations.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#E6DFD3] bg-white p-8 text-center">
            <p className="text-sm text-[#665E55]">
              لا توجد عطور مفعّلة في الكتالوج حالياً لعرضها.
            </p>
          </div>
        ) : (
          <div className="mt-6 sm:mt-7 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
            {recommendations.map(({ perfume, matchPercentage }, index) => {
              const cardWhatsappMsg = `مرحباً أورزدي باك، نتيجتي في اختبار العطور هي (${topFamily.name})، وأرغب بطلب عطر: ${perfume.name} (${formatIqd(perfume.priceIqd)}).`;
              const cardWhatsappUrl = buildWhatsAppUrl(
                whatsappNumber,
                cardWhatsappMsg
              );
              const hasDiscount =
                perfume.originalPriceIqd &&
                perfume.originalPriceIqd > perfume.priceIqd;
              const discountPct = hasDiscount
                ? Math.round(
                    ((perfume.originalPriceIqd! - perfume.priceIqd) /
                      perfume.originalPriceIqd!) *
                      100
                  )
                : 0;

              return (
                <article
                  key={perfume.id}
                  className={`flex flex-col overflow-hidden rounded-2xl border bg-white transition-transform duration-200 hover:-translate-y-0.5 ${
                    index === 0
                      ? 'border-[#9E7234] shadow-sm'
                      : 'border-[#E6DFD3]'
                  }`}
                >
                  {/* Image */}
                  <div className="aspect-[4/3] sm:aspect-square w-full overflow-hidden bg-[#F3EFE8]">
                    <SafeImage
                      src={perfume.imageUrl}
                      alt={perfume.name}
                      title={perfume.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span
                        className={
                          index === 0
                            ? 'font-bold text-[#9E7234]'
                            : 'font-semibold text-[#665E55]'
                        }
                      >
                        {rankLabels[index] || `الترشيح ${index + 1}`}
                      </span>
                      <span className="font-semibold text-[#181512] tabular-nums shrink-0">
                        {matchPercentage}% تطابق
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-lg sm:text-xl font-bold text-[#181512]">
                      {perfume.name}
                    </h3>

                    <p className="mt-1 text-xs text-[#665E55]">
                      {perfume.brand} · {perfume.concentration} ·{' '}
                      <span className="tabular-nums">{perfume.sizeMl} مل</span>
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#4A423A]">
                      {perfume.notesSummary}
                    </p>

                    {/* Price & Offer Line + CTAs pinned to bottom baseline */}
                    <div className="mt-auto pt-4">
                      <div className="border-t border-[#F0EAE0] pt-4">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="flex items-baseline gap-2">
                            <span className="text-lg font-extrabold text-[#181512] tabular-nums">
                              {formatIqd(perfume.priceIqd)}
                            </span>
                            {hasDiscount && (
                              <span className="text-xs text-[#8C8378] line-through tabular-nums">
                                {formatIqd(perfume.originalPriceIqd!)}
                              </span>
                            )}
                          </div>
                          {hasDiscount && (
                            <span className="text-xs font-semibold text-[#9E7234] tabular-nums">
                              وفّر {discountPct}%
                            </span>
                          )}
                        </div>

                        {perfume.offerLabel && (
                          <p className="mt-1.5 text-xs font-medium text-[#7C5723]">
                            {perfume.offerLabel}
                          </p>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-4 flex flex-col gap-2.5 pt-1">
                        {perfume.whatsappEnabled && (
                          <a
                            href={cardWhatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => onWhatsAppClick(perfume, 'card')}
                            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#181512] px-4 py-2.5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[#2F2923] whitespace-nowrap"
                          >
                            <MessageCircle
                              className="h-4 w-4 text-[#D8B47A] shrink-0"
                              aria-hidden="true"
                            />
                            <span>اطلب عبر واتساب</span>
                          </a>
                        )}

                        <a
                          href={perfume.storeUrl || storeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => onStoreClick(perfume)}
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#D8CFC1] bg-white px-4 py-2.5 text-sm font-semibold text-[#181512] transition-colors hover:bg-[#F3EFE8] whitespace-nowrap"
                        >
                          <span>شاهد في المتجر</span>
                          <ExternalLink
                            className="h-3.5 w-3.5 text-[#665E55] shrink-0"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Main Bottom Actions */}
      <section className="mt-8 sm:mt-10 rounded-2xl border border-[#E6DFD3] bg-[#F3EFE8] p-5 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-lg sm:text-2xl font-bold text-[#181512]">
              هل أعجبتك نتيجتك؟ اطلب الآن بكل سهولة
            </h2>
            <p className="mt-1.5 text-sm text-[#665E55]">
              فريق أورزدي باك جاهز لتأكيد طلبك عبر واتساب مع شحن مجاني لجميع
              محافظات العراق.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4A423A]">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5 text-[#9E7234] shrink-0" aria-hidden="true" />
                <span>توصيل مجاني لكل العراق</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#9E7234] shrink-0" aria-hidden="true" />
                <span>الدفع عند الاستلام</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Gift className="h-3.5 w-3.5 text-[#9E7234] shrink-0" aria-hidden="true" />
                <span>هدية ZARA مع طلب عطرين</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={primaryWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (topRecommendation) {
                  onWhatsAppClick(topRecommendation, 'bottom_cta');
                }
              }}
              className="inline-flex min-h-[50px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl bg-[#181512] px-6 py-3 text-sm sm:text-base font-semibold text-[#FAF8F5] transition-colors hover:bg-[#2F2923] whitespace-nowrap"
            >
              <MessageCircle
                className="h-4 w-4 text-[#D8B47A] shrink-0"
                aria-hidden="true"
              />
              <span>اطلب عبر واتساب الآن</span>
            </a>

            <a
              href={storeUrl || 'https://www.orosdi-iq.com'}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onStoreClick()}
              className="inline-flex min-h-[50px] flex-1 sm:flex-initial items-center justify-center gap-2 rounded-xl border border-[#D8CFC1] bg-white px-5 py-3 text-sm font-semibold text-[#181512] transition-colors hover:bg-[#FAF8F5] whitespace-nowrap"
            >
              <span>تصفح المتجر</span>
              <ExternalLink className="h-4 w-4 text-[#665E55] shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onRetakeQuiz}
              className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl px-4 py-3 text-sm font-semibold text-[#665E55] hover:text-[#181512] transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>إعادة الاختبار</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
