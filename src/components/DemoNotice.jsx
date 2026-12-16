import { Info } from 'lucide-react';

export default function DemoNotice({ compact = false, text }) {
  const defaultText =
    'Bu platform üniversite dersi için hazırlanmış bir frontend demosu olup fiyatlar, puanlar, müsaitlik ve görseller temsili niteliktedir; gerçek bir ödeme veya otel rezervasyonu yapılmaz.';

  return (
    <div
      className={`demo-notice ${compact ? 'demo-notice--compact' : ''}`}
      role="note"
      aria-label="Demo bilgilendirmesi"
    >
      <Info size={compact ? 16 : 18} aria-hidden="true" />
      <span>{text || defaultText}</span>
    </div>
  );
}
