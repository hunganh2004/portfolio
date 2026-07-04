import { info } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="01" title="Giới thiệu" />

        <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
          {/* Visual */}
          <div className="relative flex justify-center">
            <div className="relative w-64 h-64">
              <div className="absolute inset-0 gradient-bg rounded-3xl rotate-6 opacity-30 blur-sm" />
              <div className="absolute inset-0 glass rounded-3xl flex items-center justify-center text-8xl font-black gradient-text">
                HA
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-gray-300 leading-relaxed text-lg mb-6 whitespace-pre-line">{info.about}</p>
            <div className="flex flex-wrap gap-3">
              {[
                { icon: '📍', text: info.location },
                { icon: '📧', text: info.email },
                { icon: '🎓', text: 'Fresh Graduate 2024' },
              ].map(({ icon, text }) => (
                <span key={text} className="glass px-4 py-2 rounded-full text-sm text-gray-300 flex items-center gap-2">
                  {icon} {text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SectionTitle({ label, title }) {
  return (
    <div className="flex items-center gap-4">
      <span className="text-violet-500/50 font-mono text-sm">{label}</span>
      <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
    </div>
  )
}
