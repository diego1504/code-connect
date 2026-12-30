import { useRef, useState, type SubmitEvent } from 'react'
import { ArrowRightIcon } from '../../atoms/ArrowRightIcon/ArrowRightIcon'
import { Button } from '../../atoms/Button/Button'
import { CheckboxField } from '../../molecules/CheckboxField/CheckboxField'
import { FormField } from '../../molecules/FormField/FormField'

export type SignupData = {
  name: string
  email: string
  password: string
  remember: boolean
}

type SignupFormProps = {
  onSubmit: (data: SignupData) => void
}

type SignupErrors = {
  name?: string
  email?: string
  password?: string
}

export function SignupForm({ onSubmit }: SignupFormProps) {
  const [errors, setErrors] = useState<SignupErrors>({})
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const passwordRef = useRef<HTMLInputElement>(null)

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    const data = new FormData(event.currentTarget)
    const name = String(data.get('name')).trim()
    const email = String(data.get('email')).trim()
    const password = String(data.get('password'))

    let emailError: string | undefined
    if (!email) emailError = 'Informe seu email.'
    else if (!emailRef.current?.validity.valid) emailError = 'Informe um email válido.'

    const nextErrors: SignupErrors = {
      name: name ? undefined : 'Informe seu nome.',
      email: emailError,
      password: password ? undefined : 'Informe sua senha.',
    }
    setErrors(nextErrors)

    const firstInvalid = nextErrors.name
      ? nameRef
      : nextErrors.email
        ? emailRef
        : nextErrors.password
          ? passwordRef
          : null

    if (firstInvalid) {
      firstInvalid.current?.focus()
      return
    }

    onSubmit({ name, email, password, remember: data.has('remember') })
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <FormField
          ref={nameRef}
          label="Nome"
          name="name"
          placeholder="Nome completo"
          autoComplete="name"
          required
          error={errors.name}
          onChange={() => setErrors((current) => ({ ...current, name: undefined }))}
        />
        <FormField
          ref={emailRef}
          label="Email"
          name="email"
          type="email"
          placeholder="Digite seu email"
          autoComplete="email"
          required
          error={errors.email}
          onChange={() => setErrors((current) => ({ ...current, email: undefined }))}
        />
        <div className="flex flex-col gap-2">
          <FormField
            ref={passwordRef}
            label="Senha"
            name="password"
            type="password"
            placeholder="******"
            autoComplete="new-password"
            required
            error={errors.password}
            onChange={() => setErrors((current) => ({ ...current, password: undefined }))}
          />
          <div>
            <CheckboxField label="Lembrar-me" name="remember" />
          </div>
        </div>
      </div>
      <Button type="submit" icon={<ArrowRightIcon />}>
        Cadastrar
      </Button>
    </form>
  )
}
