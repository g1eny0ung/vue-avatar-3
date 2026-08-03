import Avatar from 'vue-avatar-3'

type AvatarProps = InstanceType<typeof Avatar>['$props']
const props: AvatarProps = {
  name: 'Ada Lovelace',
  size: 48,
  variant: 'rounded',
}

void props
