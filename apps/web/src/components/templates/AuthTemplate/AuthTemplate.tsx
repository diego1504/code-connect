import type { ReactNode } from 'react'
import symbol from '../../../assets/symbol.svg'
import { Heading } from '../../atoms/Heading/Heading'

type AuthTemplateProps = {
  banner: {
    desktop: string
    mobile: string
    alt: string
  }
  title: string
  subtitle: string
  children: ReactNode
  social: ReactNode
  footer: ReactNode
  /** `compact` estreita cabeçalho e formulário em relação às redes sociais (login). */
  layout?: 'compact' | 'wide'
}

const layouts = {
  compact: 'gap-10 lg:px-3.5',
  wide: 'gap-8',
}

export function AuthTemplate({
  banner,
  title,
  subtitle,
  children,
  social,
  footer,
  layout = 'wide',
}: AuthTemplateProps) {
  return (
    <main className="relative isolate flex min-h-dvh items-center justify-center overflow-hidden px-4 py-8">
      <img
        src={symbol}
        alt=""
        className="absolute -top-1.5 left-[calc(50%-818px)] -z-10 max-w-none"
      />
      <img
        src={symbol}
        alt=""
        className="absolute right-[calc(50%-818px)] bottom-0 -z-10 max-w-none"
      />

      <div className="flex w-full max-w-lg flex-col items-center gap-8 rounded-2xl bg-surface px-4 py-8 lg:w-auto lg:max-w-none lg:flex-row lg:items-start lg:gap-[55px] lg:rounded-4xl lg:py-[55px] lg:pr-[110px] lg:pl-[78px]">
        <picture className="shrink-0">
          <source media="(min-width: 64rem)" srcSet={banner.desktop} />
          <img src={banner.mobile} alt={banner.alt} />
        </picture>

        <div className="flex w-full max-w-[346px] flex-col gap-6 lg:w-[346px]">
          <div className="flex flex-col gap-8">
            <div className={`flex flex-col ${layouts[layout]}`}>
              <header className="flex flex-col gap-6">
                <Heading>{title}</Heading>
                <p className="text-[1.375rem]/normal text-light">{subtitle}</p>
              </header>
              {children}
            </div>
            {social}
          </div>
          <footer>{footer}</footer>
        </div>
      </div>
    </main>
  )
}
