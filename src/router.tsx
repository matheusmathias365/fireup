import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  return createRouter({
    routeTree,
    defaultErrorComponent: AppErrorComponent,
    // "/" na Vercel; "/fireup/" no GitHub Pages (definido pelo `base` do Vite).
    basepath: import.meta.env.BASE_URL,
  });
}
