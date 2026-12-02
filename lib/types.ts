import type { ImgHTMLAttributes } from 'vue'

export type ImageOptions = ImgHTMLAttributes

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
