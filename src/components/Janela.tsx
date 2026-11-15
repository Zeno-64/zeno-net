import Avatar from './Avatar'
import Digitando from './Digitando'
import LinhaDominio from './LinhaDominio'
import { dominios, redes, site } from '../data/site'

/** A janelinha central, com o facho de luz azul correndo na borda
 *  (a animação está em `.moldura-luz`, no index.css). */
export default function Janela() {
  return (
    <div className="moldura-luz w-full max-w-[26rem]">
      <div className="overflow-hidden rounded-[17px] bg-vidro/95 backdrop-blur-xl">
        {/* barra de título */}
        <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            <i className="size-2.5 rounded-full bg-fraco/70" />
            <i className="size-2.5 rounded-full bg-fraco/70" />
            <i className="size-2.5 rounded-full bg-azul/80" />
          </span>
          <span className="ml-1 font-mono text-[0.72rem] text-fraco">
            {site.nick}@web
          </span>
          {site.disponibilidade && (
            <span className="ml-auto flex items-center gap-1.5 font-mono text-[0.65rem] text-verde">
              <span className="relative flex size-1.5" aria-hidden>
                <span className="pulso absolute inset-0 rounded-full bg-verde" />
                <span className="relative size-1.5 rounded-full bg-verde" />
              </span>
              {site.disponibilidade}
            </span>
          )}
        </div>

        <div className="px-6 pb-6 pt-6">
          <div className="flex items-center gap-4">
            <Avatar />
            <div className="min-w-0">
              <h1 className="font-marca text-[2.1rem] font-bold italic leading-none tracking-[-0.02em] text-titulo">
                {site.titulo}
              </h1>
              <p className="mt-1 text-[0.82rem] text-texto">{site.papel}</p>
              <p className="mt-0.5 font-mono text-[0.68rem] text-fraco">
                {site.cidade}
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-1">
            <Digitando linhas={site.linhas} />
            <p className="font-mono text-[0.72rem] leading-relaxed text-suave">
              <span className="text-azul-claro">~/stack</span>{' '}
              {site.stack.map((item, i) => (
                <span key={item}>
                  {i > 0 && <span className="text-fraco"> · </span>}
                  {item}
                </span>
              ))}
            </p>
          </div>

          <div className="my-5 h-px bg-gradient-to-r from-transparent via-azul/25 to-transparent" />

          <nav aria-label="Meus domínios" className="-mx-1 flex flex-col gap-1">
            {dominios.map((dominio) => (
              <LinhaDominio key={dominio.host} dominio={dominio} />
            ))}
          </nav>

          {redes.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 border-t border-white/[0.06] pt-4">
              {redes.map((rede) => (
                <a
                  key={rede.nome}
                  href={rede.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[0.75rem] text-suave transition-colors hover:text-azul-claro"
                >
                  {rede.nome} <span aria-hidden>↗</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
