import { useI18n } from '../i18n/I18n'
import { Lune } from './Lune'

export function Intro({ onEnter }: { onEnter: () => void }) {
  const { t } = useI18n()
  return (
    <section id="intro" className="intro" aria-labelledby="intro-title">
      <Lune className="lune bob" />
      <h2 id="intro-title">{t('headline')}</h2>
      <p>{t('intro')}</p>
      <button type="button" className="btn" onClick={onEnter}>
        {t('enter')}
      </button>
      <p className="note">{t('introNote')}</p>
    </section>
  )
}
