import { useRef, useState, type SubmitEvent } from 'react'
import { ArrowRightIcon } from '../../atoms/ArrowRightIcon/ArrowRightIcon'
import { Button } from '../../atoms/Button/Button'
import { TextLink } from '../../atoms/TextLink/TextLink'
import { CheckboxField } from '../../molecules/CheckboxField/CheckboxField'
import { FormField } from '../../molecules/FormField/FormField'

export type LoginCredentials = {
  identifier: string
  password: string
  remember: boolean
}

type LoginFormProps = {
  onSubmit: (credentials: LoginCredentials) => void
}

type LoginErrors = {
  identifier?: string
  password?: string
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [errors, setErrors] = useState<LoginErrors>({})
  const identifierRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    const data = new FormData(event.currentTarget)
    const identifier = String(data.get('identifier')).trim()
    const password = String(data.get('password'))

    const nextErrors: LoginErrors = {
      identifier: identifier ? undefined : 'Informe seu email ou usuário.',
      password: password ? undefined : 'Informe sua senha.',
    }
    setErrors(nextErrors)

    if (nextErrors.identifier) {
      identifierRef.current?.focus()
      return
    }
    if (nextErrors.password) {
      passwordRef.current?.focus()
      return
    }

    onSubmit({ identifier, password, remember: data.has('remember') })
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <FormField
          ref={identifierRef}
          label="Email ou usuário"
          name="identifier"
          placeholder="usuario123"
          autoComplete="username"
          autoCapitalize="none"
          required
          error={errors.identifier}
          onChange={() => setErrors((current) => ({ ...current, identifier: undefined }))}
        />
        <div className="flex flex-col gap-2">
          <FormField
            ref={passwordRef}
            label="Senha"
            name="password"
            type="password"
            placeholder="******"
            autoComplete="current-password"
            required
            error={errors.password}
            onChange={() => setErrors((current) => ({ ...current, password: undefined }))}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CheckboxField label="Lembrar-me" name="remember" />
            <TextLink to="/esqueci-a-senha">Esqueci a senha</TextLink>
          </div>
        </div>
      </div>
      <Button type="submit" icon={<ArrowRightIcon />}>
        Login
      </Button>
    </form>
  )
}
