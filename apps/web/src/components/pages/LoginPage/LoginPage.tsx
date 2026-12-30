import bannerDesktop from '../../../assets/banners/login-desktop.png'
import bannerMobile from '../../../assets/banners/login-mobile.png'
import assignmentIcon from '../../../assets/icons/assignment.svg'
import { TextLink } from '../../atoms/TextLink/TextLink'
import { LoginForm } from '../../organisms/LoginForm/LoginForm'
import { SocialLogin } from '../../organisms/SocialLogin/SocialLogin'
import { AuthTemplate } from '../../templates/AuthTemplate/AuthTemplate'

const banner = {
  desktop: bannerDesktop,
  mobile: bannerMobile,
  alt: 'Code Connect: mulher sorrindo enquanto programa em um notebook',
}

export function LoginPage() {
  function handleSubmit() {
    // TODO: autenticar na API quando o endpoint existir. O formulário já entrega LoginCredentials.
  }

  return (
    <AuthTemplate
      banner={banner}
      title="Login"
      subtitle="Boas-vindas! Faça seu login."
      layout="compact"
      social={<SocialLogin dividerText="ou entre com outras contas" />}
      footer={
        <div className="flex flex-col items-center gap-2 text-center text-[0.9375rem]/6">
          <p>Ainda não tem conta?</p>
          <TextLink to="/cadastro" variant="accent">
            Crie seu cadastro!
            <img src={assignmentIcon} alt="" />
          </TextLink>
        </div>
      }
    >
      <LoginForm onSubmit={handleSubmit} />
    </AuthTemplate>
  )
}
