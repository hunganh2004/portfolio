import { education } from '../data/portfolio'
import { SectionTitle } from './About'

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle label="04" title="Học vấn" />

        <div className="mt-12 space-y-6">
          {education.map((edu) => (
            <div key={edu.degree} className="glass rounded-2xl p-8 flex flex-col sm:flex-row sm:items-center gap-6 hover:bg-white/10 transition-colors">
              <div className="w-16 h-16 gradient-bg rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 shadow-lg shadow-violet-500/20">
                🎓
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-xl text-white">{edu.degree}</h3>
                <p className="text-violet-400 font-medium mt-1">{edu.school}</p>
                <div className="flex flex-wrap gap-4 mt-3">
                  <span className="text-sm text-gray-400 flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {edu.year}
                  </span>
                  <span className="text-sm text-gray-400 flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    GPA: {edu.gpa}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
