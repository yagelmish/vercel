'use client'

import { getMediaUrl } from '@/lib/media'

/**
 * Full-width bottom-pinned ambient backdrop that fades upward into the page background.
 */
export function BottomBackdrop({ src }: { src: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed bottom-0 start-0 end-0 md:start-72 z-0 h-[42vh] sm:h-[48vh] md:h-[50vh] overflow-hidden select-none"
      style={{
        maskImage:
          'linear-gradient(to top, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.78) 30%, rgba(0, 0, 0, 0.25) 68%, rgba(0, 0, 0, 0) 100%)',
        WebkitMaskImage:
          'linear-gradient(to top, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.78) 30%, rgba(0, 0, 0, 0.25) 68%, rgba(0, 0, 0, 0) 100%)',
      }}
    >
      <img
        src={getMediaUrl(src)}
        alt=""
        onError={(e) => {
          e.currentTarget.style.display = 'none'
        }}
        className="h-full w-full object-cover object-center opacity-55 md:opacity-60"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(3, 1, 8, 0.15) 0%, rgba(3, 1, 8, 0.5) 55%, rgba(3, 1, 8, 0.95) 100%)',
        }}
      />
    </div>
  )
}
