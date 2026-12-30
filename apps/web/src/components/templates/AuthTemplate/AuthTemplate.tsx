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
  footer: ReactNode
}

export function AuthTemplate({ banner, title, subtitle, children, footer }: AuthTemplateProps) {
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

      <div className="flex w-full max-w-lg flex-col items-center gap-8 rounded-4xl bg-surface px-6 py-8 lg:w-auto lg:max-w-none lg:flex-row lg:items-start lg:gap-[69px] lg:py-[55px] lg:pr-[123px] lg:pl-[77px]">
        <picture className="shrink-0">
          <source media="(min-width: 64rem)" srcSet={banner.desktop} />
          <img src={banner.mobile} alt={banner.alt} />
        </picture>

        <div className="flex w-full max-w-[318px] flex-col gap-8 lg:w-[318px]">
          <header className="mb-2 flex flex-col gap-5">
            <Heading>{title}</Heading>
            <p className="text-[1.375rem]/8 text-light">{subtitle}</p>
          </header>
          {children}
          <footer className="flex flex-col items-center gap-3 text-center text-[0.9375rem]/6">
            {footer}
          </footer>
        </div>
      </div>
    </main>
  )
}
