import type { Dominio } from '../data/site'

/** Uma linha da lista de domínios. O domínio atual não vira link; os
 *  outros dois são links de verdade, com seta e destaque no hover. */
export default function LinhaDominio({ dominio }: { dominio: Dominio }) {
  const base =
    'group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 transition duration-300 ease-suave'

  const textos = (
    <span className="min-w-0">
      <span className="flex items-center gap-1.5 font-mono text-[0.9rem] text-titulo">
        <span className="truncate">{dominio.host}</span>
        {!dominio.atual && (
          <span
            aria-hidden
            className="text-azul-claro/60 transition duration-300 ease-suave group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ciano"
          >
            ↗
          </span>
        )}
      </span>
      <span className="mt-0.5 block truncate text-[0.78rem] text-suave">
        {dominio.descricao}
      </span>
    </span>
  )

  if (dominio.atual) {
    return (
      <div className={`${base} bg-azul/[0.07]`} aria-current="page">
        {textos}
        <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-wide text-suave">
          {dominio.estado}
        </span>
      </div>
    )
  }

  return (
    <a
      href={dominio.url}
      className={`${base} hover:bg-azul/[0.12] hover:translate-x-0.5 hover:shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-azul)_35%,transparent)]`}
    >
      {textos}
      <span className="shrink-0 rounded-full border border-azul/30 bg-azul/10 px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-wide text-azul-claro transition-colors duration-300 group-hover:border-azul-claro/60 group-hover:bg-azul/20 group-hover:text-ciano">
        {dominio.estado}
      </span>
    </a>
  )
}
