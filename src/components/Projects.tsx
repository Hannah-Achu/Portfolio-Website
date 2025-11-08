import { ExternalLink, Github } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  image: string;
}

const Projects = () => {
  const projects: Project[] = [
    {
      title: 'Task-Dashboard',
      description: 'a Simple to do task dashboard',
      tech: [ 'TypeScript', 'TailwindCSS','CSS','Javascript'],
      github: 'https://github.com/Hannah-Achu/task-dashboard.git',
      demo: 'http://task-dashboard-lvk6.vercel.app',
      image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Brake-Mate',
      description: 'imple engineering web app that helps you calculate braking performance for a vehicle based on physical parameters — useful for student projects like SAE BAJA',
      tech: ['JavaScript', 'TailwindCSS', 'CSS','TypeScript'],
      github: 'https://github.com/Hannah-Achu/Brake-Mate.git',
      image: 'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Smart-Handwritten-Digits-Recognition-Model',
      description: 'build a model capable of identifying handwritten digits (0–9) from images',

      tech: ['Jupyter Notebook','Python'],
      demo: 'https://github.com/Hannah-Achu/Smart-Handwritten-Digits-Recognition-Model..git',
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Code a Pokollam',
      description: "An interactive web app to design traditional Onam Pookkalams using customizable flower patterns. Built with React and CSS to blend culture and creativity.",

      tech: ['JavaScript', 'TailwindCSS', 'CSS','TypeScript'],
      demo: 'https://pookolam-designer-87cd.vercel.app/',
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 text-center">
          Projects
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-3">
                  {project.title}
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors"
                    >
                      <Github size={20} />
                      <span className="text-sm font-medium">Code</span>
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-slate-600 hover:text-blue-600 transition-colors"
                    >
                      <ExternalLink size={20} />
                      <span className="text-sm font-medium">Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
