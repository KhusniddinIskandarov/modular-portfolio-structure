export const ProjectCard = ({ title, description, tags = [], demo, github }) => {
  return `
    <div class="bg-white border border-slate-100 shadow-sm rounded-xl p-6 hover:shadow-xl transition duration-300 flex flex-col justify-between">
      <div>
        <h3 class="text-xl font-bold text-slate-900 mb-2">${title}</h3>
        <p class="text-gray-600 text-sm leading-relaxed mb-4">${description}</p>
        <div class="flex flex-wrap gap-1.5 mb-5">
          ${tags
            .map(
              (tag) =>
                `<span class="px-2.5 py-0.5 text-xs font-medium bg-slate-100 text-slate-700 rounded-md">${tag}</span>`
            )
            .join('')}
        </div>
      </div>
      <div class="flex items-center gap-4 pt-3 border-t border-slate-100">
        <a href="${demo}" target="_blank" rel="noopener noreferrer" class="text-blue-600 text-sm font-semibold hover:underline">
          Live Demo →
        </a>
        <a href="${github}" target="_blank" rel="noopener noreferrer" class="text-slate-600 text-sm font-medium hover:text-slate-900 hover:underline">
          GitHub
        </a>
      </div>
    </div>
  `
}
