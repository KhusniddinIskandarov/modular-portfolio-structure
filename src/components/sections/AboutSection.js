export const AboutSection = () => {
  const skills = [
    'HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'React Router',
    'TailwindCSS', 'SASS / SCSS', 'Bootstrap', 'Vite', 'REST API',
    'Git & GitHub', 'ESLint & Prettier', 'Vercel', 'Netlify'
  ]

  return `
    <section id="about" class="py-20 bg-white">
      <div class="container mx-auto px-6">
        <h2 class="text-4xl font-bold mb-10 text-center text-slate-900">
          About Me
        </h2>

        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div class="space-y-5">
            <p class="text-gray-600 leading-relaxed text-lg">
              I focus on building scalable, maintainable frontend architectures
              with clean modular code, reusable components, and disciplined Git workflows.
            </p>
            <p class="text-gray-600 leading-relaxed">
              Experienced in modern Vite-based tooling (ESLint, Prettier, Husky,
              lint-staged), REST API integration, and deploying live applications to Vercel.
            </p>
            <div class="flex flex-wrap gap-2 pt-2">
              ${skills
                .map(
                  (skill) =>
                    `<span class="px-3 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-full border border-blue-100">${skill}</span>`
                )
                .join('')}
            </div>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div class="p-6 rounded-xl bg-slate-50 border border-slate-100 text-center">
              <div class="text-3xl font-bold text-blue-600">3+</div>
              <div class="text-sm text-gray-600 mt-1">Years Building Projects</div>
            </div>
            <div class="p-6 rounded-xl bg-slate-50 border border-slate-100 text-center">
              <div class="text-3xl font-bold text-blue-600">33+</div>
              <div class="text-sm text-gray-600 mt-1">Live Vercel Deployments</div>
            </div>
            <div class="p-6 rounded-xl bg-slate-50 border border-slate-100 text-center">
              <div class="text-3xl font-bold text-blue-600">React</div>
              <div class="text-sm text-gray-600 mt-1">&amp; Modern JS (ES6+)</div>
            </div>
            <div class="p-6 rounded-xl bg-slate-50 border border-slate-100 text-center">
              <div class="text-3xl font-bold text-blue-600">Vite</div>
              <div class="text-sm text-gray-600 mt-1">Tailwind &amp; SASS</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}
