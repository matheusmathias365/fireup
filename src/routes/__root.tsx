import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { asset } from "@/lib/utils";
import appCss from "../styles.css?url";

const APP_NAME = "Academia Fire Up";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Academia Fire Up, musculação na Praia do Arrastão, São Sebastião (SP). Aberta todos os dias, professor em todos os turnos. Planos a partir de R$ 139,90/mês.",
      },
      { name: "theme-color", content: "#e85d12" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: asset("/favicon.svg") },
      { rel: "stylesheet", href: appCss },
      // O manifest é gerado pelo servidor (Vercel); no GitHub Pages ele não existe.
      ...(import.meta.env.BASE_URL === "/" ? [{ rel: "manifest", href: "/__grok/manifest.webmanifest" }] : []),
      { rel: "apple-touch-icon", href: asset("/__grok/icon-180.png") },
    ],
  }),
  component: () => (
    <html lang="pt-BR" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-bg text-fg">
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
