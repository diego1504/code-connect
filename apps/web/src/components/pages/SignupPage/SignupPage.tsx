import bannerDesktop from '../../../assets/banners/signup-desktop.png'
import bannerMobile from '../../../assets/banners/signup-mobile.png'
import loginIcon from '../../../assets/icons/login.svg'
import { TextLink } from '../../atoms/TextLink/TextLink'
import { SignupForm } from '../../organisms/SignupForm/SignupForm'
import { SocialLogin } from '../../organisms/SocialLogin/SocialLogin'
import { AuthTemplate } from '../../templates/AuthTemplate/AuthTemplate'

const banner = {
  desktop: bannerDesktop,
  mobile: bannerMobile,
  alt: 'Code Connect: mulher de óculos programando em um notebook',
}

export function SignupPage() {
  function handleSubmit() {
    // TODO: cadastrar na API quando o endpoint existir. O formulário já entrega SignupData.
  }

  return (
    <AuthTemplate
      banner={banner}
      title="Cadastro"
      subtitle="Olá! Preencha seus dados."
      social={<SocialLogin dividerText="ou entre com outras contas" />}
      footer={
        <div className="flex flex-col items-start lg:flex-row lg:items-center lg:gap-2">
          <p className="text-lg/normal text-light">Já tem conta?</p>
          <TextLink to="/login" variant="accent">
            Faça seu login!
            <img src={loginIcon} alt="" />
          </TextLink>
        </div>
      }
    >
      <SignupForm onSubmit={handleSubmit} />
    </AuthTemplate>
  )
}
