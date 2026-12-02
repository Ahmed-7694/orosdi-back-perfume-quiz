import {
  ArrowRight,
  CheckCircle2,
  Plus,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import {
  FRAGRANCE_FAMILIES,
  STUDIO_IMAGE_PRESETS,
} from '../config/fragranceConfig';
import {
  AppConfigState,
  FragranceFamilyId,
  PerfumeItem,
} from '../types/fragrance';
import { sanitizePixelId } from '../utils/metaPixel';
import { formatIqd } from '../utils/scoring';
import { getDefaultConfig } from '../utils/storage';
import { SafeImage } from './SafeImage';

interface AdminPanelViewProps {
  config: AppConfigState;
  onSaveConfig: (nextConfig: AppConfigState) => void;
  onResetConfig: () => AppConfigState;
  onBackToHome: () => void;
}

const FAMILY_OPTIONS: { id: FragranceFamilyId; label: string }[] = [
  { id: 'woody', label: FRAGRANCE_FAMILIES.woody.name },
  { id: 'fresh', label: FRAGRANCE_FAMILIES.fresh.name },
  { id: 'floral', label: FRAGRANCE_FAMILIES.floral.name },
  { id: 'oriental', label: FRAGRANCE_FAMILIES.oriental.name },
];

export function AdminPanelView({
  config,
  onSaveConfig,
  onResetConfig,
  onBackToHome,
}: AdminPanelViewProps) {
  const [draft, setDraft] = useState<AppConfigState>(() => ({
    ...config,
    catalog: config.catalog.map((item) => ({ ...item })),
  }));
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPerfume, setNewPerfume] = useState<Omit<PerfumeItem, 'id'>>({
    name: '',
    brand: 'أورزدي باك سيجنتشر',
    primaryFamily: 'woody',
    secondaryFamily: 'oriental',
    notesSummary: '',
    concentration: 'أو دو برفيوم',
    sizeMl: 100,
    priceIqd: 75000,
    originalPriceIqd: undefined,
    offerLabel: '',
    imageUrl: STUDIO_IMAGE_PRESETS[0].url,
    storeUrl: config.storeUrl || 'https://www.orosdi-iq.com/collections/perfumes',
    whatsappEnabled: true,
    active: true,
    trending: false,
  });

  const cleanPixelPreview = sanitizePixelId(draft.metaPixelId);
  const isPixelValid = cleanPixelPreview.length >= 8;

  const updatePerfume = (
    id: string,
    patch: Partial<PerfumeItem>
  ) => {
    setDraft((prev) => ({
      ...prev,
      catalog: prev.catalog.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
    setSavedNotice(null);
  };

  const removePerfume = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      catalog: prev.catalog.filter((item) => item.id !== id),
    }));
    setSavedNotice(null);
  };

  const handleAddPerfume = () => {
    if (!newPerfume.name.trim()) return;
    const item: PerfumeItem = {
      ...newPerfume,
      id: `custom-${Date.now()}`,
      name: newPerfume.name.trim(),
      notesSummary:
        newPerfume.notesSummary.trim() || 'تركيبة عطرية فاخرة من أورزدي باك',
      offerLabel: newPerfume.offerLabel?.trim() || undefined,
      storeUrl:
        newPerfume.storeUrl.trim() ||
        draft.storeUrl ||
        'https://www.orosdi-iq.com',
    };

    const nextDraft: AppConfigState = {
      ...draft,
      catalog: [item, ...draft.catalog],
    };
    setDraft(nextDraft);
    setShowAddForm(false);
    setNewPerfume({
      name: '',
      brand: 'أورزدي باك سيجنتشر',
      primaryFamily: 'woody',
      secondaryFamily: 'oriental',
      notesSummary: '',
      concentration: 'أو دو برفيوم',
      sizeMl: 100,
      priceIqd: 75000,
      originalPriceIqd: undefined,
      offerLabel: '',
      imageUrl: STUDIO_IMAGE_PRESETS[0].url,
      storeUrl: draft.storeUrl || 'https://www.orosdi-iq.com/collections/perfumes',
      whatsappEnabled: true,
      active: true,
      trending: false,
    });
    setSavedNotice('تمت إضافة العطر إلى القائمة — اضغط «حفظ التغييرات» لتثبيته.');
  };

  const handleSave = () => {
    const cleaned: AppConfigState = {
      ...draft,
      metaPixelId: sanitizePixelId(draft.metaPixelId),
      whatsappNumber: draft.whatsappNumber.trim() || '9647747952101',
      storeUrl: draft.storeUrl.trim() || 'https://www.orosdi-iq.com',
    };
    setDraft(cleaned);
    onSaveConfig(cleaned);
    setSavedNotice('تم حفظ التغييرات بنجاح — التحديثات مفعّلة الآن في نتائج الاختبار.');
  };

  const handleResetDefaults = () => {
    const defaults = onResetConfig();
    const freshCopy = getDefaultConfig();
    setDraft({
      ...defaults,
      catalog: freshCopy.catalog,
    });
    setConfirmReset(false);
    setSavedNotice('تمت استعادة الإعدادات والكتالوج الافتراضي بنجاح.');
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      {/* Header Bar */}
      <div className="flex flex-col gap-4 border-b border-[#E6DFD3] pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#665E55] hover:text-[#181512] transition-colors cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            <span>العودة إلى واجهة الاختبار</span>
          </button>
          <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#181512]">
            لوحة التحكم السريعة
          </h1>
          <p className="mt-1 text-sm text-[#665E55]">
            عدّل بيانات العطور، الأسعار بالدينار العراقي، روابط المتجر، ومعرّف Meta Pixel. تُحفظ التغييرات محلياً وتنعكس فوراً في الاختبار.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#D8CFC1] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#665E55] hover:text-[#181512] transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>استعادة الافتراضي</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-[#C2786B] bg-[#FDF4F2] px-3 py-1.5">
              <span className="text-xs font-medium text-[#8C3B2B]">
                تأكيد الاستعادة؟
              </span>
              <button
                type="button"
                onClick={handleResetDefaults}
                className="min-h-[34px] rounded-lg bg-[#8C3B2B] px-3 text-xs font-semibold text-white cursor-pointer"
              >
                نعم
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[34px] rounded-lg border border-[#D8CFC1] bg-white px-3 text-xs font-medium text-[#181512] cursor-pointer"
              >
                إلغاء
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#181512] px-6 py-2.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#2F2923] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Save className="h-4 w-4 text-[#D8B47A]" aria-hidden="true" />
            <span>حفظ التغييرات</span>
          </button>
        </div>
      </div>

      {/* Save Confirmation Banner */}
      {savedNotice && (
        <div
          role="status"
          className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#7E9472] bg-[#F2F7EF] px-4 py-3 text-sm font-medium text-[#2E4A21]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* Store & Meta Pixel Settings */}
      <section className="mt-8 rounded-2xl border border-[#E6DFD3] bg-white p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F0EAE0] pb-4">
          <h2 className="font-display text-lg font-bold text-[#181512]">
            إعدادات المتجر وتتبع Meta Pixel
          </h2>
          <span className="text-xs font-medium text-[#665E55]">
            {isPixelValid
              ? `Meta Pixel مفعّل (${cleanPixelPreview})`
              : 'Meta Pixel غير مفعّل (اتركه فارغاً للتعطيل الآمن)'}
          </span>
        </div>

        <div className="mt-5 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label
              htmlFor="admin-pixel-id"
              className="block text-xs font-semibold text-[#4A423A]"
            >
              معرّف Meta Pixel ID
            </label>
            <input
              id="admin-pixel-id"
              type="text"
              dir="ltr"
              placeholder="مثال: 123456789012345"
              value={draft.metaPixelId}
              onChange={(e) => {
                setDraft((prev) => ({ ...prev, metaPixelId: e.target.value }));
                setSavedNotice(null);
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8CFC1] bg-[#FAF8F5] px-3.5 text-sm text-[#181512] tabular-nums focus:border-[#9E7234] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-whatsapp"
              className="block text-xs font-semibold text-[#4A423A]"
            >
              رقم واتساب الطلبات (بالرمز الدولي)
            </label>
            <input
              id="admin-whatsapp"
              type="text"
              dir="ltr"
              value={draft.whatsappNumber}
              onChange={(e) => {
                setDraft((prev) => ({
                  ...prev,
                  whatsappNumber: e.target.value,
                }));
                setSavedNotice(null);
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8CFC1] bg-[#FAF8F5] px-3.5 text-sm text-[#181512] tabular-nums focus:border-[#9E7234] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-store-url"
              className="block text-xs font-semibold text-[#4A423A]"
            >
              رابط المتجر الرئيسي
            </label>
            <input
              id="admin-store-url"
              type="url"
              dir="ltr"
              value={draft.storeUrl}
              onChange={(e) => {
                setDraft((prev) => ({ ...prev, storeUrl: e.target.value }));
                setSavedNotice(null);
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#D8CFC1] bg-[#FAF8F5] px-3.5 text-sm text-[#181512] focus:border-[#9E7234] focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* Catalog Management */}
      <section className="mt-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#181512]">
              كتالوج العطور ({draft.catalog.length} عطر)
            </h2>
            <p className="text-xs sm:text-sm text-[#665E55]">
              العطور المفعّلة فقط تظهر في توصيات الاختبار وصفحة البداية.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddForm((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#9E7234] bg-[#F7F1E7] px-4 py-2 text-sm font-semibold text-[#7C5723] hover:bg-[#EFE3D0] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{showAddForm ? 'إغلاق نموذج الإضافة' : 'إضافة عطر جديد'}</span>
          </button>
        </div>

        {/* Add New Perfume Form */}
        {showAddForm && (
          <div className="mb-6 rounded-2xl border border-[#9E7234] bg-white p-5 sm:p-6">
            <h3 className="font-display text-base font-bold text-[#181512]">
              إضافة عطر جديد للكتالوج
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-[#4A423A]">
                  اسم العطر *
                </label>
                <input
                  type="text"
                  placeholder="مثال: عود المنصور الملكي"
                  value={newPerfume.name}
                  onChange={(e) =>
                    setNewPerfume((p) => ({ ...p, name: e.target.value }))
                  }
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-[#D8CFC1] px-3 text-sm focus:border-[#9E7234] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A423A]">
                  العائلة العطرية
                </label>
                <select
                  value={newPerfume.primaryFamily}
                  onChange={(e) =>
                    setNewPerfume((p) => ({
                      ...p,
                      primaryFamily: e.target.value as FragranceFamilyId,
                    }))
                  }
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-[#D8CFC1] bg-white px-3 text-sm focus:border-[#9E7234] focus:outline-none"
                >
                  {FAMILY_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A423A]">
                  السعر (د.ع)
                </label>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={newPerfume.priceIqd}
                  onChange={(e) =>
                    setNewPerfume((p) => ({
                      ...p,
                      priceIqd: Number(e.target.value) || 0,
                    }))
                  }
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-[#D8CFC1] px-3 text-sm tabular-nums focus:border-[#9E7234] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#4A423A]">
                  وصف النوتات العطرية
                </label>
                <input
                  type="text"
                  placeholder="مثال: عنبر، خشب الأرز، لمسة فانيليا ناعمة"
                  value={newPerfume.notesSummary}
                  onChange={(e) =>
                    setNewPerfume((p) => ({
                      ...p,
                      notesSummary: e.target.value,
                    }))
                  }
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-[#D8CFC1] px-3 text-sm focus:border-[#9E7234] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A423A]">
                  رابط المنتج في المتجر (Shopify)
                </label>
                <input
                  type="url"
                  dir="ltr"
                  value={newPerfume.storeUrl}
                  onChange={(e) =>
                    setNewPerfume((p) => ({ ...p, storeUrl: e.target.value }))
                  }
                  className="mt-1 min-h-[42px] w-full rounded-lg border border-[#D8CFC1] px-3 text-sm focus:border-[#9E7234] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label className="block text-xs font-semibold text-[#4A423A]">
                  رابط الصورة أو اختر من صور الاستوديو الجاهزة
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    dir="ltr"
                    value={newPerfume.imageUrl}
                    onChange={(e) =>
                      setNewPerfume((p) => ({ ...p, imageUrl: e.target.value }))
                    }
                    className="min-h-[42px] w-full sm:flex-1 sm:min-w-[220px] rounded-lg border border-[#D8CFC1] px-3 text-sm focus:border-[#9E7234] focus:outline-none"
                  />
                  {STUDIO_IMAGE_PRESETS.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() =>
                        setNewPerfume((p) => ({ ...p, imageUrl: preset.url }))
                      }
                      className={`min-h-[38px] rounded-lg border px-2.5 text-xs transition-colors cursor-pointer ${
                        newPerfume.imageUrl === preset.url
                          ? 'border-[#9E7234] bg-[#F7F1E7] font-semibold text-[#181512]'
                          : 'border-[#E6DFD3] bg-[#FAF8F5] text-[#665E55]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="min-h-[42px] rounded-lg border border-[#D8CFC1] px-4 text-xs font-semibold text-[#665E55] cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="button"
                disabled={!newPerfume.name.trim()}
                onClick={handleAddPerfume}
                className="min-h-[42px] rounded-lg bg-[#181512] px-5 text-xs font-semibold text-white disabled:bg-[#E6DFD3] disabled:text-[#8C8378] cursor-pointer"
              >
                إضافة للقائمة
              </button>
            </div>
          </div>
        )}

        {/* Perfume Editor Cards */}
        <div className="space-y-4">
          {draft.catalog.map((perfume) => (
            <div
              key={perfume.id}
              className={`rounded-2xl border p-4 sm:p-5 transition-colors ${
                perfume.active
                  ? 'border-[#E6DFD3] bg-white'
                  : 'border-[#E6DFD3] bg-[#F3EFE8]/70 opacity-85'
              }`}
            >
              <div className="flex flex-col gap-5 lg:flex-row">
                {/* Thumbnail Preview */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-start gap-3.5 sm:gap-4 lg:w-44 shrink-0">
                  <div className="h-28 w-28 sm:h-24 sm:w-24 lg:h-40 lg:w-44 overflow-hidden rounded-xl border border-[#E6DFD3] bg-[#FAF8F5] shrink-0">
                    <SafeImage
                      src={perfume.imageUrl}
                      alt={perfume.name}
                      title={perfume.name}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  {/* Studio Preset Quick Picker */}
                  <div className="flex flex-wrap gap-1.5">
                    {STUDIO_IMAGE_PRESETS.map((preset, idx) => (
                      <button
                        key={preset.url}
                        type="button"
                        title={preset.label}
                        onClick={() =>
                          updatePerfume(perfume.id, { imageUrl: preset.url })
                        }
                        className={`min-h-[30px] rounded-md border px-2 text-[11px] transition-colors cursor-pointer ${
                          perfume.imageUrl === preset.url
                            ? 'border-[#9E7234] bg-[#F7F1E7] font-semibold text-[#181512]'
                            : 'border-[#E6DFD3] bg-[#FAF8F5] text-[#665E55]'
                        }`}
                      >
                        صورة {idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Editable Fields */}
                <div className="flex-1 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#4A423A]">
                      اسم العطر
                    </label>
                    <input
                      type="text"
                      value={perfume.name}
                      onChange={(e) =>
                        updatePerfume(perfume.id, { name: e.target.value })
                      }
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-[#D8CFC1] px-3 text-sm font-medium focus:border-[#9E7234] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A423A]">
                      العائلة العطرية
                    </label>
                    <select
                      value={perfume.primaryFamily}
                      onChange={(e) =>
                        updatePerfume(perfume.id, {
                          primaryFamily: e.target.value as FragranceFamilyId,
                        })
                      }
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-[#D8CFC1] bg-white px-3 text-sm focus:border-[#9E7234] focus:outline-none"
                    >
                      {FAMILY_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A423A]">
                      السعر الحالي ({formatIqd(perfume.priceIqd)})
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={1000}
                      value={perfume.priceIqd}
                      onChange={(e) =>
                        updatePerfume(perfume.id, {
                          priceIqd: Number(e.target.value) || 0,
                        })
                      }
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-[#D8CFC1] px-3 text-sm tabular-nums focus:border-[#9E7234] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A423A]">
                      السعر قبل الخصم (اختياري)
                    </label>
                    <input
                      type="number"
                      min={0}
                      step={1000}
                      placeholder="بدون خصم"
                      value={perfume.originalPriceIqd || ''}
                      onChange={(e) =>
                        updatePerfume(perfume.id, {
                          originalPriceIqd: e.target.value
                            ? Number(e.target.value)
                            : undefined,
                        })
                      }
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-[#D8CFC1] px-3 text-sm tabular-nums focus:border-[#9E7234] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A423A]">
                      نص العرض / الهدية
                    </label>
                    <input
                      type="text"
                      placeholder="مثال: هدية ZARA عند طلب عطرين"
                      value={perfume.offerLabel || ''}
                      onChange={(e) =>
                        updatePerfume(perfume.id, {
                          offerLabel: e.target.value || undefined,
                        })
                      }
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-[#D8CFC1] px-3 text-sm focus:border-[#9E7234] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A423A]">
                      رابط المنتج في Shopify
                    </label>
                    <input
                      type="url"
                      dir="ltr"
                      value={perfume.storeUrl}
                      onChange={(e) =>
                        updatePerfume(perfume.id, { storeUrl: e.target.value })
                      }
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-[#D8CFC1] px-3 text-sm focus:border-[#9E7234] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#4A423A]">
                      وصف النوتات العطرية
                    </label>
                    <input
                      type="text"
                      value={perfume.notesSummary}
                      onChange={(e) =>
                        updatePerfume(perfume.id, {
                          notesSummary: e.target.value,
                        })
                      }
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-[#D8CFC1] px-3 text-sm focus:border-[#9E7234] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#4A423A]">
                      رابط الصورة المخصص
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={perfume.imageUrl}
                      onChange={(e) =>
                        updatePerfume(perfume.id, { imageUrl: e.target.value })
                      }
                      className="mt-1 min-h-[40px] w-full rounded-lg border border-[#D8CFC1] px-3 text-sm focus:border-[#9E7234] focus:outline-none"
                    />
                  </div>

                  {/* Toggles & Delete */}
                  <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0EAE0] pt-3">
                    <div className="flex flex-wrap items-center gap-5">
                      <label className="inline-flex min-h-[40px] items-center gap-2 text-xs sm:text-sm font-medium text-[#181512] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={perfume.active}
                          onChange={(e) =>
                            updatePerfume(perfume.id, {
                              active: e.target.checked,
                            })
                          }
                          className="h-4 w-4 accent-[#9E7234]"
                        />
                        <span>ظاهر في الاختبار ({perfume.active ? 'مفعّل' : 'مخفي'})</span>
                      </label>

                      <label className="inline-flex min-h-[40px] items-center gap-2 text-xs sm:text-sm font-medium text-[#181512] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={perfume.whatsappEnabled}
                          onChange={(e) =>
                            updatePerfume(perfume.id, {
                              whatsappEnabled: e.target.checked,
                            })
                          }
                          className="h-4 w-4 accent-[#9E7234]"
                        />
                        <span>زر الطلب عبر واتساب</span>
                      </label>

                      <label className="inline-flex min-h-[40px] items-center gap-2 text-xs sm:text-sm font-medium text-[#181512] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(perfume.trending)}
                          onChange={(e) =>
                            updatePerfume(perfume.id, {
                              trending: e.target.checked,
                            })
                          }
                          className="h-4 w-4 accent-[#9E7234]"
                        />
                        <span>عرض ضمن العطور الرائجة</span>
                      </label>
                    </div>

                    {draft.catalog.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePerfume(perfume.id)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-[#8C3B2B] hover:bg-[#FDF4F2] transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>حذف</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Sticky-Style Save Bar */}
      <div className="mt-8 flex items-center justify-end gap-3 border-t border-[#E6DFD3] pt-5">
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#181512] px-7 py-3 text-sm font-semibold text-[#FAF8F5] hover:bg-[#2F2923] transition-colors cursor-pointer"
        >
          <Save className="h-4 w-4 text-[#D8B47A]" aria-hidden="true" />
          <span>حفظ كافة التغييرات</span>
        </button>
      </div>
    </main>
  );
}
