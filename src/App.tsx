import { ArrowRight, Check, Triangle, Square, Circle, Quote } from 'lucide-react';
import { Button } from './components/ui/Button';
import { Card } from './components/ui/Card';
import { Accordion } from './components/ui/Accordion';
import { GeometricLogo } from './components/GeometricLogo';
import me from './components/img/me.jpeg';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F0F0F0] text-[#121212] overflow-x-hidden selection:bg-[#F0C020] selection:text-[#121212]">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#F0F0F0] border-b-2 md:border-b-4 border-[#121212] h-[72px] md:h-[88px] flex items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-4">
         <span className="font-black uppercase text-xl md:text-2xl tracking-tighter hidden sm:block">Jf</span>
        </div>
        <div className="hidden lg:flex items-center gap-8 font-bold uppercase tracking-wider text-sm">
          <a href="#services" className="hover:text-[#1040C0] transition-colors">Services</a>
          <a href="#experience" className="hover:text-[#D02020] transition-colors">Experience</a>
          <a href="#projects" className="hover:text-[#1040C0] transition-colors">Projects</a>
          <a href="#certifications" className="hover:text-[#F0C020] transition-colors">Certifications</a>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="primary" onClick={() => window.location.href='mailto:joshuafronda@email.com'}>Contact</Button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-[72px] md:pt-[88px]">
        {/* Section 1: Hero */}
        <section className="flex flex-col lg:flex-row border-b-2 md:border-b-4 border-[#121212] lg:min-h-[calc(100vh-88px)]">
          {/* Left Copy */}
          <div className="w-full lg:w-1/2 p-6 sm:p-12 lg:p-24 flex flex-col justify-center border-b-2 md:border-b-4 lg:border-b-0 lg:border-r-4 border-[#121212] bauhaus-bg-pattern-white relative">
            <h1 className="text-[10vw] sm:text-6xl lg:text-7xl 2xl:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-8 lg:mb-12">
              Joshua<br/>Fronda<br/><span className="text-[#D02020]">Developer.</span>
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl font-medium mb-10 max-w-lg leading-snug">
              A dedicated professional with experience in web and mobile development, and an AI Prompt Engineer accelerating workflows.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 z-10 w-full sm:w-auto">
              <Button variant="primary" className="text-lg w-full sm:w-auto" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                View Work <ArrowRight className="ml-2 w-6 h-6" strokeWidth={3} />
              </Button>
              <Button variant="outline" className="text-lg w-full sm:w-auto" onClick={() => window.location.href='mailto:joshuafronda@email.com'}>
                Email Me
              </Button>
            </div>
          </div>
          {/* Right Composition */}
          <div className="w-full lg:w-1/2 p-8 lg:p-16 flex items-center justify-center relative overflow-hidden min-h-[50vh] lg:min-h-0 border-[#121212] bg-[#F0F0F0]">
            <div className="relative w-full max-w-[360px] md:max-w-[440px] aspect-[4/5] group">
              {/* Offset background shadow box */}
              <div className="absolute inset-0 bg-[#1040C0] translate-x-4 translate-y-4 md:translate-x-6 md:translate-y-6 border-4 border-[#121212] shadow-[8px_8px_0px_0px_black]" />
              
              {/* Profile Image (Placeholder) */}
              <img 
                src={me} 
                alt="Joshua Fronda"
                className="relative w-full h-full object-cover border-4 border-[#121212] grayscale group-hover:grayscale-0 transition-all duration-500 z-10 object-center"
                referrerPolicy="no-referrer"
              />

              {/* Decorative Geometric Overlay Elements */}
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-[#D02020] rounded-full border-4 border-[#121212] shadow-[4px_4px_0px_0px_black] z-20 group-hover:scale-110 transition-transform" />
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-[#F0C020] border-4 border-[#121212] rotate-12 z-20 group-hover:-rotate-12 transition-transform" />
            </div>
          </div>
        </section>

        {/* Section 2: Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y-2 lg:divide-y-0 sm:divide-x-2 md:divide-x-4 md:divide-y-4 lg:divide-x-4 divide-[#121212] border-b-2 md:border-b-4 border-[#121212] bg-[#F0C020] overflow-hidden">
          {/* Stat 1 */}
          <div className="p-8 lg:p-12 flex flex-col items-center justify-center text-center relative group">
            <div className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-2 group-hover:scale-110 transition-transform">PH</div>
            <div className="text-lg font-bold uppercase tracking-widest">Batangas Based</div>
            <div className="absolute top-4 right-4 w-4 h-4 rounded-full border-2 border-[#121212] bg-[#D02020]" />
          </div>
          {/* Stat 2 */}
          <div className="p-8 lg:p-12 flex flex-col items-center justify-center text-center relative group">
            <div className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-2 group-hover:scale-110 transition-transform">5+</div>
            <div className="text-lg font-bold uppercase tracking-widest">Major Projects</div>
            <div className="absolute top-4 right-4 w-4 h-4 border-2 border-[#121212] bg-[#1040C0]" />
          </div>
          {/* Stat 3 */}
          <div className="p-8 lg:p-12 flex flex-col items-center justify-center text-center relative group">
            <div className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-2 group-hover:scale-110 transition-transform">10+</div>
            <div className="text-lg font-bold uppercase tracking-widest">Certifications</div>
            <div className="absolute top-4 right-4 w-0 h-0 border-l-[8px] border-r-[8px] border-b-[14px] border-l-transparent border-r-transparent border-b-[#F0F0F0] drop-shadow-[0_2px_0_#121212]" />
          </div>
          {/* Stat 4 */}
          <div className="p-8 lg:p-12 flex flex-col items-center justify-center text-center relative group">
            <div className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-2 group-hover:scale-110 transition-transform">2nd</div>
            <div className="text-lg font-bold uppercase tracking-widest">Huawei ICT Prize</div>
            <div className="absolute top-4 right-4 w-4 h-4 border-2 border-[#121212] bg-[#D02020] rounded-full" />
          </div>
        </section>

        {/* Section: Services */}
        <section id="services" className="border-b-2 md:border-b-4 border-[#121212] flex flex-col items-center bg-[#1040C0] text-white">
          <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 divide-y-2 md:divide-y-0 md:divide-x-4 divide-[#121212]">
            {/* Service 1: Dev */}
            <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative group">
              <div className="w-20 h-20 bg-[#F0C020] border-4 border-[#121212] shadow-[6px_6px_0px_0px_black] flex items-center justify-center mb-8 rotate-6 group-hover:rotate-0 transition-transform">
                <Square className="w-10 h-10 text-[#121212] fill-current" strokeWidth={3} />
              </div>
              <h3 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter mb-4">Developer</h3>
              <div className="bg-[#121212] border-2 border-[#F0C020] px-3 py-1 font-bold uppercase tracking-widest text-[#F0C020] mb-6 inline-block self-start shadow-[2px_2px_0px_0px_#F0C020]">Service</div>
              <p className="text-lg sm:text-xl font-medium leading-relaxed max-w-md">Full-stack web and mobile development — from responsive frontends to robust backends. Building functional, impactful digital solutions that perform.</p>
            </div>
            {/* Service 2: AI Prompt Engineer */}
            <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center relative group">
              <div className="w-20 h-20 bg-[#D02020] rounded-full border-4 border-[#121212] shadow-[6px_6px_0px_0px_black] flex items-center justify-center mb-8 -rotate-6 group-hover:rotate-0 transition-transform">
                <Circle className="w-10 h-10 text-white fill-current" strokeWidth={3} />
              </div>
              <h3 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter mb-4">AI Prompt<br/>Engineer</h3>
              <div className="bg-[#121212] border-2 border-[#D02020] px-3 py-1 font-bold uppercase tracking-widest text-[#D02020] mb-6 inline-block self-start shadow-[2px_2px_0px_0px_#D02020]">Service</div>
              <p className="text-lg sm:text-xl font-medium leading-relaxed max-w-md">Crafting precise prompts and AI-accelerated workflows using Claude, Gemini, ChatGPT, and more. Turning AI into a competitive advantage.</p>
            </div>
          </div>
        </section>

        {/* Section 3: Experience */}
        <section id="experience" className="py-16 px-4 md:py-24 md:px-8 border-b-2 md:border-b-4 border-[#121212] flex flex-col items-center bauhaus-bg-pattern">
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-center mb-12 sm:mb-20 max-w-4xl leading-[0.9]">Professional<br/>Experience.</h2>
          
          <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            <Card decoration="square" decorationColor="blue" className="bg-white text-[#121212] flex flex-col items-start">
               <div className="w-16 h-16 bg-[#1040C0] border-4 border-[#121212] shadow-[4px_4px_0px_0px_black] flex items-center justify-center mb-8 rotate-3">
                 <Square className="w-8 h-8 text-white fill-current" strokeWidth={3} />
               </div>
               <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Freelance</h3>
               <div className="bg-[#F0F0F0] border-2 border-[#121212] px-3 py-1 font-bold uppercase tracking-widest text-[#121212] mb-6 shadow-[2px_2px_0px_0px_black]">2025 – Present</div>
               <p className="text-lg font-medium leading-relaxed mb-8">Self-employed developer building functional and impactful digital solutions for various clients.</p>
            </Card>

            <Card decoration="circle" decorationColor="red" className="bg-white text-[#121212] flex flex-col items-start">
               <div className="w-16 h-16 bg-[#D02020] rounded-full border-4 border-[#121212] shadow-[4px_4px_0px_0px_black] flex items-center justify-center mb-8 -rotate-6">
                 <Circle className="w-8 h-8 text-white fill-current" strokeWidth={3} />
               </div>
               <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">IT Instructor</h3>
               <div className="bg-[#F0F0F0] border-2 border-[#121212] px-3 py-1 font-bold uppercase tracking-widest text-[#121212] mb-6 shadow-[2px_2px_0px_0px_black]">2025 – Present</div>
               <p className="text-lg font-medium leading-relaxed mb-8">Batangas State University TNEU – Alangilan Campus. Guiding the next generation of constructivists.</p>
            </Card>

            <Card decoration="triangle" decorationColor="yellow" className="bg-white text-[#121212] flex flex-col items-start lg:col-span-1 md:col-span-2">
               <div className="w-16 h-16 bg-[#F0C020] border-4 border-[#121212] shadow-[4px_4px_0px_0px_black] flex items-center justify-center mb-8 rotate-[15deg]">
                 <Triangle className="w-8 h-8 text-[#121212] fill-current" strokeWidth={3} />
               </div>
               <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Full Stack Intern</h3>
               <div className="bg-[#F0F0F0] border-2 border-[#121212] px-3 py-1 font-bold uppercase tracking-widest text-[#121212] mb-6 shadow-[2px_2px_0px_0px_black]">Feb — Apr 2025</div>
               <p className="text-lg font-medium leading-relaxed mb-8">Batangas State University TNEU – Main Campus. Applied logical structuring to complex systems.</p>
            </Card>
          </div>
        </section>

        {/* Section 4: Projects / Spotlight */}
        <section id="projects" className="bg-[#D02020] border-b-2 md:border-b-4 border-[#121212] py-20 px-6 sm:py-32 sm:px-12 flex justify-center text-white relative overflow-hidden">
          <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-16 lg:gap-24 items-center z-10">
            {/* Left Content */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <h2 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8">Digital<br/>Constructs.</h2>
              <ul className="space-y-6 md:space-y-8">
                {[
                  { title: "EASYtizen", role: "Web & Mobile App", link: "https://fir-config-6ca5c.web.app/" },
                  { title: "Muni-Manage", role: "Web Development", link: "https://muni-manage.vercel.app/" },
                  { title: "CareConnect + Pay", role: "Web Development", link: "https://careconnect-iota.vercel.app/" },
                  { title: "Sentinel Flow", role: "Web Development", link: "https://sentinel-flow.vercel.app/" },
                  { title: "Project Go", role: "Web Development", link: "#" }
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-xl md:text-2xl font-bold uppercase tracking-wide">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#F0C020] border-4 border-[#121212] rounded-full shadow-[4px_4px_0px_0px_black] flex items-center justify-center">
                      <Check className="w-6 h-6 text-[#121212]" strokeWidth={4} />
                    </div>
                    <div>
                      {item.link !== "#" ? <a href={item.link} target="_blank" rel="noopener noreferrer" className="hover:underline">{item.title}</a> : <span>{item.title}</span>}
                      <div className="text-sm tracking-widest text-[#121212] font-black">{item.role}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Right Interactive/Visual Area */}
            <div className="w-full lg:w-1/2 flex items-center justify-center relative">
               <div className="bg-white p-8 md:p-12 border-4 border-[#121212] shadow-[12px_12px_0px_0px_black] md:shadow-[24px_24px_0px_0px_black] text-[#121212] max-w-lg w-full transform md:rotate-3 md:hover:rotate-0 transition-transform duration-300 relative group">
                  <Quote className="w-16 h-16 md:w-24 md:h-24 text-[#D02020] absolute -top-8 -left-8 md:-top-12 md:-left-12 opacity-80 group-hover:scale-110 transition-transform" />
                  <div className="text-xl md:text-3xl font-black uppercase tracking-tighter leading-tight mb-8">
                     Huawei ICT Competition 2025–2026<br/>
                     <span className="text-[#D02020]">2nd Place</span> (Innovation Track)
                  </div>
                  <div className="flex items-center gap-4 border-t-4 border-[#121212] pt-6">
                    <div className="w-16 h-16 rounded-full bg-[#1040C0] border-4 border-[#121212] flex items-center justify-center overflow-hidden grayscale group-hover:grayscale-0 transition-all">
                       <Triangle className="w-8 h-8 text-[#F0C020] fill-current" strokeWidth={2} />
                    </div>
                    <div>
                      <div className="font-bold uppercase tracking-wider text-xl">NEXT CS</div>
                      <div className="font-medium text-gray-500 text-sm tracking-widest uppercase">Team Member</div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
          {/* Background abstractions */}
          <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] border-[20px] border-[#1040C0] opacity-30 rotate-12 z-0 pointer-events-none" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[300px] h-[300px] rounded-full bg-[#F0C020] opacity-30 z-0 pointer-events-none" />
        </section>

        {/* Section 5: Certifications and Skills */}
        <section id="certifications" className="py-20 px-4 md:py-32 md:px-8 border-b-2 md:border-b-4 border-[#121212] flex flex-col items-center bg-[#F0F0F0]">
          <h2 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] text-center mb-12 sm:mb-24">Knowledge<br/>Base</h2>
          <div className="w-full max-w-4xl flex flex-col gap-6 md:gap-8">
            <Accordion title="Technical & AI Toolkit" defaultOpen>
              <strong>Core:</strong> HTML, CSS, JavaScript, TypeScript, Python, PHP, C++, Java<br/>
              <strong>Frameworks:</strong> React, Tailwind CSS, Flutter, Vite, Django, WordPress<br/>
              <strong>Backend & DB:</strong> MySQL, PostgreSQL, MongoDB, Firebase<br/>
              <strong>Infra & Tools:</strong> Git, Ubuntu, Nginx, Docker, Windsurf, Cursor, Visual Studio<br/>
              <strong>AI Prompts:</strong> Claude, Gemini, GLM, SWE, ChatGPT, Kimi
            </Accordion>
            <Accordion title="Certifications (Tech & Cloud)">
              • Cybersecurity — ADB (Dec 2025)<br/>
              • Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate (Dec 2025)<br/>
              • Introduction to Data Science — Cisco (Nov 2025)<br/>
              • AWS Academy Cloud Architecting (May 2025)<br/>
              • AWS Academy Cloud Foundations (Apr 2025)
            </Accordion>
            <Accordion title="Leadership & Speaker Events">
              <strong>TRICK OR TECH: The AI Dilemma</strong><br/>
              Resource Speaker • CICS Mabini – Batangas State University TNEU<br/><br/>
              <strong>DEVCON Philippines</strong><br/>
              Tech Nexus 2024: Empowering Campus Innovators<br/><br/>
              <strong>Pilipinas Shell Foundation, Inc.</strong><br/>
              Science and Technology Education Program (Aug 2025)<br/>
              The Milestone Awardee (Aug 2025)<br/>
              Leadership Enhancement and Attitude Development (Jun 2025)
            </Accordion>
          </div>
        </section>

        {/* Section 6: Final CTA */}
        <section className="bg-[#F0C020] border-b-2 md:border-b-4 border-[#121212] py-32 sm:py-48 px-6 text-center flex flex-col items-center relative overflow-hidden">
          <h2 className="text-[12vw] sm:text-8xl md:text-9xl font-black uppercase tracking-tighter mb-12 relative z-10 leading-[0.9]">Start<br/>Building</h2>
          <Button variant="primary" shape="pill" className="text-xl sm:text-3xl px-12 sm:px-16 py-6 sm:py-8 relative z-10 shadow-[8px_8px_0px_0px_black] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]" onClick={() => window.location.href='mailto:joshuafronda@email.com'}>
            APPLY NOW
          </Button>
          
          {/* Abstract background shapes */}
          <div className="absolute top-10 lg:top-20 left-10 lg:left-32 w-48 h-48 lg:w-96 lg:h-96 rounded-full bg-[#D02020] opacity-20 hidden md:block z-0 pointer-events-none mix-blend-multiply" />
          <div className="absolute bottom-10 lg:bottom-20 right-10 lg:right-32 w-48 h-48 lg:w-96 lg:h-96 bg-[#1040C0] opacity-20 rotate-45 hidden md:block z-0 pointer-events-none mix-blend-multiply" />
          {/* Tiny structural dots */}
          <div className="absolute top-[50%] left-[20%] w-8 h-8 rounded-full bg-[#121212] hidden xl:block z-0" />
          <div className="absolute top-[30%] right-[25%] w-8 h-8 bg-[#D02020] hidden xl:block z-0 rotate-12" />
        </section>

        {/* Footer */}
        <footer className="bg-[#121212] text-white p-8 sm:p-12 lg:p-24 flex flex-col items-center border-[#121212]">
          <div className="w-full max-w-7xl flex flex-col lg:flex-row justify-between items-center lg:items-end gap-12 border-b-4 border-gray-800 pb-12 mb-12">
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 text-center sm:text-left">
              <div className="flex flex-col gap-4">
                <h4 className="font-bold text-gray-500 uppercase tracking-widest text-sm">Navigation</h4>
                <a href="#services" className="font-bold uppercase tracking-wider hover:text-[#F0C020] transition-colors">Services</a>
                <a href="#experience" className="font-bold uppercase tracking-wider hover:text-[#F0C020] transition-colors">Experience</a>
                <a href="#projects" className="font-bold uppercase tracking-wider hover:text-[#F0C020] transition-colors">Projects</a>
                <a href="#certifications" className="font-bold uppercase tracking-wider hover:text-[#F0C020] transition-colors">Certifications</a>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="font-bold text-gray-500 uppercase tracking-widest text-sm">Connect</h4>
                <a href="mailto:joshuafronda@email.com" className="font-bold uppercase tracking-wider hover:text-[#D02020] transition-colors">Email</a>
                <a href="https://www.linkedin.com/in/joshuafronda" target="_blank" rel="noopener noreferrer" className="font-bold uppercase tracking-wider hover:text-[#D02020] transition-colors">LinkedIn</a>
                <a href="https://github.com/joshuafronda" target="_blank" rel="noopener noreferrer" className="font-bold uppercase tracking-wider hover:text-[#D02020] transition-colors">GitHub</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

