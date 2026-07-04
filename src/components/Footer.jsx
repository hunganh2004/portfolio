import { info } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="py-8 text-center border-t border-white/5">
      <p className="text-gray-600 text-sm">
        © {new Date().getFullYear()} <span className="gradient-text font-medium">{info.name}</span>. Made with ❤️ using React & Tailwind.
      </p>
    </footer>
  )
}
