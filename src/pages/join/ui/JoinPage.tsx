import { useEffect, useState } from 'react';
import { LangSwitch } from '@/features/lang';
import { site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { detectOs, isFramed } from '@/shared/lib/platform';
import { Helper } from '@/shared/ui/Helper';
import { Screen } from '@/shared/ui/Screen';
import { desktopUrl, intentUrl, pageUrl, parseInvite, type Invite } from '../lib/invite';
import './JoinPage.css';

function CopyLink({ invite }: { invite: Invite }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);
  const copy = () =>
    navigator.clipboard?.writeText(pageUrl(invite, location)).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  return (
    <button type="button" className="mi mi--small join__copy" onClick={copy}>
      <span className="mi__label" aria-live="polite">
        {t(copied ? site.join.copied : site.join.copy)}
      </span>
    </button>
  );
}

export function JoinPage() {
  const { t } = useLang();
  const j = site.join;
  const [invite] = useState(() => parseInvite(location.hash));
  const [os] = useState(detectOs);
  const framed = isFramed();
  return (
    <>
      <main>
        <Screen main className="join" title={t(j.title)} art={j.art}>
          {invite && invite !== 'old' ? (
            <div className="screen__text join__body">
              <p>{t(j.lead)}</p>
              {framed ? (
                <a className="mi mi--small join__copy" href={pageUrl(invite, location)} target="_blank" rel="noopener noreferrer">
                  <span className="mi__label">{t(j.tab)}</span>
                </a>
              ) : os === 'other' ? (
                <p>{t(j.other)}</p>
              ) : (
                <>
                  <a className="mi join__open" href={os === 'android' ? intentUrl(invite) : desktopUrl(invite)}>
                    <span className="mi__label">{t(j.open)}</span>
                  </a>
                  <p className="join__hint">{t(os === 'android' ? j.chrome : j.paste)}</p>
                </>
              )}
              {os === 'windows' && !framed && (
                <>
                  <CopyLink invite={invite} />
                  <p className="join__hint">{t(j.version)}</p>
                </>
              )}
            </div>
          ) : (
            <p className="screen__text join__body">{t(invite === 'old' ? j.old : j.broken)}</p>
          )}
          <a className="mi mi--small join__site" href="./" data-sound="back">
            <span className="mi__label">{t(site.ui.mainMenu)}</span>
          </a>
          <LangSwitch className="join__lang" />
        </Screen>
      </main>
      <Helper />
    </>
  );
}
