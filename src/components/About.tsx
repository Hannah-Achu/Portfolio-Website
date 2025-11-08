import { User, Heart, Lightbulb, Target } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 text-center">
          About Me
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <User className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-slate-800 mb-2">Who I Am</h3>
                <p className="text-slate-600 leading-relaxed">
                  I'm a 2nd-year Computer Science student at CUSAT with a strong curiosity
                  for technology and how it can make everyday life better.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Lightbulb className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-slate-800 mb-2">What I Do</h3>
                <p className="text-slate-600 leading-relaxed">
                  I enjoy building web projects that combine creativity and functionality,
                  and I'm constantly exploring new tools and frameworks to sharpen my skills.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Heart className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-slate-800 mb-2">What I Love</h3>
                <p className="text-slate-600 leading-relaxed">
                  Beyond coding, I love being part of teams that bring ideas to life —
                  whether it's organizing events, contributing to technical communities,
                  or learning through collaboration.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Target className="text-blue-600" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-slate-800 mb-2">What's Next</h3>
                <p className="text-slate-600 leading-relaxed">
                  I'm currently learning more about full-stack web development and open to
                  opportunities where I can grow, create, and make an impact — from
                  internships to hackathons and campus projects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
