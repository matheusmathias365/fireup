# Academia Fire Up

Site da **Academia Fire Up**, academia na Praia do Arrastão / Olaria, São Sebastião (SP), já em funcionamento. A landing apresenta a casa e os planos, e manda a matrícula direto para o WhatsApp da equipe.

Não há área logada, painel nem banco de matrículas. O visitante escolhe o plano, preenche os dados e o site abre uma conversa no WhatsApp já montada. A recepção confirma o plano e combina o pagamento.

Repositório: [github.com/matheusmathias365/fireup](https://github.com/matheusmathias365/fireup)

## A academia

| | |
|---|---|
| Razão | FIREUP ACADEMIA LTDA |
| CNPJ | 66.666.125/0001-63 |
| Endereço | Rod. Dr. Manoel Hipólito do Rêgo, 1927 — Praia do Arrastão / Olaria, São Sebastião, SP |
| Capacidade | 400 matrículas |
| E-mail | academiafireup@gmail.com |
| WhatsApp | (12) 98225-6204 |

**Horário**

- Segunda a sexta: 5h às 22h
- Sábado, domingo e feriado: 8h às 14h
- Atendimento online no mesmo horário

**O que a casa oferece**

- Musculação (o terraço, cerca de 400 m², está nos planos da casa)
- Professor na sala em todos os turnos
- Treino montado no app CloudGym, com aviso no WhatsApp
- Sala kids
- Rampas no térreo e banheiro adaptado
- Recepção com catraca, loja e café


## O que o site faz

Uma única página, em português, com âncoras no menu:

1. **Topo**: bloco laranja da fachada, foto e chamada para a matrícula. As setas da recepção acendem uma vez (única animação automática; respeita "reduzir movimento").
2. **Horário**: faixa com "Aberta agora / Fechada agora", calculada pelo relógio de São Paulo. Feriados não são detectados.
3. **Planos**: Mensal e Anual. O botão de cada plano já seleciona o plano no formulário.
4. **A casa**: diferenciais e foto da recepção.
5. **Espaços**: galeria com rolagem lateral (fachada, recepção, banheiros, sala kids, área molhada).
6. **Matrícula**: formulário que abre o WhatsApp com a mensagem pronta.
7. **Dúvidas**: FAQ filtrável por Planos, Pagamento, Horário e Casa.
8. **Como chegar**: endereço, horário, contato, mapa e botão do Google Maps.

No celular, uma barra fixa mostra "Matricular a partir de R$ 139,90/mês" e o WhatsApp. No desktop, o botão do WhatsApp flutua no canto.

## Planos

| Plano | Valor | Regra |
|---|---|---|
| Mensal | R$ 169,90/mês | Sem fidelidade. Cancela quando quiser e usa o saldo de dias até o fim do ciclo. |
| Anual | R$ 139,90/mês | Contrato de 12 meses. Cancelamento com multa de 10% do saldo restante. |

- **Pagamento:** Pix automático ou cartão de crédito recorrente. Na recepção também vale dinheiro, débito e crédito.
- **Depois das 400 vagas:** a gestão decide se abre vaga nova. Se não abrir, lista de espera por ordem de cadastro.

Os números e o texto das dúvidas ficam em [`src/lib/site.ts`](src/lib/site.ts). Mudou preço, horário ou FAQ: edite esse arquivo.

## Como a matrícula funciona

O formulário pede plano, nome, WhatsApp, e-mail, cidade e bairro. No envio, monta uma mensagem e abre:

`https://api.whatsapp.com/send?phone=5512982256204`

Nada é gravado no servidor. A confirmação só aparece no navegador de quem enviou e lembra a pessoa de tocar em enviar no WhatsApp.

Passos que a página descreve para o visitante:

1. Você envia seus dados pelo WhatsApp
2. A recepção confirma o plano e tira dúvidas
3. Você paga e começa a treinar

## Stack

- [React 19](https://react.dev/) e [TanStack Start](https://tanstack.com/start) / TanStack Router
- [Vite](https://vitejs.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/) para ícones
- TypeScript
- Fontes: **Big Shoulders Display** nos títulos e **Archivo** no texto, servidas pelo próprio site via `@fontsource` (sem Google Fonts)

A página pública não usa login nem banco. O repositório traz a infraestrutura de auth e Postgres do template (Better Auth, Kysely, `migrations/`), mas a landing não liga isso. Visitante não cria conta.

## Marca

Paleta da interface, em [`src/styles.css`](src/styles.css):

| Token | Cor | Uso |
|---|---|---|
| `--color-fogo` | `#e85d12` | Laranja da fachada: topo e destaques |
| `--color-grafite` | `#232323` | Faixas escuras, botões, rodapé |
| `--color-concreto` | `#e6e4e1` | Fundo |
| `--color-papel` | `#ffffff` | Cartões e seções claras |
| `--color-fg` | `#1b1b1b` | Texto |
| `--color-muted` | `#5f5c58` | Texto secundário |
| `--color-wa` | `#1f8f4e` | Botão do WhatsApp |

Identidade visual:

- Logo circular da chama: [`public/fireup/logo.png`](public/fireup/logo.png)
- Favicon (chama em anel laranja): [`public/favicon.svg`](public/favicon.svg)
- Card de compartilhamento 1200×630: [`public/og.jpg`](public/og.jpg)
- Título do card: `Academia Fire Up`, em [`src/lib/og/site.json`](src/lib/og/site.json)

Fotos da casa, servidas em `/fireup/`:

- `fachada.jpg`
- `recepcao.jpg`
- `banheiros.jpg`
- `sala-kids.jpg`
- `vestiario.jpg`

## Estrutura

```text
src/routes/index.tsx        página inicial
src/routes/__root.tsx       documento, título e meta
src/components/landing.tsx  a landing inteira
src/lib/site.ts             preços, planos, FAQ, endereço, horário
src/lib/utils.ts            real brasileiro e link do WhatsApp
src/styles.css              tokens de cor e tipografia
public/fireup/              fotos e logo
public/og.jpg               imagem de compartilhamento
public/favicon.svg          ícone da aba
```

`scripts/`, `server/` e `src/lib/auth` são suporte do template (preview, PWA, checagens). A experiência do visitante está em `landing.tsx` e `site.ts`.

## Como rodar

Requisitos: Node 22.

```bash
npm install
npm run dev
```

O dev sobe em `http://127.0.0.1:8080` (o script escuta em `0.0.0.0:8080`).

Outros comandos:

| Comando | O que faz |
|---|---|
| `npm run build` | Build de produção (Vite) e migrações |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run test` | Testes dos scripts e da infra de auth |
| `npm run preview` | Serve o build |

O que **não** entra no Git (veja [`.gitignore`](.gitignore)): `node_modules`, pasta de build `.vercel`, capturas de tela e artefatos locais.

## Deploy

### GitHub Pages

Endereço: https://matheusmathias365.github.io/fireup/

O workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) roda a cada push no `main`: instala, checa tipos, gera a página estática com `npm run build:pages` (pré-renderização do TanStack Start com base `/fireup/`) e publica `dist/client`.

Configuração única no GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Sem isso, o Pages continua mostrando este README.

No Pages a página é só estática: o selo do Grok, o manifest de PWA e qualquer rota de servidor não existem lá. Arquivos de `public/` devem ser referenciados com `asset()` (`src/lib/utils.ts`), que acrescenta o prefixo certo.

### Vercel

O app é um TanStack Start pensado para a Vercel. Identidade de compartilhamento (`og:title`, `og:image`) é injetada a partir de `src/lib/og/site.json` e de `public/og.jpg` no momento do build. Um card novo só aparece no link publicado depois do próximo deploy.

Não há `.env` no repositório. Credenciais de banco e de auth, se um dia forem usadas, entram pelo ambiente da hospedagem — não commitar segredo.
