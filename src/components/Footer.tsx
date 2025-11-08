import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-800 text-white py-8 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <p className="flex items-center justify-center gap-2 text-slate-300">
          Built with <Heart size={16} className="text-red-500 fill-red-500" /> by Hannah
        </p>
        <p className="text-slate-400 text-sm mt-2">
          © {currentYear} Smile Always
        </p>
      </div>
    </footer>
  );
};

export default Footer;
