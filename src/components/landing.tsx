import { useEffect, useState } from "react";
import {
  ADDRESS,
  CAPACITY,
  EMAIL,
  FAQ,
  FAQ_TAGS,
  FEATURES,
  HOURS,
  MAPS_URL,
  OPENING,
  PAYMENT,
  PHONE_DISPLAY,
  PLANS,
  SPACES,
  type PlanId,
} from "@/lib/site";
import { asset, brl, cn, waLink } from "@/lib/utils";

type FaqTag = (typeof FAQ_TAGS)[number] | "Todas";
type PlanChoice = PlanId | "indeciso";

const NAV = [
  ["#planos", "Planos"],
  ["#casa", "A casa"],
  ["#matricula", "Matrícula"],
  ["#duvidas", "Dúvidas"],
  ["#local", "Como chegar"],
] as const;

const LOWEST = Math.min(...PLANS.map((p) => p.price));
const WA_HELLO = "Olá, Fire Up! Quero informações sobre a matrícula.";

export function Landing() {
  const [plan, setPlan] = useState<PlanChoice>("anual");

  function choosePlan(id: PlanId) {
    setPlan(id);
    document.getElementById("matricula")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="relative min-h-svh overflow-x-clip bg-concreto pb-24 text-fg md:pb-0">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-grafite focus:px-3 focus:py-2 focus:text-on-dark"
      >
        Pular para o conteúdo
      </a>

      <SiteHeader />

      <main id="conteudo">
        <Hero />
        <OpenStatusBar />
        <Plans onChoose={choosePlan} />
        <House />
        <Gallery />
        <Enroll plan={plan} setPlan={setPlan} />
        <FaqBlock />
        <Location />
      </main>

      <footer className="on-dark bg-grafite text-on-dark-muted">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-5 py-10 text-sm">
          <div className="flex items-center gap-3">
            <img src={asset("/fireup/logo.png")} alt="" width={44} height={45} className="size-11" />
            <div>
              <p className="font-semibold text-on-dark">Academia Fire Up</p>
              <p>FIREUP ACADEMIA LTDA, CNPJ 66.666.125/0001-63</p>
            </div>
          </div>
          <p>© {new Date().getFullYear()} Academia Fire Up, São Sebastião, SP</p>
        </div>
      </footer>

      {/* Desktop: WhatsApp flutuante. Celular: barra fixa com matrícula e WhatsApp. */}
      <a
        href={waLink(WA_HELLO)}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-5 z-50 hidden size-14 place-items-center rounded-full bg-wa text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-transform duration-150 active:scale-95 md:grid"
        aria-label="Falar com a Fire Up no WhatsApp"
      >
        <WhatsAppIcon />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-papel/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <div className="flex gap-2">
          <a
            href="#matricula"
            className="flex h-12 flex-1 items-center justify-center rounded-full bg-grafite font-semibold text-on-dark"
          >
            Matricular a partir de {brl(LOWEST)}/mês
          </a>
          <a
            href={waLink(WA_HELLO)}
            target="_blank"
            rel="noopener noreferrer"
            className="grid size-12 place-items-center rounded-full bg-wa text-white"
            aria-label="Falar com a Fire Up no WhatsApp"
          >
            <WhatsAppIcon />
          </a>
        </div>
      </div>
    </div>
  );
}

function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-20 max-w-6xl items-center gap-4 px-5">
        <a href="#conteudo" className="flex items-center gap-2.5 text-black">
          <img src={asset("/fireup/logo.png")} alt="" width={40} height={41} className="size-10" />
          <span className="font-display text-2xl font-extrabold tracking-wide">Fire Up</span>
        </a>
        <nav aria-label="Principal" className="ml-auto hidden items-center gap-6 text-sm font-medium text-black lg:flex">
          {NAV.map(([href, label]) => (
            <a key={href} href={href} className="underline-offset-4 hover:underline">
              {label}
            </a>
          ))}
          <a
            href="#matricula"
            className="inline-flex h-11 items-center rounded-full bg-black px-5 font-semibold text-on-dark transition-transform duration-150 active:scale-[0.97]"
          >
            Fazer matrícula
          </a>
        </nav>
        <button
          type="button"
          className="ml-auto inline-flex h-11 items-center rounded-full border border-black/40 px-4 text-sm font-semibold text-black lg:hidden"
          aria-expanded={open}
          aria-controls="menu-celular"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </div>
      <nav
        id="menu-celular"
        aria-label="Principal"
        hidden={!open}
        className="on-dark mx-5 rounded-2xl bg-grafite p-2 shadow-[0_24px_48px_rgba(0,0,0,0.35)] lg:hidden"
      >
        {NAV.map(([href, label]) => (
          <a
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="flex min-h-12 items-center rounded-xl px-4 text-base font-medium text-on-dark hover:bg-grafite-2"
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="bg-fogo text-black" aria-labelledby="hero-title">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 pb-14 pt-28 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-end md:pb-20 md:pt-36">
        <div className="min-w-0">
          <h1 id="hero-title" className="text-[clamp(3.5rem,14vw,6.75rem)] uppercase [overflow-wrap:anywhere]">
            Musculação na Praia do Arrastão
          </h1>
          <p className="mt-6 max-w-[34ch] text-xl leading-snug">
            Aberta todos os dias. Professor na sala em todos os turnos, treino no app e sala kids para
            quem vem com criança.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="#matricula"
              className="inline-flex min-h-13 items-center rounded-full bg-black px-7 text-lg font-semibold text-on-dark transition-transform duration-150 active:scale-[0.97]"
            >
              Fazer matrícula
            </a>
            <a href="#planos" className="text-lg font-semibold underline underline-offset-4">
              Ver planos
            </a>
          </div>
          <Chevrons />
        </div>
        <figure className="relative">
          <img
            src={asset("/fireup/fachada.jpg")}
            alt="Fachada laranja da Academia Fire Up à noite, com vagas na frente"
            width={1447}
            height={1087}
            className="aspect-[4/5] w-full rounded-[28px] object-cover object-[30%_50%] shadow-[0_30px_60px_rgba(80,25,0,0.35)]"
          />
        </figure>
      </div>
    </section>
  );
}

function Chevrons() {
  return (
    <svg
      viewBox="0 0 260 40"
      className="mt-12 hidden h-8 w-auto md:block"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          className="chevron"
          style={{ animationDelay: `${300 + i * 110}ms` }}
          d={`M${8 + i * 52} 6 L${30 + i * 52} 20 L${8 + i * 52} 34`}
        />
      ))}
    </svg>
  );
}

/** "Aberta agora" pelo relógio de São Paulo. Feriados seguem o horário de fim de semana e não são detectados. */
function useOpenStatus() {
  const [status, setStatus] = useState<{ open: boolean; text: string } | null>(null);

  useEffect(() => {
    const compute = () => {
      const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Sao_Paulo",
        weekday: "short",
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23",
      }).formatToParts(new Date());
      const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
      const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
      const minutes = Number(get("hour")) * 60 + Number(get("minute"));
      const slot = day === 0 || day === 6 ? OPENING.weekend : OPENING.weekday;
      const fmt = (m: number) => `${Math.floor(m / 60)}h`;
      if (minutes >= slot.open && minutes < slot.close) {
        setStatus({ open: true, text: `Aberta agora. Fecha às ${fmt(slot.close)}.` });
      } else if (minutes < slot.open) {
        setStatus({ open: false, text: `Fechada agora. Abre hoje às ${fmt(slot.open)}.` });
      } else {
        const tomorrow = (day + 1) % 7;
        const next = tomorrow === 0 || tomorrow === 6 ? OPENING.weekend : OPENING.weekday;
        setStatus({ open: false, text: `Fechada agora. Abre amanhã às ${fmt(next.open)}.` });
      }
    };
    compute();
    const id = setInterval(compute, 60_000);
    return () => clearInterval(id);
  }, []);

  return status;
}

function OpenStatusBar() {
  const status = useOpenStatus();
  return (
    <section aria-label="Horário" className="on-dark bg-grafite text-on-dark">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 md:flex-row md:items-center md:gap-10">
        <p className="flex min-h-6 items-center gap-2.5 font-semibold" aria-live="polite">
          {status ? (
            <>
              <span
                className={cn("inline-block size-2.5 rounded-full", status.open ? "bg-[#5fd38a]" : "bg-on-dark-muted")}
                aria-hidden="true"
              />
              {status.text}
            </>
          ) : null}
        </p>
        <dl className="flex flex-col gap-1 text-sm text-on-dark-muted sm:flex-row sm:gap-8">
          {HOURS.map((h) => (
            <div key={h.when} className="flex gap-2">
              <dt>{h.when}</dt>
              <dd className="font-semibold text-on-dark">{h.time}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Plans({ onChoose }: { onChoose: (id: PlanId) => void }) {
  return (
    <section id="planos" aria-labelledby="planos-title" className="scroll-mt-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 id="planos-title" className="text-6xl uppercase md:text-7xl">
            Planos
          </h2>
          <p className="max-w-[46ch] text-muted">{PAYMENT}</p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-[28px] bg-line md:grid-cols-2">
          {PLANS.map((p) => (
            <article key={p.id} className="flex flex-col gap-5 bg-papel p-7 md:p-10">
              <h3 className="text-4xl uppercase">{p.name}</h3>
              <p className="font-display text-7xl font-extrabold tabular-nums leading-none">
                {brl(p.price)}
                <span className="ml-1 font-sans text-lg font-medium text-muted">{p.unit}</span>
              </p>
              <p className="max-w-[40ch] text-muted">{p.summary}</p>
              <button
                type="button"
                onClick={() => onChoose(p.id)}
                className={cn(
                  "mt-auto min-h-12 self-start rounded-full px-6 font-semibold transition-transform duration-150 active:scale-[0.97]",
                  p.id === "anual" ? "bg-fogo text-black hover:bg-fogo-deep" : "bg-grafite text-on-dark",
                )}
              >
                Matricular no {p.name.toLowerCase()}
              </button>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-[64ch] text-sm text-muted">
          Capacidade de {CAPACITY} matrículas, para quem treina não esperar aparelho. Quando as vagas acabam, entra
          lista de espera por ordem de cadastro.
        </p>
      </div>
    </section>
  );
}

function House() {
  return (
    <section id="casa" aria-labelledby="casa-title" className="scroll-mt-4 bg-papel py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:items-center">
        <div>
          <h2 id="casa-title" className="text-6xl uppercase md:text-7xl">
            A casa
          </h2>
          <p className="mt-5 max-w-[46ch] text-lg text-muted">
            Academia própria na Praia do Arrastão, com circulação clara e recepção na entrada. Você chega,
            passa a catraca e treina.
          </p>
          <ul className="mt-8 border-t border-line">
            {FEATURES.map((f) => (
              <li key={f} className="border-b border-line py-3.5 text-lg">
                {f}
              </li>
            ))}
          </ul>
        </div>
        <img
          src={asset("/fireup/recepcao.jpg")}
          alt="Recepção da Fire Up, com balcão iluminado, catraca e setas de neon na parede"
          width={1402}
          height={1122}
          loading="lazy"
          className="aspect-[4/5] w-full rounded-[28px] object-cover"
        />
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="espacos" aria-labelledby="espacos-title" className="scroll-mt-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="espacos-title" className="text-6xl uppercase md:text-7xl">
          Espaços
        </h2>
      </div>
      <ul
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:thin] md:px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))]"
        aria-label="Fotos da academia. Role para o lado para ver mais."
        tabIndex={0}
      >
        {SPACES.map((s) => (
          <li key={s.title} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[34%]">
            <figure>
              <img
                src={asset(s.src)}
                alt={s.title}
                width={1447}
                height={1087}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[20px] object-cover"
              />
              <figcaption className="mt-3">
                <span className="block font-semibold">{s.title}</span>
                <span className="text-sm text-muted">{s.copy}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Enroll({ plan, setPlan }: { plan: PlanChoice; setPlan: (p: PlanChoice) => void }) {
  const [sent, setSent] = useState(false);

  return (
    <section id="matricula" aria-labelledby="matricula-title" className="on-dark scroll-mt-4 bg-grafite py-20 text-on-dark md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <h2 id="matricula-title" className="text-6xl uppercase md:text-7xl">
            Matrícula
          </h2>
          <p className="mt-5 max-w-[40ch] text-lg text-on-dark-muted">
            Preencha os dados e o WhatsApp abre com a mensagem pronta para a recepção. É só enviar.
          </p>
          <ol className="mt-10 space-y-5">
            {[
              "Você envia seus dados pelo WhatsApp",
              "A recepção confirma o plano e tira dúvidas",
              "Você paga e começa a treinar",
            ].map((step, i) => (
              <li key={step} className="flex items-baseline gap-4">
                <span className="font-display text-4xl font-extrabold leading-none text-fogo tabular-nums">
                  {i + 1}
                </span>
                <span className="text-lg">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <form
          className="grid gap-5 rounded-[28px] bg-papel p-6 text-fg md:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            const d = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>;
            const chosen = PLANS.find((p) => p.id === d.plano);
            const planLabel = chosen ? `${chosen.name} (${brl(chosen.price)}${chosen.unit})` : "Ainda não sei, quero orientação";
            const text = [
              "Olá, Fire Up! Quero fazer minha matrícula.",
              `Nome: ${d.nome}`,
              `E-mail: ${d.email}`,
              `WhatsApp: ${d.whatsapp}`,
              `Cidade: ${d.cidade}`,
              `Bairro: ${d.bairro}`,
              `Plano: ${planLabel}`,
            ].join("\n");
            setSent(true);
            window.open(waLink(text), "_blank", "noopener,noreferrer");
          }}
        >
          <fieldset className="grid gap-2">
            <legend className="mb-2 text-sm font-semibold">Plano</legend>
            <div className="flex flex-wrap gap-2">
              {[
                ...[...PLANS].reverse().map((p) => [p.id, `${p.name}, ${brl(p.price)}${p.unit}`] as const),
                ["indeciso", "Ainda não sei"] as const,
              ].map(([value, label]) => (
                <label
                  key={value}
                  className={cn(
                    "relative inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition-colors duration-150",
                    plan === value ? "border-grafite bg-grafite text-on-dark" : "border-line hover:border-muted",
                    "has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-grafite",
                  )}
                >
                  <input
                    type="radio"
                    name="plano"
                    value={value}
                    checked={plan === value}
                    onChange={() => setPlan(value)}
                    className="absolute inset-0 cursor-pointer opacity-0"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <Field name="nome" label="Nome completo" autoComplete="name" />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="whatsapp" label="WhatsApp" type="tel" placeholder="(12) 9 0000-0000" autoComplete="tel" />
            <Field name="email" label="E-mail" type="email" autoComplete="email" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="cidade" label="Cidade" placeholder="São Sebastião" autoComplete="address-level2" />
            <Field name="bairro" label="Bairro" placeholder="Praia do Arrastão" />
          </div>
          <button
            type="submit"
            className="mt-1 h-13 min-h-12 rounded-full bg-fogo text-lg font-semibold text-black transition-transform duration-150 hover:bg-fogo-deep active:scale-[0.98]"
          >
            Abrir matrícula no WhatsApp
          </button>
          <p className="min-h-5 text-sm font-medium text-ok" role="status">
            {sent ? "A mensagem abriu no WhatsApp. Confira os dados e toque em enviar." : ""}
          </p>
          <p className="text-xs text-muted">
            Seus dados não ficam salvos no site. Eles vão só na mensagem que você envia para a Academia Fire Up.
          </p>
        </form>
      </div>
    </section>
  );
}

function FaqBlock() {
  const [tag, setTag] = useState<FaqTag>("Todas");
  const items = tag === "Todas" ? FAQ : FAQ.filter((item) => item.tag === tag);

  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="scroll-mt-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="duvidas-title" className="text-6xl uppercase md:text-7xl">
          Dúvidas
        </h2>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar dúvidas por assunto">
          {(["Todas", ...FAQ_TAGS] as const).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={tag === item}
              onClick={() => setTag(item)}
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors duration-150",
                tag === item ? "border-grafite bg-grafite text-on-dark" : "border-line hover:border-muted",
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="mt-8 max-w-3xl border-t border-line">
          {items.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="font-display text-3xl font-extrabold leading-none text-fogo transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-5 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="local" aria-labelledby="local-title" className="scroll-mt-4 bg-papel py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-2">
        <div>
          <h2 id="local-title" className="text-6xl uppercase md:text-7xl">
            Como chegar
          </h2>
          <dl className="mt-8 grid gap-6">
            <div>
              <dt className="text-sm font-semibold">Endereço</dt>
              <dd className="mt-1 max-w-[36ch] text-lg">{ADDRESS}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold">Horário</dt>
              {HOURS.map((h) => (
                <dd key={h.when} className="mt-1 text-lg">
                  {h.when}: {h.time}
                </dd>
              ))}
            </div>
            <div>
              <dt className="text-sm font-semibold">Atendimento</dt>
              <dd className="mt-1 text-lg">
                WhatsApp {PHONE_DISPLAY}
              </dd>
              <dd className="text-lg">
                <a className="underline underline-offset-4" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="inline-flex min-h-12 items-center rounded-full bg-grafite px-6 font-semibold text-on-dark"
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir no Google Maps
            </a>
            <a
              className="inline-flex min-h-12 items-center rounded-full border border-grafite px-6 font-semibold"
              href={waLink(WA_HELLO)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
        <div className="overflow-hidden rounded-[28px] border border-line">
          <iframe
            title="Mapa com a localização da Academia Fire Up"
            className="h-80 w-full md:h-full md:min-h-[26rem]"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            src="https://maps.google.com/maps?q=Rodovia%20Doutor%20Manoel%20Hipolito%20do%20Rego%201927%20Sao%20Sebastiao&z=16&output=embed"
          />
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
  autoComplete,
}: {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-semibold">
      {label}
      <input
        required
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        maxLength={120}
        className="min-h-12 w-full min-w-0 rounded-xl border border-line bg-concreto/40 px-4 text-base font-normal outline-none transition-[border-color,box-shadow] duration-150 focus:border-grafite focus:ring-2 focus:ring-grafite/20"
      />
    </label>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden="true">
      <path d="M20.5 3.5A11 11 0 0 0 2.1 17.8L1 23l5.3-1.4A11 11 0 0 0 20.5 3.5zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-3.2.8.9-3.1-.2-.3A9 9 0 1 1 12 20.5z" />
    </svg>
  );
}
