export const ContactSection = () => {
  return `
    <section id="contact" class="py-20 bg-white">
      <div class="container mx-auto px-6 max-w-3xl text-center">
        <h2 class="text-4xl font-bold mb-4 text-slate-900">Contact Me</h2>
        <p class="text-gray-600 mb-10">
          Open to Frontend Developer roles, internships, and freelance collaborations.
        </p>
        <div class="grid sm:grid-cols-2 gap-4">
          <a href="mailto:kh.sh.iskandarov@gmail.com" class="p-5 rounded-xl border border-slate-200 hover:border-blue-500 hover:shadow-md transition text-left">
            <div class="text-xs font-semibold uppercase text-blue-600">Email</div>
            <div class="text-slate-900 font-medium mt-1">kh.sh.iskandarov@gmail.com</div>
          </a>
          <a href="https://t.me/khusniddiniskandarov" target="_blank" rel="noopener noreferrer" class="p-5 rounded-xl border border-slate-200 hover:border-blue-500 hover:shadow-md transition text-left">
            <div class="text-xs font-semibold uppercase text-blue-600">Telegram</div>
            <div class="text-slate-900 font-medium mt-1">@khusniddiniskandarov</div>
          </a>
          <a href="https://www.linkedin.com/in/khusniddiniskandarov" target="_blank" rel="noopener noreferrer" class="p-5 rounded-xl border border-slate-200 hover:border-blue-500 hover:shadow-md transition text-left">
            <div class="text-xs font-semibold uppercase text-blue-600">LinkedIn</div>
            <div class="text-slate-900 font-medium mt-1">in/khusniddiniskandarov</div>
          </a>
          <a href="https://github.com/KhusniddinIskandarov" target="_blank" rel="noopener noreferrer" class="p-5 rounded-xl border border-slate-200 hover:border-blue-500 hover:shadow-md transition text-left">
            <div class="text-xs font-semibold uppercase text-blue-600">GitHub</div>
            <div class="text-slate-900 font-medium mt-1">KhusniddinIskandarov</div>
          </a>
        </div>
      </div>
    </section>
  `
}
