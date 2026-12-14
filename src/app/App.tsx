import { useEffect } from 'react';
import { JoinPage } from '@/pages/join';
import { LandingPage } from '@/pages/landing';
import { site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { isJoinPage } from '@/shared/lib/router';

export function App() {
  const { lang, t } = useLang();
  useEffect(() => {
    document.documentElement.lang = lang;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t(site.meta.description));
  }, [lang, t]);
  return isJoinPage() ? <JoinPage /> : <LandingPage />;
}
