import Image from 'next/image';
import type { Project } from '@/content/types';

type Props = {
  preview: NonNullable<Project['preview']>;
  /** Card: fixed 16:10 frame cropped from the top. Page: the whole screenshot. */
  variant: 'card' | 'page';
  priority?: boolean;
};

/** Screenshot, or a muted looping clip over it; the clip is hidden for prefers-reduced-motion. */
export function ProjectPreview({ preview, variant, priority }: Props) {
  const card = variant === 'card';
  const media = card ? 'absolute inset-0 h-full w-full object-cover object-top' : 'h-auto w-full';

  return (
    <div className={`preview ${card ? 'relative aspect-[16/10]' : 'relative'}`}>
      <Image
        src={preview.src}
        width={preview.width}
        height={preview.height}
        alt=""
        sizes={card ? '(min-width: 640px) 33vw, 100vw' : '(min-width: 768px) 768px, 100vw'}
        priority={priority ?? false}
        className={`${media} ${card ? 'transition-transform duration-300 group-hover:scale-[1.02]' : ''}`}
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
          className={`preview-video ${card ? media : 'absolute inset-0 h-full w-full object-cover'}`}
        />
      ) : null}
    </div>
  );
}
