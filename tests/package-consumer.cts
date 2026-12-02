import Avatar = require('vue-avatar-3')

type AvatarProps = InstanceType<typeof Avatar>['$props']
const props: AvatarProps = {
  name: 'Ada Lovelace',
  size: 48,
  variant: 'rounded',
}

const invalidProps: AvatarProps = {
  // @ts-expect-error variant must be one of circular | rounded | square
  variant: 'invalid',
}

void props
void invalidProps
