// What the innovation looks like: a credited photo, a drawn scene, or the simple emblem.
import type { Lang } from '../i18n/dict'
import { Artwork } from './Artwork'
import type { Card } from './content'
import { Scene, hasScene } from './Scene'
import type { Strings } from './strings'

export function Picture({ card, lang, s, credit = true }: { card: Card; lang: Lang; s: Strings; credit?: boolean }) {
  const photo = card.image
  const scene = card.id === 'pig-organ' ? 'kidney' : card.id
  const drawn = !photo && hasScene(scene)
  return (
    <figure className="picture">
      <div className={`frame${photo?.fit === 'contain' ? ' contain' : ''}`}>
        {photo ? (
          <>
            {photo.fit === 'contain' ? <img className="backdrop" src={photo.src} alt="" aria-hidden="true" draggable={false} /> : null}
            <img className="photo" src={photo.src} alt={photo[lang]} draggable={false} />
          </>
        ) : drawn ? (
          <Scene id={scene} />
        ) : (
          <Artwork art={card.artwork} />
        )}
      </div>
      {credit && photo ? (
        <figcaption>
          {photo[lang]}.{' '}
          <a href={photo.url} target="_blank" rel="noreferrer">
            {s.photo} : {photo.credit}
          </a>
        </figcaption>
      ) : credit && drawn ? (
        <figcaption>{s.drawing}</figcaption>
      ) : null}
    </figure>
  )
}
