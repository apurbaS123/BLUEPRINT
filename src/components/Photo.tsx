import { useState } from 'react'
import { IMAGE_SIZES, VIEWS, type ImageKey } from '../portfolio'
import { cx } from '../lib/cx'

type Props = {
  name: ImageKey
  alt?: string
  className?: string
  imgClassName?: string
  eager?: boolean
  sizes?: string
}

export function Photo({ name, alt, className, imgClassName, eager, sizes = '100vw' }: Props) {
  const [loaded, setLoaded] = useState<ImageKey>()
  const url = '/images/' + name
  return (
    <div className={cx(!/\b(absolute|fixed)\b/.test(className ?? '') && 'relative', 'overflow-hidden bg-paper-2', loaded !== name && 'skeleton', className)}>
      <img
        src={url + '.webp'}
        srcSet={url + '-sm.webp 800w, ' + url + '.webp ' + IMAGE_SIZES[name][0] + 'w'}
        sizes={sizes}
        alt={alt ?? VIEWS[name]}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setLoaded(name)}
        className={cx('size-full object-cover transition-opacity duration-500', loaded === name ? 'opacity-100' : 'opacity-0', imgClassName)}
      />
    </div>
  )
}
