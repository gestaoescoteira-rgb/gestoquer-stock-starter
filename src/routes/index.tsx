import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  CheckCircle2,
  Code2,
  Database,
  GitBranch,
  ShieldAlert,
} from "lucide-react";

import { demoTenant, demoTenantContext } from "@/domain/tenant/demo-tenant";
import { listForTenant } from "@/domain/tenant/tenant-scope";

const demoTenants = listForTenant(
  [demoTenant],
  demoTenantContext,
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GESTOQUE | Fundação da plataforma" },
      {
        name: "description",
        content:
          "Ambiente de desenvolvimento do GESTOQUE — fundação multi-tenant em construção.",
      },
      { property: "og:title", content: "GESTOQUE | Fundação da plataforma" },
      {
        property: "og:description",
        content: "Ambiente de desenvolvimento do GESTOQUE.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const activeTenant = demoTenants[0];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Building2 className="size-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-lg font-semibold tracking-tight">GESTOQUE</p>
              <p className="text-xs text-muted-foreground">
                Plataforma de gestão escoteira
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="size-2 rounded-full bg-emerald-500" />
            Ambiente de desenvolvimento
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-medium text-primary">
              F1 · Fundação da Plataforma
            </p>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Fundação multi-tenant
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Primeira fatia técnica da fundação: contexto organizacional e
              isolamento lógico dos dados simulados.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium">
            <Code2 className="size-3.5" aria-hidden="true" />
            Construção inicial
          </span>
        </div>

        <section
          aria-labelledby="simulation-heading"
          className="mb-6 rounded-2xl border border-amber-300/60 bg-amber-50/70 p-4 text-amber-950 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100 sm:p-5"
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <div>
              <h2 id="simulation-heading" className="font-semibold">
                Ambiente exclusivamente simulado
              </h2>
              <p className="mt-1 text-sm leading-6">
                Esta entrega utiliza dados fictícios em memória. Ainda não há
                autenticação, autorização real, persistência ou isolamento
                aplicado por um backend. Não utilize informações pessoais ou
                dados reais neste ambiente.
              </p>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.85fr)]">
          <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Building2 className="size-4" aria-hidden="true" />
              Contexto organizacional ativo
            </div>

            {activeTenant ? (
              <>
                <h2 className="mt-5 text-2xl font-semibold tracking-tight">
                  {activeTenant.name}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Identificador fictício:{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                    {activeTenant.id}
                  </code>
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    Tenant de demonstração
                  </span>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    Contexto em memória
                  </span>
                </div>
              </>
            ) : (
              <p className="mt-5 text-sm text-muted-foreground">
                Nenhum Tenant de demonstração está configurado.
              </p>
            )}

            <div className="mt-8 border-t border-border pt-5">
              <div className="flex items-start gap-3">
                <Database
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold">
                    Fonte dos dados desta tela
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    Fixture local de demonstração. Nenhum banco de dados ou
                    serviço externo é consultado.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7">
            <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <GitBranch className="size-4" aria-hidden="true" />
              Entrega técnica
            </div>
            <h2 className="mt-5 text-xl font-semibold tracking-tight">
              F1.1 — Multi-tenancy
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Estrutura inicial de identificação de Tenant e exigência explícita
              de contexto nas consultas simuladas.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-2.5 text-sm">
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                Identificador de Tenant tipado e opaco.
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                Contexto obrigatório para consultas simuladas.
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                Testes de escopo entre Tenants e ausência de contexto.
              </li>
            </ul>

            <div className="mt-6 rounded-xl bg-muted/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Limite desta entrega
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                O filtro em memória é apenas uma simulação de comportamento.
                Ele não substitui controles de autorização e isolamento na
                camada de servidor e dados, que serão especificados antes da
                integração real.
              </p>
            </div>
          </section>
        </div>

        <footer className="mt-8 border-t border-border pt-5 text-xs leading-5 text-muted-foreground">
          GESTOQUE · F1 autorizada por DEC-F0-003 · Dados demonstrativos ·
          Nenhuma publicação em Produção foi realizada por esta entrega.
        </footer>
      </div>
    </main>
  );
}
