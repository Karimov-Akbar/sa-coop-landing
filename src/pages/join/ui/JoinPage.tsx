import { useState } from 'react';
import { LangSwitch } from '@/features/lang';
import { site } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { detectOs } from '@/shared/lib/platform';
import { Helper } from '@/shared/ui/Helper';
import { Screen } from '@/shared/ui/Screen';
import { intentUrl, parseInvite } from '../lib/invite';
import './JoinPage.css';

export function JoinPage() {
  const { t } = useLang();
  const j = site.join;
  const [invite] = useState(() => parseInvite(location.hash));
  const [android] = useState(() => detectOs() === 'android');
  return (
    <>
      <main>
        <Screen main className="join" title={t(j.title)} art={j.art}>
          {invite && invite !== 'old' ? (
            <div className="screen__text join__body">
              <p>{t(j.lead)}</p>
              {android ? (
                <>
                  <a className="mi join__open" href={intentUrl(invite)}>
                    <span className="mi__label">{t(j.open)}</span>
                  </a>
                  <p className="join__hint">{t(j.chrome)}</p>
                </>
              ) : (
                <p>{t(j.pc)}</p>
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
