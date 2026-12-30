import githubIcon from '../../../assets/icons/github.svg'
import googleIcon from '../../../assets/icons/google.svg'
import { Divider } from '../../molecules/Divider/Divider'
import { SocialButton } from '../../molecules/SocialButton/SocialButton'

type SocialLoginProps = {
  dividerText: string
  onGithubClick?: () => void
  onGmailClick?: () => void
}

export function SocialLogin({ dividerText, onGithubClick, onGmailClick }: SocialLoginProps) {
  return (
    <div className="flex flex-col gap-2 lg:-mx-3.5">
      <Divider>{dividerText}</Divider>
      <div className="flex justify-center gap-6">
        <SocialButton icon={githubIcon} label="Github" onClick={onGithubClick} />
        <SocialButton icon={googleIcon} label="Gmail" onClick={onGmailClick} />
      </div>
    </div>
  )
}
