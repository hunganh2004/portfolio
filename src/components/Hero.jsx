import { info } from '../data/portfolio'

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-6">
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-600/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-600/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(124,58,237,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124,58,237,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative text-center max-w-4xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8 text-sm text-gray-300">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Đang tìm kiếm cơ hội mới
        </div>

        {/* Avatar placeholder */}
        <div className="w-28 h-28 mx-auto mb-8 rounded-full gradient-bg flex items-center justify-center text-4xl font-bold shadow-2xl shadow-violet-500/30">
          A
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 leading-tight">
          Xin chào, mình là{' '}
          <span className="gradient-text">{info.name}</span>
        </h1>

        <p className="text-xl md:text-2xl text-violet-400 font-medium mb-4">{info.role}</p>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">{info.tagline}</p>

        <div className="flex flex-wrap gap-4 justify-center">
          <a
            href="#projects"
            className="gradient-bg px-8 py-3 rounded-full font-semibold text-white shadow-lg shadow-violet-500/30 hover:shadow-violet-500/50 hover:scale-105 transition-all duration-200"
          >
            Xem dự án
          </a>
          <a
            href="#contact"
            className="glass px-8 py-3 rounded-full font-semibold text-white hover:bg-white/10 hover:scale-105 transition-all duration-200"
          >
            Liên hệ mình
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-xs">
        <span>Cuộn xuống</span>
        <div className="w-5 h-8 border border-gray-600 rounded-full flex justify-center pt-1">
          <div className="w-1 h-2 bg-violet-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
