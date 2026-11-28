import { useLocale } from '../hooks/useLocale';
import { setLocale, t, type Locale } from '../strings';

const OPTIONS: { value: Locale; short: string; full: 'id' | 'en' }[] = [
  { value: 'id', short: 'ID', full: 'id' },
  { value: 'en', short: 'EN', full: 'en' },
];

export function LanguageToggle() {
  const locale = useLocale();

  return (
    <div className="language-toggle" role="group" aria-label={t.language.label}>
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-label={t.language[option.full]}
          aria-pressed={locale === option.value}
          title={t.language[option.full]}
          onClick={() => setLocale(option.value)}
        >
          {option.short}
        </button>
      ))}
    </div>
  );
}
