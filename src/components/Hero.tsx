import { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'Computer Science Student & Web Developer';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6">
          <h1 className="text-5xl md:text-7xl font-bold text-slate-800 mb-4">
            Hi, I'm <span className="text-blue-600">Hannah</span>
          </h1>
          <div className="h-12 md:h-16">
            <p className="text-xl md:text-2xl text-slate-600 font-medium">
              {displayText}
              <span className="animate-pulse">|</span>
            </p>
          </div>
        </div>

        <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
          2nd-year CS student at CUSAT passionate about building creative web solutions
          and exploring new technologies. Always learning, collaborating, and creating impact.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <button
            onClick={scrollToContact}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 font-medium shadow-lg"
          >
            Get In Touch
          </button>
          <a
            href="#projects"
            className="px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-all font-medium"
          >
            View Projects
          </a>
        </div>

        <div className="flex justify-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 hover:text-blue-600 transition-colors transform hover:scale-110"
          >
            <Github size={28} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 hover:text-blue-600 transition-colors transform hover:scale-110"
          >
            <Linkedin size={28} />
          </a>
          <a
            href="mailto:hannahachu@gmail.com"
            className="text-slate-600 hover:text-blue-600 transition-colors transform hover:scale-110"
          >
            <Mail size={28} />
          </a>
        </div>

        <div className="mt-16 animate-bounce">
          <ArrowDown className="mx-auto text-slate-400" size={32} />
        </div>
      </div>
    </section>
  );
};

export default Hero;
