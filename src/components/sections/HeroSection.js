export const HeroSection = () => {
  return `
    <section id="home" class="min-h-screen flex items-center bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div class="container mx-auto px-6 py-24">
        <p class="text-blue-600 font-semibold mb-3 tracking-wide uppercase text-sm">
          Uzbekistan · Frontend Developer
        </p>
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-slate-900">
          Hi, I'm <span class="text-blue-600">Khusniddin Iskandarov</span>
        </h1>
        <p class="text-lg text-gray-600 mb-8 max-w-2xl leading-relaxed">
          Self-taught Frontend Developer with 3+ years of hands-on experience building
          responsive, modular, and production-ready web applications using React,
          JavaScript (ES6+), Vite, TailwindCSS, and SASS.
        </p>
        <div class="flex flex-wrap gap-4">
          <a href="#projects" class="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
            View My Projects
          </a>
          <a href="https://github.com/KhusniddinIskandarov" target="_blank" rel="noopener noreferrer" class="border border-slate-300 text-slate-800 px-6 py-3 rounded-lg font-medium hover:bg-slate-100 transition">
            GitHub Profile
          </a>
        </div>
      </div>
    </section>
  `
}
