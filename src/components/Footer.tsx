import { site } from '../data'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-12 py-6 border-t border-slate-800 text-sm text-slate-500 flex items-center justify-between">
      <div>© {year} {site.name}</div>
      <div>Built with ❤️ • React + Vite</div>
    </footer>
  )
}
