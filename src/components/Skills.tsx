import { Code2, Database, Layout, Terminal } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: <Code2 size={32} />,
      title: 'Frontend',
      skills: ['React', 'JavaScript', 'TypeScript', 'HTML/CSS', 'TailwindCSS']
    },
    {
      icon: <Terminal size={32} />,
      title: 'Backend',
      skills: ['Node.js', 'Flask','Django']
    },
    {
      icon: <Database size={32} />,
      title: 'Database',
      skills: ['Supabase', 'MySql']
    },
    {
      icon: <Layout size={32} />,
      title: 'Tools & Others',
      skills: ['Git', 'GitHub', 'Vite', 'VS Code', 'Vercel']
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 text-center">
          Skills & Tech Stack
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="bg-blue-600 text-white w-16 h-16 rounded-lg flex items-center justify-center mb-4">
                {category.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-4">
                {category.title}
              </h3>
              <ul className="space-y-2">
                {category.skills.map((skill, i) => (
                  <li
                    key={i}
                    className="text-slate-600 flex items-center gap-2"
                  >
                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
