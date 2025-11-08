import { Mail, Github, Linkedin,  } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4 text-center">
          Get In Touch
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto mb-12"></div>

        <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 md:p-12 shadow-xl">
          <p className="text-lg text-slate-600 text-center mb-8 leading-relaxed">
            I'm always open to discussing new opportunities, collaborations, or just having
            a chat about technology. Feel free to reach out!
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <a
              href="mailto:hannahachu@gmail.com"
              className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1"
            >
              <div className="bg-blue-600 text-white p-4 rounded-full">
                <Mail size={24} />
              </div>
              <span className="font-semibold text-slate-800">Email</span>
              <span className="text-sm text-slate-600 text-center">hannahachu@gmail.com</span>
            </a>

            <a
              href="https://github.com/Hannah-Achu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1"
            >
              <div className="bg-blue-600 text-white p-4 rounded-full">
                <Github size={24} />
              </div>
              <span className="font-semibold text-slate-800">GitHub</span>
              <span className="text-sm text-slate-600">View Projects</span>
            </a>

            <a
              href="https://www.linkedin.com/in/hannah-achu-john-429b7532b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1"
            >
              <div className="bg-blue-600 text-white p-4 rounded-full">
                <Linkedin size={24} />
              </div>
              <span className="font-semibold text-slate-800">LinkedIn</span>
              <span className="text-sm text-slate-600">Connect</span>
            </a>
          </div>

          <div className="text-center">
            <a
              href="mailto:hannahachu@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 font-medium shadow-lg"
            >
              
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
