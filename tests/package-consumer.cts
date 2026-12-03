import Avatar = require('vue-avatar-3')

type AvatarProps = InstanceType<typeof Avatar>['$props']
const props: AvatarProps = {
  name: 'Ada Lovelace',
  size: 48,
  variant: 'rounded',
  imgProps: {
    src: '/avatars/maya.svg',
    loading: 'lazy',
    decoding: 'async',
    referrerpolicy: 'no-referrer',
  },
}

const invalidProps: AvatarProps = {
  // @ts-expect-error variant must be one of circular | rounded | square
  variant: 'invalid',
}

const invalidImgProps: AvatarProps = {
  imgProps: {
    // @ts-expect-error loading must be eager | lazy
    loading: 'invalid',
  },
}

void props
void invalidProps
void invalidImgProps
