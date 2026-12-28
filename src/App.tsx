import { useReveal } from './useReveal'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { policies } from './content/legal'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { PolicyPage } from './pages/Policy'

export function normalisePath(path: string) {
  return path.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/(.)\/$/, '$1') || '/'
}

export function App({ path }: { path: string }) {
  const doc = policies.find((p) => p.path === path)
  useReveal(path)
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:p-3 focus:font-bold">Skip to content</a>
      <Header />
      <main id="main">{path === '/' ? <Home /> : doc ? <PolicyPage doc={doc} /> : <NotFound />}</main>
      <Footer />
    </>
  )
}
