import { Link } from "react-router-dom";
import { FaMagic, FaLinkedin, FaGithub, FaHeart, FaGlobe } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full bg-[#0B0C0E] border-t border-white/[0.06] pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-10">
          {/* Project Info */}
          <div className="max-w-md space-y-5">
            <div className="flex items-center gap-2.5 group">
              <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                <FaMagic className="text-emerald-400 text-sm" />
              </div>
              <span className="text-lg font-extrabold tracking-tight text-zinc-100">
                Insta<span className="font-serif italic font-normal text-emerald-400">Resume</span>
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Real-time AI resume engine powered by React Hook Form, Google Gemini AI, and client-side vector PDF export. Built by R Khushwith Kumar.
            </p>
            <div className="flex gap-3">
              <a href="https://github.com/kushwith03/ai-resume-builder" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-[#121417] border border-white/[0.08] rounded-lg flex items-center justify-center text-zinc-400 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors" aria-label="GitHub Repository">
                <FaGithub />
              </a>
              <a href="https://www.linkedin.com/in/kushwith03/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-[#121417] border border-white/[0.08] rounded-lg flex items-center justify-center text-zinc-400 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors" aria-label="LinkedIn Profile">
                <FaLinkedin />
              </a>
              <a href="https://rkhushwith-portfolio.vercel.app" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-[#121417] border border-white/[0.08] rounded-lg flex items-center justify-center text-zinc-400 hover:border-emerald-500/40 hover:text-emerald-400 transition-colors" title="View Portfolio" aria-label="Portfolio">
                <FaGlobe className="text-xs" />
              </a>
            </div>
          </div>

          {/* Quick Nav & Portfolio CTA */}
          <div className="flex flex-col sm:flex-row gap-12 md:gap-24">
            <div className="space-y-6">
              <h4 className="text-white font-bold tracking-tight text-sm uppercase">Project</h4>
              <ul className="space-y-3">
                <li><Link to="/about" className="text-slate-500 hover:text-primary transition-colors text-sm">Project Story</Link></li>
                <li><Link to="/services" className="text-slate-500 hover:text-primary transition-colors text-sm">Capabilities</Link></li>
                <li><Link to="/contact" className="text-slate-500 hover:text-primary transition-colors text-sm">Feedback</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-white font-bold tracking-tight text-sm uppercase">Developer</h4>
              <ul className="space-y-3">
                <li>
                  <a href="https://rkhushwith-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 text-slate-500 hover:text-primary transition-colors text-sm">
                    View Portfolio
                    <FaGlobe className="text-[10px] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
                <li><a href="mailto:kushwith03@gmail.com" className="text-slate-500 hover:text-primary transition-colors text-sm">Get in Touch</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-slate-600 text-[10px] font-black uppercase tracking-[0.2em]">
            InstaResume Project &copy; {new Date().getFullYear()} &middot; R Khushwith Kumar
          </p>
          <div className="flex items-center gap-1.5 text-slate-500 text-xs font-medium">
            <span>Built with</span>
            <FaHeart className="text-error animate-pulse" />
            <span>by</span>
            <a href="https://rkhushwith-portfolio.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-slate-300 font-bold hover:text-primary transition-colors">
              R Khushwith Kumar
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
