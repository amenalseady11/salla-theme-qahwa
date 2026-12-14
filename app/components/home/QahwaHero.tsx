import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { getCdnImageSrcSet, getCdnImageUrl } from '@salla.sa/twilight-theme-engine/utils/cdn-image';
import { blockLinkUrl } from '../../lib/blockLink';

/**
 * Roastery front (واجهة المحمصة): the Mokara theme's own home block, declared in
 * twilight.json as `home.qahwa-hero` and registered in app/router.tsx.
 * Styling: app/styles/06-theme/_qahwa.scss.
 */

/** One item of the block's `highlights` collection (twilight.json `highlights.*`). */
export interface HeroHighlight {
  title?: string;
  text?: string;
  url?: string;
  url__type?: string;
}

export interface QahwaHeroData {
  image?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  button_text?: string;
  /** twilight.json `url`: where the button goes. */
  url?: string;
  url__type?: string;
  badge?: string;
  highlights?: HeroHighlight[];
  position?: number;
  [key: string]: unknown;
}

export interface QahwaHeroProps {
  data: QahwaHeroData;
}

/** CDN widths for the block's photo, so the browser never downloads the original upload. */
const WIDTHS = [480, 640, 828, 1080, 1280] as const;

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

export const QahwaHero = memo(function QahwaHero({ data }: QahwaHeroProps) {
  const title = text(data.title);
  const image = text(data.image);
  if (!title && !image) return null;

  const href = blockLinkUrl(data);
  const buttonText = text(data.button_text);
  const perks = (data.highlights ?? []).filter((perk) => text(perk.title)).slice(0, 3);
  const eager = !data.position;

  return (
    <div className="qahwa-hero">
      <div className="container qahwa-hero__inner">
        {image && (
          <div className="qahwa-hero__media">
            <img
              src={getCdnImageUrl(image, { width: 828 }) ?? image}
              srcSet={getCdnImageSrcSet(image, WIDTHS)}
              sizes="(min-width: 1024px) 38vw, 80vw"
              width="640"
              height="640"
              alt={title}
              loading={eager ? 'eager' : 'lazy'}
              decoding={eager ? 'sync' : 'async'}
            />
            {text(data.badge) && <span className="qahwa-hero__badge">{text(data.badge)}</span>}
          </div>
        )}
        <div className="qahwa-hero__text">
          {text(data.eyebrow) && <p className="qahwa-hero__eyebrow">{text(data.eyebrow)}</p>}
          {title && <h2 className="qahwa-hero__title">{title}</h2>}
          {text(data.description) && <p className="qahwa-hero__desc">{text(data.description)}</p>}
          {href && buttonText && (
            <Link to={href} className="theme-btn">
              {buttonText}
            </Link>
          )}
          {perks.length > 0 && (
            <ul className="qahwa-hero__perks">
              {perks.map((perk, index) => (
                <li key={index}>
                  <i className="sicon-coffee" aria-hidden="true"></i>
                  <div>
                    <strong>{text(perk.title)}</strong>
                    {text(perk.text) && <span>{text(perk.text)}</span>}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
});
