import { useI18n } from './i18n';

const BASE = 'https://github.com/salimman2027/nq-cleaning/releases/download/app-latest';
export const CUSTOMER_APK = `${BASE}/faz3tak.apk`;
export const FIELD_APK = `${BASE}/faz3tak-supervisor.apk`;

const inNativeApp = () => typeof (window as unknown as { Capacitor?: unknown }).Capacitor !== 'undefined';

/** Permanent download cards for the Android apps: the customer app and the field supervisor app. Hidden inside the installed apps. */
export function AppDownload({ kinds = ['customer', 'field'], compact = false }: { kinds?: ('customer' | 'field')[]; compact?: boolean }) {
  const { t } = useI18n();
  if (inNativeApp()) return null;
  const cards = {
    customer: { href: CUSTOMER_APK, icon: '📱', title: t('appDlCustomer'), hint: t('appDlCustomerHint') },
    field: { href: FIELD_APK, icon: '🧭', title: t('appDlField'), hint: t('appDlFieldHint') },
  } as const;
  return (
    <section aria-label={t('appDlTitle')} className={compact ? 'space-y-2' : 'space-y-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800'}>
      {!compact && <h2 className="font-semibold">{t('appDlTitle')}</h2>}
      <div className={compact ? 'space-y-2' : 'grid gap-3 sm:grid-cols-2'}>
        {kinds.map((k) => (
          <div key={k} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 dark:border-slate-700">
            <span className="text-2xl" aria-hidden>{cards[k].icon}</span>
            <div className="min-w-0 flex-1"><div className="text-sm font-semibold">{cards[k].title}</div>{!compact && <div className="text-xs text-slate-500">{cards[k].hint}</div>}</div>
            <a href={cards[k].href} download className="shrink-0 rounded-lg bg-cyan-800 px-3 py-2 text-sm font-medium text-white hover:bg-cyan-900">{t('apkDownload')}</a>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500">{t('appDlNote')}</p>
    </section>
  );
}
