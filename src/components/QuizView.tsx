import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../config/fragranceConfig';

interface QuizViewProps {
  currentStep: number;
  answers: Record<string, string>;
  onSelectOption: (questionId: string, optionId: string) => void;
  onPrev: () => void;
  onNext: () => void;
}

export function QuizView({
  currentStep,
  answers,
  onSelectOption,
  onPrev,
  onNext,
}: QuizViewProps) {
  const totalSteps = QUIZ_QUESTIONS.length;
  const question = QUIZ_QUESTIONS[currentStep];
  const selectedOptionId = answers[question.id];
  const isLastStep = currentStep === totalSteps - 1;
  const progressPct = Math.round(((currentStep + 1) / totalSteps) * 100);

  return (
    <main className="mx-auto flex min-h-[calc(100vh-56px)] max-w-3xl flex-col justify-between px-4 py-6 sm:px-6 sm:py-10">
      <div>
        {/* Step Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between gap-4 text-xs sm:text-sm font-medium text-[#665E55]">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[#181512] tabular-nums">
                السؤال {currentStep + 1} من {totalSteps}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#9E7234]">{question.stepLabel}</span>
            </div>
            <span className="tabular-nums font-semibold text-[#181512]">
              {progressPct}%
            </span>
          </div>

          <div
            className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#E6DFD3]"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`تقدم الاختبار ${progressPct}%`}
          >
            <div
              className="h-full rounded-full bg-[#9E7234] transition-transform duration-300 origin-right"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Question Header */}
        <section aria-labelledby="quiz-question-heading">
          <h1
            id="quiz-question-heading"
            className="font-display text-2xl sm:text-3xl font-bold leading-snug text-[#181512]"
          >
            {question.question}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[#665E55]">
            {question.helperText}
          </p>

          {/* Selectable Option Cards */}
          <div className="mt-6 grid gap-3.5 sm:gap-4" role="radiogroup" aria-labelledby="quiz-question-heading">
            {question.options.map((option, idx) => {
              const isSelected = selectedOptionId === option.id;
              const letters = ['أ', 'ب', 'ج', 'د'];
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectOption(question.id, option.id)}
                  className={`group flex min-h-[72px] w-full items-center justify-between gap-4 rounded-2xl border p-4 sm:p-5 text-right transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7234] ${
                    isSelected
                      ? 'border-[#9E7234] bg-[#F7F1E7] shadow-sm'
                      : 'border-[#E6DFD3] bg-white hover:border-[#C9BFB0] hover:bg-[#FCFBF9]'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${
                        isSelected
                          ? 'bg-[#9E7234] text-white'
                          : 'bg-[#F3EFE8] text-[#665E55] group-hover:text-[#181512]'
                      }`}
                    >
                      {letters[idx] || idx + 1}
                    </span>
                    <div>
                      <span className="block font-display text-base sm:text-lg font-bold text-[#181512]">
                        {option.label}
                      </span>
                      <span className="mt-1 block text-xs sm:text-sm text-[#665E55]">
                        {option.description}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? 'border-[#9E7234] bg-[#9E7234] text-white'
                        : 'border-[#D5CCB9] bg-white text-transparent'
                    }`}
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Navigation Footer */}
      <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#E6DFD3] pt-5">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#D8CFC1] bg-white px-5 py-3 text-sm font-semibold text-[#181512] transition-colors hover:bg-[#F3EFE8] whitespace-nowrap cursor-pointer"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          <span>{currentStep === 0 ? 'العودة للرئيسية' : 'السابق'}</span>
        </button>

        <button
          type="button"
          disabled={!selectedOptionId}
          onClick={onNext}
          className={`inline-flex min-h-[48px] flex-1 sm:flex-none sm:min-w-[190px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm sm:text-base font-semibold transition-all whitespace-nowrap ${
            selectedOptionId
              ? 'bg-[#181512] text-[#FAF8F5] hover:bg-[#2F2923] active:scale-[0.98] cursor-pointer'
              : 'bg-[#E6DFD3] text-[#8C8378] cursor-not-allowed'
          }`}
        >
          <span>{isLastStep ? 'اكتشف نتيجتك العطرية' : 'التالي'}</span>
          <ArrowLeft className="h-4 w-4 text-[#D8B47A]" aria-hidden="true" />
        </button>
      </div>
    </main>
  );
}
