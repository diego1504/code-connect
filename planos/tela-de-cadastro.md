# Tela de cadastro (/cadastro)

> **Status:** implementado.
> **Figma:** https://www.figma.com/design/sSlezTVYDkJXnJRAEngjD6/?node-id=155-3484 (fileKey `sSlezTVYDkJXnJRAEngjD6`). Os caminhos `public/` e `src/` abaixo são relativos a `apps/web/`.

## Contexto
O login já existe (`LoginPage` → `AuthTemplate` + `LoginForm` + `SocialLogin`) e já tem um link para `/cadastro`, mas essa rota ainda não existe e cai no redirect para `/login`. O objetivo é implementar a tela de cadastro do Figma (desktop `155:3484`, mobile `155:3220`) reaproveitando os componentes existentes e corrigir as diferenças que a comparação com o Figma revelou no layout compartilhado.

## Comparação Figma × implementação atual (frames desktop 996px)
| Item | Figma (login e cadastro) | Hoje |
|---|---|---|
| Coluna de conteúdo | 346px, x=540 (pl 78, gap 55, pr 110) | 318px (pl 77, gap 69, pr 123) + `SocialLogin lg:-mx-3.5` para esticar o divisor |
| Login | cabeçalho + form + botão com 318px centralizados, divisor e redes sociais com 346px | equivalente, por meio do hack `-mx-3.5` |
| Cadastro | tudo com 346px | — |
| Cabeçalho → form | login 40, cadastro 32 | 40 (`gap-8` + `mb-2`) |
| Título ↔ subtítulo | gap 24 | `gap-5` (20) |
| Título | 31px desktop / 26px mobile, line-height 1.5 | 32px fixo, `/12` |
| Redes sociais → rodapé | 24 | 32 |
| Rodapé do login | centralizado, texto 15px, gap 8 | gap 12 |
| Rodapé do cadastro | "Já tem conta?" 18px + link "Faça seu login!" com ícone `login`, alinhado à esquerda; em linha (gap 8) no desktop, em coluna no mobile | o template força coluna centralizada de 15px |
| Card mobile | padding 16, raio 16 (conteúdo 296 = banner) | `px-6` (280px, menor que o banner de 296), `rounded-4xl` |

A versão tablet (768px) existe no Figma, mas o login atual também não tem uma: fica fora do escopo e só será registrada no relatório final.

## Mudanças


### Assets (copiados de `public/` para `src/assets/`)
- `public/Imagens Gerais/IMG2_Desktop.png` → `src/assets/banners/signup-desktop.png` (407×683, já inclui o logo, como no login)
- `public/Imagens Gerais/IMG2_Mobile.png` → `src/assets/banners/signup-mobile.png` (296×360)
- `public/Ícones/SVG/login.svg` → `src/assets/icons/login.svg` (20×18, preenchimento #81FE88, mesmo estilo de `assignment.svg`)

### Ajustes nos componentes existentes
- `atoms/Heading/Heading.tsx`: `text-[1.625rem]/normal lg:text-[1.9375rem]/normal` com `leading 1.5`.
- `organisms/SocialLogin/SocialLogin.tsx`: remover `lg:-mx-3.5`; a largura passa a vir do template.
- `templates/AuthTemplate/AuthTemplate.tsx`:
  - nova prop `social: ReactNode` (slot de largura total) e prop `layout?: 'compact' | 'wide'` (padrão `wide`).
  - estrutura da coluna (`lg:w-[346px]`, `flex-col gap-6`):
    `[ (header + children) → gap-8 → social ] → gap-6 → footer`
    - `compact`: header + children com `lg:px-3.5` (318px centralizados), gap de 40 entre cabeçalho e form.
    - `wide`: 346px, gap de 32.
  - cabeçalho com `gap-6`; subtítulo com `text-[1.375rem]/normal`.
  - card: `px-4 rounded-2xl` no mobile, `lg:rounded-4xl lg:pl-[78px] lg:pr-[110px] lg:gap-[55px]`; demais valores mantidos.
  - `<footer>` sem layout próprio: cada página define o seu, porque os dois rodapés diferem no Figma.
- `pages/LoginPage/LoginPage.tsx`: `layout="compact"`, `SocialLogin` vai para o slot `social`, rodapé centralizado (`flex flex-col items-center gap-2 text-center`, texto em 15px).

### Novos componentes
- `organisms/SignupForm/SignupForm.tsx` (+ teste): segue o padrão de `LoginForm` (`noValidate`, erros por campo via `FormField error`, foco no primeiro campo inválido, limpa o erro ao digitar).
  - Campos (`FormField`): Nome (`name`, "Nome completo", `autoComplete="name"`), Email (`type="email"`, "Digite seu email", `autoComplete="email"`), Senha (`type="password"`, "******", `autoComplete="new-password"`), seguidos de `CheckboxField` "Lembrar-me" (gap 8 sob a senha). Campos com gap 16 entre si e 32 até o `Button` "Cadastrar" com `ArrowRightIcon`.
  - Validação: os três campos são obrigatórios e o email precisa ter formato válido.
  - Exporta o tipo `SignupData = { name, email, password, remember }`.
- `pages/SignupPage/SignupPage.tsx` (+ teste): `AuthTemplate` com o banner signup, título "Cadastro", subtítulo "Olá! Preencha seus dados.", `<SignupForm>` (submit com TODO, como no login) e `social={<SocialLogin dividerText="ou entre com outras contas" />}`. Rodapé: `flex flex-col items-start lg:flex-row lg:items-center lg:gap-2`, com "Já tem conta?" (`text-lg/normal text-light`) e `TextLink to="/login" variant="accent"`: "Faça seu login!" + `<img src={loginIcon} alt="">`.
- `src/App.tsx`: `<Route path="/cadastro" element={<SignupPage />} />`.

### Testes
- `SignupForm.test.tsx`: envia os dados preenchidos; campos vazios mostram os erros, focam o primeiro e não enviam; um email inválido mostra o erro.
- `SignupPage.test.tsx`: título, campos, botões sociais e o link "Faça seu login!" apontando para `/login`.
- `AuthTemplate.test.tsx`: incluir o slot `social`.
- `App.test.tsx`: `/cadastro` mostra o título "Cadastro".

## Verificação
1. `pnpm web test`, `pnpm lint:web`, `pnpm build:web` (inclui o type-check).
2. `pnpm dev:web` e, no Chrome, abrir `/cadastro` e `/login` em 1920px e 360px, comparando com os screenshots do Figma (`155:3484`, `155:3220`, `155:3802`): posições x da coluna (540/886), largura dos inputs (346 no cadastro, 318 no login), espaçamentos, rodapés, banner sem distorção e ícone `login` com 20×18.
3. Navegar login → "Crie seu cadastro!" → cadastro → "Faça seu login!" → login.
