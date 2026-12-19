import { ProjectCard } from '../ui/ProjectCard'

export const ProjectsSection = () => {
  const projects = [
    {
      title: 'Plants Website',
      description: 'Flagship responsive landing page with modular architecture, Swiper carousel, and smooth IntersectionObserver animations.',
      tags: ['Vite', 'TailwindCSS', 'Modular JS'],
      demo: 'https://khusniddin-plants-website.vercel.app',
      github: 'https://github.com/KhusniddinIskandarov/plants-website'
    },
    {
      title: 'Awesome Frontend Quiz',
      description: 'Interactive quiz app with HTML, CSS, JavaScript & Accessibility tracks, dark/light theme, and toast feedback.',
      tags: ['React', 'React Router', 'Vite'],
      demo: 'https://awesome-frontend-quiz-using-react.vercel.app',
      github: 'https://github.com/KhusniddinIskandarov/Awesome-Frontend-Quiz-using-React'
    },
    {
      title: 'CRUD Todo List',
      description: 'Full Create, Read, Update, Delete task manager with live clock, validation, and LocalStorage persistence.',
      tags: ['JavaScript', 'LocalStorage', 'Bootstrap'],
      demo: 'https://crud-todo-list-in-js.vercel.app',
      github: 'https://github.com/KhusniddinIskandarov/CRUD-Todo-LIST-in-JS'
    },
    {
      title: 'Weather App',
      description: 'Real-time weather lookup consuming the OpenWeather REST API with dynamic icons and temperature display.',
      tags: ['JavaScript', 'REST API', 'Async/Await'],
      demo: 'https://khusniddin-iskandarov-weather.vercel.app',
      github: 'https://github.com/KhusniddinIskandarov/Khusniddin-Iskandarov-Weather'
    },
    {
      title: 'Random User Generator',
      description: 'Fetches random user profiles with live name search, dark/light mode, and card deletion controls.',
      tags: ['JavaScript', 'Fetch API', 'CSS'],
      demo: 'https://random-user-generator-in-js.vercel.app',
      github: 'https://github.com/KhusniddinIskandarov/RANDOM-USER-GENERATOR-in-JS'
    },
    {
      title: 'My Articles (React)',
      description: 'Multi-view article reader using React Router DOM nested layouts, dynamic routes, and breadcrumbs.',
      tags: ['React', 'React Router', 'Vite'],
      demo: 'https://my-articles-react.vercel.app',
      github: 'https://github.com/KhusniddinIskandarov/A-project-made-in-React-using-React-Router-DOM-My-Articles'
    },
    {
      title: 'NATO Homepage',
      description: 'Complex multi-section homepage built with structured SASS partials, semantic HTML, and JavaScript.',
      tags: ['SASS', 'HTML5', 'JavaScript'],
      demo: 'https://nato-homepage-websayt-in-sass-html.vercel.app',
      github: 'https://github.com/KhusniddinIskandarov/NATO-Homepage-websayt-in-SASS-HTML-JavaScript'
    },
    {
      title: 'Disney (8 Pages)',
      description: 'Multi-page entertainment website with 8 linked views, responsive layout, and custom styling.',
      tags: ['HTML5', 'CSS3', 'Multi-page'],
      demo: 'https://disney-8-pages-css.vercel.app',
      github: 'https://github.com/KhusniddinIskandarov/css__portfolio-3'
    },
    {
      title: 'Glozzom (6 Pages)',
      description: 'Multi-page business website built with Bootstrap 5 featuring Home, About, Services, Blog, and Contact.',
      tags: ['Bootstrap', 'HTML5', 'Multi-page'],
      demo: 'https://glozzom-6-pages.vercel.app',
      github: 'https://github.com/KhusniddinIskandarov/Glozzom-is-a-beautiful-website-with-6-pages.'
    }
  ]

  return `
    <section id="projects" class="py-20 bg-slate-50">
      <div class="container mx-auto px-6">
        <h2 class="text-4xl font-bold mb-4 text-center text-slate-900">Featured Projects</h2>
        <p class="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          A curated selection from 33+ live projects deployed on Vercel.
          Explore more on <a href="https://github.com/KhusniddinIskandarov" target="_blank" rel="noopener noreferrer" class="text-blue-600 font-medium hover:underline">GitHub</a>.
        </p>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${projects.map((p) => ProjectCard(p)).join('')}
        </div>
      </div>
    </section>
  `
}
