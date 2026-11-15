import { todosOsTrabalhos, tituloTrabalhos, trabalhos } from '../data/site'

/** Telinhas na mesma linguagem da janela principal, agora com o facho
 *  azul-gelo (`.luz-gelo`), cada uma linkando para um site publicado.
 *  A última telinha leva para a lista completa no portfólio. */
export default function Trabalhos() {
  return (
    <section aria-labelledby="titulo-trabalhos" className="w-full max-w-[26rem]">
      <h2
        id="titulo-trabalhos"
        lang="en"
        className="neon-azul mb-3 font-neon text-xl"
      >
        {tituloTrabalhos}
      </h2>

      <div className="grid grid-cols-2 gap-3">
        {trabalhos.map((trabalho) => (
          <a
            key={trabalho.host}
            href={trabalho.url}
            target="_blank"
            rel="noopener noreferrer"
            className="moldura-luz luz-gelo giro-lento group block"
          >
            <div className="h-full overflow-hidden rounded-[17px] bg-vidro/95 transition-colors duration-300 group-hover:bg-azul-fundo/60">
              <div className="flex items-center gap-1.5 border-b border-azul/15 bg-azul/[0.06] px-3 py-1.5">
                <span className="flex gap-1" aria-hidden>
                  <i className="size-1.5 rounded-full bg-fraco/70" />
                  <i className="size-1.5 rounded-full bg-fraco/70" />
                  <i className="size-1.5 rounded-full bg-azul-claro/80" />
                </span>
                <span className="ml-0.5 truncate font-mono text-[0.6rem] text-suave">
                  {trabalho.host}
                </span>
              </div>

              <div className="px-3 py-3">
                <p className="font-marca text-[0.95rem] font-bold italic leading-tight tracking-[-0.02em] text-titulo">
                  {trabalho.nome}
                </p>
                <p className="mt-1 text-[0.72rem] leading-snug text-suave">
                  {trabalho.descricao}
                </p>
                <p className="mt-2.5 font-mono text-[0.65rem] text-azul-claro/70 transition-colors group-hover:text-ciano">
                  visitar ↗
                </p>
              </div>
            </div>
          </a>
        ))}

        <a
          href={todosOsTrabalhos.url}
          className="group flex flex-col justify-between rounded-[18px] border border-dashed border-azul/35 bg-azul/[0.04] px-3 py-3 transition duration-300 ease-suave hover:border-azul-claro/70 hover:bg-azul/[0.1]"
        >
          <span className="truncate font-mono text-[0.6rem] text-suave">
            {todosOsTrabalhos.host}
          </span>
          <span>
            <span className="block font-marca text-[0.95rem] font-bold italic leading-tight tracking-[-0.02em] text-azul-claro transition-colors group-hover:text-ciano">
              {todosOsTrabalhos.rotulo} →
            </span>
            <span className="mt-1 block text-[0.72rem] leading-snug text-suave">
              {todosOsTrabalhos.descricao}
            </span>
          </span>
        </a>
      </div>
    </section>
  )
}
