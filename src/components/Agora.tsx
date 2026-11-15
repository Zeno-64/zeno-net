import { agora } from '../data/site'

/** Bloco "Agora": o que está em andamento, no formato de saída de
 *  terminal. Conteúdo em `agora`, no site.ts. */
export default function Agora() {
  return (
    <section aria-labelledby="titulo-agora" className="w-full max-w-[26rem]">
      <h2 id="titulo-agora" className="neon-azul mb-3 font-neon text-xl">
        Agora
      </h2>

      <div className="rounded-[18px] border border-white/[0.07] bg-vidro/80 px-4 py-4">
        <p className="font-mono text-[0.72rem] text-fraco">
          <span className="text-azul-claro">$</span> cat agora.txt
        </p>
        <ul className="mt-2.5 space-y-1.5">
          {agora.map((item) => (
            <li
              key={item.texto}
              className="grid grid-cols-[5.2rem_1fr] items-baseline gap-2 text-[0.78rem] leading-snug"
            >
              <span className="font-mono text-[0.68rem] text-azul-claro">
                [{item.tag}]
              </span>
              <span className="text-texto">{item.texto}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
