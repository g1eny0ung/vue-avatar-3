import type { ImgHTMLAttributes } from 'vue'

export type ImageReferrerPolicy =
  | ''
  | 'no-referrer'
  | 'no-referrer-when-downgrade'
  | 'origin'
  | 'origin-when-cross-origin'
  | 'same-origin'
  | 'strict-origin'
  | 'strict-origin-when-cross-origin'
  | 'unsafe-url'

export interface ImageOptions extends ImgHTMLAttributes {
  loading?: 'eager' | 'lazy'
  referrerpolicy?: ImageReferrerPolicy
}

export interface AvatarProps {
  srcSet?: ImageOptions['srcset']
  sizes?: ImageOptions['sizes']
  src?: ImageOptions['src']
  alt?: ImageOptions['alt']
  imgProps?: ImageOptions
  name?: string
  bgColor?: string
  size?: string | number
  variant?: 'circular' | 'rounded' | 'square'
  round?: string | number
  fallback?: boolean
}
