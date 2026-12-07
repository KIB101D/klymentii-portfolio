import Image from 'next/image';
import type { CSSProperties } from 'react';
import type { Project } from '@/content/types';

type Props = {
  preview: NonNullable<Project['preview']>;
  /** feature: full width, height capped to about half the screen (unused on Home now); card: 16:10 crop; page: the whole screenshot. All crops keep the top. */
  variant: 'feature' | 'card' | 'page';
  /** Slight tilt in degrees, so the shot sits on the page like the name sticker. */
  tilt?: number;
  priority?: boolean;
};

const frame = { feature: 'aspect-[16/10] lg:aspect-auto lg:h-[clamp(15rem,52vh,34rem)]', card: 'aspect-[16/10]', page: '' } as const;
const sizes = {
  feature: '(min-width: 1248px) 1200px, 100vw',
  card: '(min-width: 768px) 50vw, 100vw',
  page: '(min-width: 768px) 768px, 100vw',
} as const;

/** Screenshot, or a muted looping clip over it; the clip is hidden for prefers-reduced-motion. */
export function ProjectPreview({ preview, variant, tilt = 0, priority }: Props) {
  const cropped = variant !== 'page';
  const style = { '--tilt': `${tilt}deg` } as CSSProperties;
  const media = cropped ? 'absolute inset-0 h-full w-full object-cover object-top' : 'h-auto w-full';

  return (
    <div className={`shot ${tilt ? 'shot-taped' : ''}`} style={style}>
      <div className={`shot-frame relative ${frame[variant]}`}>
        <Image
          src={preview.src}
          width={preview.width}
          height={preview.height}
          alt=""
          sizes={sizes[variant]}
          priority={priority ?? false}
          quality={90}
          className={media}
        />
        {preview.video ? (
          <video
            src={preview.video}
            poster={preview.src}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className={`preview-video ${cropped ? media : 'absolute inset-0 h-full w-full object-cover'}`}
          />
        ) : null}
      </div>
    </div>
  );
}
