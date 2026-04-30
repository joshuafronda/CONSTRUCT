import { ArrowRight, Check, Triangle, Square, Circle, Quote } from 'lucide-react';
import { Button } from './components/ui/Button';
import { Card } from './components/ui/Card';
import { Accordion } from './components/ui/Accordion';
import { GeometricLogo } from './components/GeometricLogo';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F0F0F0] text-[#121212] overflow-x-hidden selection:bg-[#F0C020] selection:text-[#121212]">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#F0F0F0] border-b-2 md:border-b-4 border-[#121212] h-[72px] md:h-[88px] flex items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-4">
          <GeometricLogo />
          <span className="font-black uppercase text-xl md:text-2xl tracking-tighter hidden sm:block">Construct.</span>
        </div>
        <div className="hidden lg:flex items-center gap-8 font-bold uppercase tracking-wider text-sm">
          <a href="#" className="hover:text-[#D02020] transition-colors">Manifesto</a>
          <a href="#" className="hover:text-[#1040C0] transition-colors">Geometry</a>
          <a href="#" className="hover:text-[#F0C020] transition-colors">System</a>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="hidden sm:flex">Log In</Button>
          <Button variant="primary">Start</Button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-[72px] md:pt-[88px]">
        {/* Section 1: Hero */}
        <section className="flex flex-col lg:flex-row border-b-2 md:border-b-4 border-[#121212] lg:min-h-[calc(100vh-88px)]">
          {/* Left Copy */}
          <div className="w-full lg:w-1/2 p-6 sm:p-12 lg:p-24 flex flex-col justify-center border-b-2 md:border-b-4 lg:border-b-0 lg:border-r-4 border-[#121212] bauhaus-bg-pattern-white relative">
            <h1 className="text-[12vw] sm:text-7xl lg:text-8xl 2xl:text-9xl font-black uppercase tracking-tighter leading-[0.85] mb-8 lg:mb-12">
              Form<br/>Follows<br/><span className="text-[#D02020]">Function.</span>
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl font-medium mb-10 max-w-lg leading-snug">
              Constructivist architecture for your digital presence. No gradients, no fluff, just pure geometry.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 z-10 w-full sm:w-auto">
              <Button variant="primary" className="text-lg w-full sm:w-auto">
                Discover <ArrowRight className="ml-2 w-6 h-6" strokeWidth={3} />
              </Button>
              <Button variant="outline" className="text-lg w-full sm:w-auto">
                Read Manifesto
              </Button>
            </div>
          </div>
          {/* Right Composition */}
          <div className="w-full lg:w-1/2 bg-[#1040C0] p-8 lg:p-16 flex items-center justify-center relative overflow-hidden min-h-[50vh] lg:min-h-0 border-[#121212]">
            {/* Geometric Art */}
            <div className="relative w-full max-w-[400px] aspect-square flex items-center justify-center">
              <div className="absolute w-[80%] h-[80%] bg-[#F0C020] rounded-full mix-blend-multiply sm:mix-blend-normal shadow-[8px_8px_0px_0px_black] border-4 border-[#121212] animate-[spin_60s_linear_infinite]" />
              <div className="absolute w-[70%] h-[70%] bg-[#D02020] rotate-45 shadow-[8px_8px_0px_0px_black] border-4 border-[#121212]" />
              <div className="absolute bottom-0 left-[10%] w-[60%] h-[60%] bg-[#F0F0F0] mix-blend-screen opacity-90 border-4 border-[#121212] shadow-[8px_8px_0px_0px_black]" />
              <div className="absolute top-[20%] right-[10%] w-0 h-0 border-l-[60px] lg:border-l-[100px] border-l-transparent border-r-[60px] lg:border-r-[100px] border-r-transparent border-b-[100px] lg:border-b-[160px] border-b-[#121212] drop-shadow-[8px_8px_0px_#F0C020]" />
            </div>
          </div>
        </section>

        {/* Section 2: Stats Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y-2 lg:divide-y-0 sm:divide-x-2 md:divide-x-4 md:divide-y-4 lg:divide-x-4 divide-[#121212] border-b-2 md:border-b-4 border-[#121212] bg-[#F0C020] overflow-hidden">
          {/* Stat 1 */}
          <div className="p-8 lg:p-12 flex flex-col items-center justify-center text-center relative group">
            <div className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-2 group-hover:scale-110 transition-transform">10x</div>
            <div className="text-lg font-bold uppercase tracking-widest">Faster Builds</div>
            <div className="absolute top-4 right-4 w-4 h-4 rounded-full border-2 border-[#121212] bg-[#D02020]" />
          </div>
          {/* Stat 2 */}
          <div className="p-8 lg:p-12 flex flex-col items-center justify-center text-center relative group">
            <div className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-2 group-hover:scale-110 transition-transform">99%</div>
            <div className="text-lg font-bold uppercase tracking-widest">Efficiency</div>
            <div className="absolute top-4 right-4 w-4 h-4 border-2 border-[#121212] bg-[#1040C0]" />
          </div>
          {/* Stat 3 */}
          <div className="p-8 lg:p-12 flex flex-col items-center justify-center text-center relative group">
            <div className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-2 group-hover:scale-110 transition-transform">∞</div>
            <div className="text-lg font-bold uppercase tracking-widest">Possibility</div>
            <div className="absolute top-4 right-4 w-0 h-0 border-l-[8px] border-r-[8px] border-b-[14px] border-l-transparent border-r-transparent border-b-[#F0F0F0] drop-shadow-[0_2px_0_#121212]" />
          </div>
          {/* Stat 4 */}
          <div className="p-8 lg:p-12 flex flex-col items-center justify-center text-center relative group">
            <div className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-2 group-hover:scale-110 transition-transform">3</div>
            <div className="text-lg font-bold uppercase tracking-widest">Core Shapes</div>
            <div className="absolute top-4 right-4 w-4 h-4 border-2 border-[#121212] bg-[#D02020] rounded-full" />
          </div>
        </section>

        {/* Section 3: Features */}
        <section className="py-16 px-4 md:py-24 md:px-8 border-b-2 md:border-b-4 border-[#121212] flex flex-col items-center bauhaus-bg-pattern">
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-center mb-12 sm:mb-20 max-w-4xl leading-[0.9]">Solid Geometry.<br/>Fluid Experience.</h2>
          
          <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            <Card decoration="square" decorationColor="blue" className="bg-[#1040C0] text-white flex flex-col items-start border-white">
               <div className="w-16 h-16 bg-white border-4 border-[#121212] shadow-[4px_4px_0px_0px_black] flex items-center justify-center mb-8 rotate-3">
                 <Square className="w-8 h-8 text-[#1040C0] fill-current" strokeWidth={3} />
               </div>
               <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Grid Logic</h3>
               <p className="text-lg font-medium opacity-90 leading-relaxed mb-8">Abandon arbitrary layouts. Anchor your brand to mathematical precision using modular constructivist grids.</p>
               <Button variant="outline" className="mt-auto self-start bg-[#F0C020] border-[#121212] shadow-[4px_4px_0px_0px_black]">Explore Grid</Button>
            </Card>

            <Card decoration="circle" decorationColor="red" className="flex flex-col items-start">
               <div className="w-16 h-16 bg-[#D02020] rounded-full border-4 border-[#121212] shadow-[4px_4px_0px_0px_black] flex items-center justify-center mb-8 -rotate-6">
                 <Circle className="w-8 h-8 text-white fill-current" strokeWidth={3} />
               </div>
               <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Fluid Forms</h3>
               <p className="text-lg font-medium leading-relaxed mb-8">Circular motifs provide dynamic momentum, contrasting the stark rigidity of the underlying architectural grid.</p>
               <Button variant="ghost" className="mt-auto self-start border-b-4 border-[#121212] pb-1 px-0 hover:bg-transparent hover:text-[#D02020] transition-colors rounded-none shadow-none">See Examples <ArrowRight className="ml-2 w-5 h-5"/></Button>
            </Card>

            <Card decoration="triangle" decorationColor="yellow" className="bg-[#121212] text-white flex flex-col items-start lg:col-span-1 md:col-span-2">
               <div className="w-16 h-16 bg-[#F0C020] border-4 border-white shadow-[4px_4px_0px_0px_white] flex items-center justify-center mb-8 rotate-[15deg]">
                 <Triangle className="w-8 h-8 text-[#121212] fill-current" strokeWidth={3} />
               </div>
               <h3 className="text-3xl font-black uppercase tracking-tighter mb-4">Sharp Hierarchy</h3>
               <p className="text-lg font-medium opacity-90 leading-relaxed mb-8">Direct user flow unapologetically with stark contrast, unapologetic sizing, and zero ambiguity regarding interactions.</p>
               {/* Custom inverted outline button since card is black */}
               <Button variant="outline" className="mt-auto self-start border-white shadow-[4px_4px_0px_0px_white]">Analyze Pattern</Button>
            </Card>
          </div>
        </section>

        {/* Section 4: Benefits / "How it Works" */}
        <section className="bg-[#D02020] border-b-2 md:border-b-4 border-[#121212] py-20 px-6 sm:py-32 sm:px-12 flex justify-center text-white relative overflow-hidden">
          <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-16 lg:gap-24 items-center z-10">
            {/* Left Content */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <h2 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8">Break<br/>The Mold.</h2>
              <ul className="space-y-6 md:space-y-8">
                {[
                  "Maximize functional honesty",
                  "Eliminate decorative gradients",
                  "Commit to absolute starkness",
                  "Enforce primary color focus"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-xl md:text-2xl font-bold uppercase tracking-wide">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#F0C020] border-4 border-[#121212] rounded-full shadow-[4px_4px_0px_0px_black] flex items-center justify-center">
                      <Check className="w-6 h-6 text-[#121212]" strokeWidth={4} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Right Interactive/Visual Area */}
            <div className="w-full lg:w-1/2 flex items-center justify-center relative">
               <div className="bg-white p-8 md:p-12 border-4 border-[#121212] shadow-[12px_12px_0px_0px_black] md:shadow-[24px_24px_0px_0px_black] text-[#121212] max-w-lg w-full transform md:rotate-3 md:hover:rotate-0 transition-transform duration-300 relative group">
                  <Quote className="w-16 h-16 md:w-24 md:h-24 text-[#D02020] absolute -top-8 -left-8 md:-top-12 md:-left-12 opacity-80 group-hover:scale-110 transition-transform" />
                  <p className="text-xl md:text-3xl font-black uppercase tracking-tighter leading-tight mb-8">"An object is defined by its nature. In order to design it to function well, one must first explore its nature."</p>
                  <div className="flex items-center gap-4 border-t-4 border-[#121212] pt-6">
                    <div className="w-16 h-16 rounded-full bg-[#1040C0] border-4 border-[#121212] flex items-center justify-center overflow-hidden grayscale group-hover:grayscale-0 transition-all">
                       {/* Abstract Avatar */}
                       <div className="w-8 h-8 rounded-full bg-[#F0C020] -mt-2 -ml-2" />
                    </div>
                    <div>
                      <div className="font-bold uppercase tracking-wider text-xl">Walter G.</div>
                      <div className="font-medium text-gray-500 text-sm tracking-widest uppercase">Director</div>
                    </div>
                  </div>
               </div>
            </div>
          </div>
          {/* Background abstractions */}
          <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] border-[20px] border-[#1040C0] opacity-30 rotate-12 z-0 pointer-events-none" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[300px] h-[300px] rounded-full bg-[#F0C020] opacity-30 z-0 pointer-events-none" />
        </section>

        {/* Section 5: FAQ */}
        <section className="py-20 px-4 md:py-32 md:px-8 border-b-2 md:border-b-4 border-[#121212] flex flex-col items-center bg-[#F0F0F0]">
          <h2 className="text-5xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-[0.9] text-center mb-12 sm:mb-24">Frequently<br/>Asked Questions</h2>
          <div className="w-full max-w-4xl flex flex-col gap-6 md:gap-8">
            <Accordion title="Why is everything uppercase and bold?" defaultOpen>
              Typography in Constructivism isn't meant to simply impart information—it acts as graphical architecture. Strong structure, limited weights, high legibility, and unquestionable hierarchy lead to a more solid layout.
            </Accordion>
            <Accordion title="Does form really follow function?">
              Yes. Ornaments without utility are visual noise. Using thick black borders immediately signals boundaries. High-contrast colors immediately signal priority and actions. The form is directly informing the user of the function.
            </Accordion>
            <Accordion title="Are gradients ever acceptable?">
              Never. Only solid blocks of flat, primary colors. Complexity hides flaw. Flat color demands perfect proportion and geometry to look acceptable. We accept nothing less than mathematical precision.
            </Accordion>
          </div>
        </section>

        {/* Section 6: Final CTA */}
        <section className="bg-[#F0C020] border-b-2 md:border-b-4 border-[#121212] py-32 sm:py-48 px-6 text-center flex flex-col items-center relative overflow-hidden">
          <h2 className="text-[12vw] sm:text-8xl md:text-9xl font-black uppercase tracking-tighter mb-12 relative z-10 leading-[0.9]">Start<br/>Building</h2>
          <Button variant="primary" shape="pill" className="text-xl sm:text-3xl px-12 sm:px-16 py-6 sm:py-8 relative z-10 shadow-[8px_8px_0px_0px_black] active:shadow-none active:translate-x-[4px] active:translate-y-[4px]">
            Join The Movement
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
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              <GeometricLogo className="mb-6 scale-150 transform origin-center lg:origin-left" />
              <div className="text-4xl font-black uppercase tracking-tighter">Construct</div>
              <div className="text-gray-400 font-bold tracking-widest uppercase mt-2">© {new Date().getFullYear()} Modernist Web</div>
            </div>
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 text-center sm:text-left">
              <div className="flex flex-col gap-4">
                <h4 className="font-bold text-gray-500 uppercase tracking-widest text-sm">System</h4>
                <a href="#" className="font-bold uppercase tracking-wider hover:text-[#F0C020] transition-colors">Manifesto</a>
                <a href="#" className="font-bold uppercase tracking-wider hover:text-[#F0C020] transition-colors">Core Geometry</a>
                <a href="#" className="font-bold uppercase tracking-wider hover:text-[#F0C020] transition-colors">Color Theory</a>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="font-bold text-gray-500 uppercase tracking-widest text-sm">Legal</h4>
                <a href="#" className="font-bold uppercase tracking-wider hover:text-[#D02020] transition-colors">Privacy</a>
                <a href="#" className="font-bold uppercase tracking-wider hover:text-[#D02020] transition-colors">Terms</a>
                <a href="#" className="font-bold uppercase tracking-wider hover:text-[#D02020] transition-colors">Contact</a>
              </div>
            </div>
          </div>
          <div className="w-full max-w-7xl text-center text-gray-600 font-bold uppercase tracking-widest text-xs lg:text-sm">
            Designed with absolute geometric precision. Form follows function.
          </div>
        </footer>
      </main>
    </div>
  );
}

