import { skills } from '../data/portfolio'
import { SectionTitle } from './About'

const categoryColors = {
  Frontend: 'from-violet-600 to-purple-600',
  Backend: 'from-cyan-600 to-teal-600',
  Database: 'from-pink-600 to-rose-600',
  Tools: 'from-amber-600 to-orange-600',
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="02" title="Kỹ năng" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {skills.map(({ category, items }) => (
            <div key={category} className="glass rounded-2xl p-6 hover:bg-white/10 transition-colors duration-300 group">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${categoryColors[category]} mb-4 flex items-center justify-center text-lg shadow-lg`}>
                {category === 'Frontend' ? '🎨' : category === 'Backend' ? '⚙️' : category === 'Database' ? '🗄️' : '🔧'}
              </div>
              <h3 className="font-bold text-white mb-3 group-hover:gradient-text transition-all">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map(item => (
                  <span key={item} className="text-xs bg-white/5 border border-white/10 text-gray-400 px-2 py-1 rounded-md hover:text-white transition-colors">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
