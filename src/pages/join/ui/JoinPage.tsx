import { useEffect, useState } from 'react';
import { LangSwitch } from '@/features/lang';
import { site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { detectOs } from '@/shared/lib/platform';
import { Helper } from '@/shared/ui/Helper';
import { Screen } from '@/shared/ui/Screen';
import { intentUrl, parseInvite } from '../lib/invite';
import './JoinPage.css';

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = value;
    area.readOnly = true;
    area.className = 'join__clip';
    document.body.append(area);
    area.select();
    const done = document.execCommand('copy');
    area.remove();
    return done;
  }
}

function Secret({ label, value }: { label: string; value: string }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <div className="join__secret">
      <p className="screen__label">{label}</p>
      <div className="join__line">
        <output className="join__value" translate="no">
          {value}
        </output>
        <button type="button" className="mi mi--small join__copy" onClick={async () => setCopied(await copyText(value))}>
          <span className="mi__label" aria-live="polite">
            {t(copied ? site.join.copied : site.join.copy)}
          </span>
        </button>
      </div>
    </div>
  );
}

export function JoinPage() {
  const { t } = useLang();
  const j = site.join;
  const [invite] = useState(() => parseInvite(location.hash));
  const [android] = useState(() => detectOs() === 'android');
  return (
    <>
      <main>
        <Screen main className="join" title={t(j.title)} art={j.art}>
          {invite ? (
            <div className="screen__text join__body">
              <p>{t(j.lead)}</p>
              {android && (
                <>
                  <a className="mi join__open" href={intentUrl(invite)}>
                    <span className="mi__label">{t(j.open)}</span>
                  </a>
                  <p className="join__hint">{t(j.chrome)}</p>
                </>
              )}
              <Secret label={t(j.code)} value={invite.code} />
              {invite.password && <Secret label={t(j.password)} value={invite.password} />}
              <p className="join__where">{t(android ? j.phone : invite.password ? j.pcWithPassword : j.pc)}</p>
            </div>
          ) : (
            <p className="screen__text join__body">{t(j.broken)}</p>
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
