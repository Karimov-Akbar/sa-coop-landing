import { isSet, type Download } from '@/shared/config';
import { useLang } from '@/shared/lib/i18n';
import { useDownload } from '../model/latest';
import { notifyDownload } from '../model/passed';

type Props = { item: Download; onFocus?: () => void };

export function DownloadButton({ item: base, onFocus }: Props) {
  const { t } = useLang();
  const item = useDownload(base);
  if (!isSet(item.url)) return null;
  return (
    <>
      <a className="mi mi--row" href={item.url} data-sound="none" data-download={item.id} onFocus={onFocus} onClick={notifyDownload}>
        <span className="mi__label">{t(item.button)}</span>
        <span className="mi__value">
          {item.version} · {t(item.size)}
        </span>
      </a>
      {item.manual && (
        <a className="mi mi--row mi--small" href={item.manual.url} data-sound="none" onFocus={onFocus} onClick={notifyDownload}>
          <span className="mi__label">{t(item.manual.label)}</span>
        </a>
      )}
    </>
  );
}
