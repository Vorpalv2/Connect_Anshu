import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

import { dataset, projectId } from '../env'

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset })

export const urlFor = (source: SanityImageSource) => {
  return builder.image(source)
}

export type SanityImageObject = {
  _type?: 'image'
  asset?: {
    _id?: string
    _ref?: string
    url?: string
    metadata?: {
      lqip?: string
      dimensions?: {
        width: number
        height: number
      }
    }
  }
  crop?: {
    top: number
    bottom: number
    left: number
    right: number
  }
  hotspot?: {
    x: number
    y: number
    height: number
    width: number
  }
  alt?: string
}

export type ImageFieldValue = SanityImageObject | string | null | undefined

export function resolveImageUrl(
  source: ImageFieldValue,
  options?: { width?: number; height?: number; quality?: number }
): string {
  if (!source) return ''
  if (typeof source === 'string') return source
  if (!source.asset) return ''

  try {
    let imageBuilder = builder.image(source).auto('format')
    if (options?.width) imageBuilder = imageBuilder.width(options.width)
    if (options?.height) {
      imageBuilder = imageBuilder.height(options.height).fit('crop')
    }
    if (options?.quality) imageBuilder = imageBuilder.quality(options.quality)
    return imageBuilder.url()
  } catch {
    return source.asset.url ?? ''
  }
}

export function getImageLqip(source: ImageFieldValue): string | undefined {
  if (!source || typeof source === 'string') return undefined
  return source.asset?.metadata?.lqip
}
