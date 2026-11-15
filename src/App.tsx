import Agora from './components/Agora'
import Fundo from './components/Fundo'
import Janela from './components/Janela'
import Trabalhos from './components/Trabalhos'
import { site } from './data/site'

export default function App() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center gap-9 px-4 py-12">
      <Fundo />
      <Janela />
      <Trabalhos />
      <Agora />
      <footer className="font-mono text-[0.68rem] text-fraco">
        © {new Date().getFullYear()} {site.titulo} · {site.cidade}
      </footer>
    </main>
  )
}
