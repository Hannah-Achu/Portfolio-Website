import { Briefcase, Users, Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      organization: 'SAE CUSAT',
      role: 'Event Team Member',
      period: '2025 - Present',
      description: 'Contributing to technical projects and participating in automotive engineering initiatives.'
    },
    {
      organization: 'TEDxCUSAT',
      role: 'Production Committee',
      period: '2025 - Present',
      description: 'Helping organize and coordinate TEDx events, managing logistics and technical aspects.'
    },
    {
      organization: 'Astron Endurance - Cusat Student EV team ',
      role: 'Intern in Braking team',
      period: '2025 - Present',
      description: 'Participating in automotive engineering initiatives and trying to make a collaboration with hardware and software enhancing my skills.'
    },
     {
      organization: 'Keltron Cooperation  ',
      role: 'Internship - Full Stack Web Development using Django',
      period: '1st June - 8th June 2025',
      description: " Worked on developing and maintaining web applications using Django, Python, and SQL. Learned backend logic, data handling, and deployment of scalable web systems.",
    }
  ];

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 text-center">
          Experience & Involvement
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-blue-600"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div className="flex items-center gap-3 mb-2 md:mb-0">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Briefcase className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">
                      {exp.organization}
                    </h3>
                    <div className="flex items-center gap-2 text-slate-600">
                      <Users size={16} />
                      <span className="text-sm font-medium">{exp.role}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-slate-500">
                  <Calendar size={16} />
                  <span className="text-sm">{exp.period}</span>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
