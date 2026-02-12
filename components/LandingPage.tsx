
import React, { useEffect } from 'react';
import { SupportWidget } from './SupportWidget';
import { ViewType } from '../App';
import { SUCCESS_METRICS, COLORS } from '../constants';

interface LandingPageProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ currentView, onNavigate }) => {
  
  useEffect(() => {
    const titles: Record<ViewType, string> = {
      home: 'MANAS360 | AI-First Support',
      product: 'MANAS360 | UI Architecture',
      solutions: 'MANAS360 | UX Journey',
      pricing: 'MANAS360 | Pricing Plans',
      enterprise: 'MANAS360 | Enterprise'
    };
    document.title = titles[currentView] || 'MANAS360';
    window.scrollTo(0, 0);
  }, [currentView]);

  const Navigation = () => (
    <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-blue-100">
      <div className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2 font-bold text-2xl text-slate-900 cursor-pointer" onClick={() => onNavigate('home')}>
          <span className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-lg" style={{ backgroundColor: COLORS.primary }}>M</span>
          MANAS360
        </div>
        <div className="hidden md:flex items-center gap-8 text-slate-600 font-bold text-xs uppercase tracking-widest">
          <button onClick={() => onNavigate('product')} className={`hover:text-blue-600 transition-colors ${currentView === 'product' ? 'text-blue-600 border-b-2' : ''}`} style={{ borderColor: currentView === 'product' ? COLORS.primary : 'transparent' }}>UI Architecture</button>
          <button onClick={() => onNavigate('solutions')} className={`hover:text-blue-600 transition-colors ${currentView === 'solutions' ? 'text-blue-600 border-b-2' : ''}`} style={{ borderColor: currentView === 'solutions' ? COLORS.primary : 'transparent' }}>UX Journey</button>
          <button onClick={() => onNavigate('pricing')} className={`hover:text-blue-600 transition-colors ${currentView === 'pricing' ? 'text-blue-600 border-b-2' : ''}`} style={{ borderColor: currentView === 'pricing' ? COLORS.primary : 'transparent' }}>Pricing</button>
        </div>
        <button className="px-8 py-2.5 rounded-full text-white font-black text-xs uppercase tracking-[0.2em] transition-all hover:opacity-90 shadow-lg" style={{ backgroundColor: COLORS.primary }}>
          Get Started
        </button>
      </div>
    </nav>
  );

  const HomeView = () => (
    <>
      <header className="px-8 py-20 max-w-4xl mx-auto text-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[10px] font-black text-blue-700 uppercase tracking-widest mb-6">
            <span className="w-1.5 h-1.5 rounded-full animate-ping" style={{ backgroundColor: COLORS.primary }}></span>
            Frontend Design Spec
          </div>
          <h1 className="text-6xl lg:text-8xl font-black text-slate-900 leading-[0.95] mb-6 tracking-tighter">
            AI-First <br/>
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: `linear-gradient(to right, ${COLORS.primary}, #8B5CF6)` }}>Experience.</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl mx-auto font-medium">
            A high-fidelity frontend prototype of the MANAS360 Unified ecosystem, featuring optimized UI components and responsive UX patterns.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => onNavigate('pricing')} className="px-10 py-5 rounded-full text-white font-black text-lg transition-all shadow-2xl hover:opacity-90" style={{ backgroundColor: COLORS.primary, boxShadow: `0 10px 40px -10px ${COLORS.primary}80` }}>
              View UI Plans
            </button>
            <button onClick={() => onNavigate('product')} className="px-10 py-5 rounded-full border-2 bg-white text-slate-900 font-black text-lg hover:bg-slate-50 transition-all" style={{ borderColor: COLORS.primary }}>
              Frontend Stack
            </button>
          </div>
        </div>
      </header>

      {/* Performance Benchmarks - Light Theme */}
      <section className="px-8 py-24 bg-white text-slate-900 rounded-[3rem] mx-4 mb-12 shadow-xl border border-blue-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter">UI Performance Metrics</h2>
            <p className="text-slate-500">Frontend-specific benchmarks for high-responsiveness support interfaces.</p>
          </div>
          <div className="grid md:grid-cols-5 gap-8">
            {SUCCESS_METRICS.map((m, i) => (
              <div key={i} className="p-8 rounded-[2.5rem] bg-blue-50/20 border border-blue-100 text-center hover:bg-blue-50/40 transition-all group">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-6 bg-white shadow-sm group-hover:bg-blue-50 transition-colors" style={{ color: COLORS.primary }}>
                  <i className={`fas fa-${m.icon}`}></i>
                </div>
                <div className="text-3xl font-black mb-2 text-slate-900">{m.target}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-4">{m.label}</div>
                <div className="w-full h-1.5 bg-slate-200/50 rounded-full overflow-hidden">
                   <div className="h-full rounded-full transition-all duration-1000" style={{ backgroundColor: COLORS.primary, width: m.target.includes('%') ? m.target : '75%' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );

  const TechStackView = () => (
    <section className="px-8 py-20 max-w-7xl mx-auto rounded-[3rem] my-8" style={{ backgroundColor: COLORS.background }}>
      <div className="mb-12">
        <h2 className="text-4xl font-black mb-4 text-slate-900 uppercase">Frontend Architecture</h2>
        <p className="text-slate-600">The modern UI stack powering the MANAS360 customer experience.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {[
          { comp: "UI Core", tech: "React 19 + TypeScript", icon: "react" },
          { comp: "State Mgmt", tech: "React Context + Hooks", icon: "layer-group" },
          { comp: "Styling", tech: "Tailwind CSS (Utility-First)", icon: "palette" },
          { comp: "Icons", tech: "FontAwesome 6 (Pro)", icon: "icons" },
          { comp: "Animations", tech: "CSS3 + Tailwind Keyframes", icon: "wind" },
          { comp: "Communication", tech: "Native WebSocket API", icon: "satellite-dish" },
          { comp: "Type Safety", tech: "Strict TypeScript Interfaces", icon: "shield-check" },
          { comp: "Bundling", tech: "Vite / ES Modules", icon: "box-open" },
          { comp: "Asset Loading", tech: "Optimized Lazy Loading", icon: "images" },
        ].map((item, i) => (
          <div key={i} className="p-6 bg-white border border-blue-50 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mb-4" style={{ color: COLORS.primary }}>
              <i className={`fas fa-${item.icon}`}></i>
            </div>
            <div className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{item.comp}</div>
            <div className="text-lg font-bold text-slate-900">{item.tech}</div>
          </div>
        ))}
      </div>
      
      {/* UI State Preview - Light Theme */}
      <div className="bg-white rounded-[2.5rem] p-12 text-slate-900 overflow-hidden relative shadow-2xl border border-blue-100">
        <div className="relative z-10">
          <h3 className="text-2xl font-black mb-6 uppercase tracking-widest text-slate-900">Application State Schema</h3>
          <div className="grid md:grid-cols-2 gap-12 font-mono text-sm">
            <div>
              <div className="mb-2 font-bold" style={{ color: COLORS.primary }}>// Conversation State</div>
              <pre className="whitespace-pre-wrap bg-blue-50/30 p-4 rounded-2xl border border-blue-100 text-slate-700">
{`interface UIConversation {
  isOpen: boolean;
  status: 'active' | 'escalated';
  messages: Message[];
  activeAgent?: AgentMeta;
  loading: boolean;
  currentInput: string;
}`}
              </pre>
            </div>
            <div>
              <div className="text-violet-600 mb-2 font-bold">// Theme Configuration</div>
              <pre className="whitespace-pre-wrap bg-blue-50/30 p-4 rounded-2xl border border-blue-100 text-slate-700">
{`const THEME_CONFIG = {
  primaryColor: '#0061FF',
  bgColor: '#EBF5FF',
  borderRadius: '2.5rem',
  fontFamily: 'Inter, sans-serif'
};`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  const AIPipelineView = () => (
    <section className="px-8 py-20 max-w-7xl mx-auto rounded-[3rem] my-8" style={{ backgroundColor: COLORS.background }}>
      <div className="mb-16">
        <h2 className="text-4xl font-black mb-4 text-slate-900 uppercase">User Experience Journey</h2>
        <p className="text-slate-600">The logical flow of user interactions through the AI-first interface.</p>
      </div>
      
      <div className="flex flex-col gap-8 relative">
        <div className="absolute left-[39px] top-0 bottom-0 w-1 bg-blue-200/50 hidden md:block"></div>
        {[
          { step: "Phase 1", title: "Intake & Triage", tech: "Widget Initialization", desc: "User opens the pill-shaped widget and is greeted with customized quick actions.", icon: "door-open", color: "blue" },
          { step: "Phase 2", title: "Interactive Dialog", tech: "Instant Feedback UI", desc: "User types queries and receives near-instant visual feedback from the AI core.", icon: "comments", color: "blue" },
          { step: "Phase 3", title: "Visual Resolution", tech: "Rich Media Cards", desc: "The UI renders KB articles or pricing tables directly in the conversation flow.", icon: "id-card", color: "blue" },
          { step: "Phase 4", title: "Seamless Escalation", tech: "Handoff UI Transition", desc: "Visual transition from AI bot to human agent status including live typing indicators.", icon: "people-arrows", color: "violet" },
        ].map((item, i) => (
          <div key={i} className="flex gap-8 items-start relative">
            <div className={`w-20 h-20 rounded-full flex-shrink-0 flex items-center justify-center text-white z-10 shadow-lg ${
              item.color === 'blue' ? '' : 
              item.color === 'violet' ? 'bg-violet-500' : 'bg-slate-700'
            }`} style={{ backgroundColor: item.color === 'blue' ? COLORS.primary : undefined }}>
              <i className={`fas fa-${item.icon} text-2xl`}></i>
            </div>
            <div className="pt-2">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-xs font-black uppercase tracking-widest text-slate-400">{item.step}</span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-white text-slate-600 border border-blue-100">{item.tech}</span>
              </div>
              <h4 className="text-2xl font-black text-slate-900 mb-2">{item.title}</h4>
              <p className="text-slate-600 max-w-2xl leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  const PricingView = () => (
    <section className="px-8 py-20 max-w-7xl mx-auto rounded-[3rem] my-8" style={{ backgroundColor: COLORS.background }}>
      <div className="text-center mb-16">
        <h2 className="text-4xl font-black mb-4 text-slate-900 uppercase">UI Licensing Plans</h2>
        <p className="text-slate-600 font-medium">Pricing for the MANAS360 frontend component library.</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { name: "Starter", price: "$0", features: ["Single Widget Instance", "Basic Theme Customization", "Community Documentation", "React Components"], active: false },
          { name: "Pro Library", price: "$199", features: ["Unlimited UI Instances", "Full Source Code Access", "Figma Design System", "Priority UI Support", "Custom Branding Pack"], active: true },
          { name: "Enterprise SDK", price: "Custom", features: ["White-label SDK", "Dedicated UX Consultant", "Custom Component Dev", "SLA Support", "Advanced Animations"], active: false },
        ].map((plan, i) => (
          <div key={i} className={`p-10 rounded-[2.5rem] border bg-white transition-all relative overflow-hidden ${plan.active ? 'border-blue-500 shadow-2xl scale-105 z-10' : 'border-blue-100 shadow-sm'}`}>
            {plan.active && <div className="absolute top-0 right-0 text-white px-6 py-1 font-black text-[10px] uppercase tracking-widest rounded-bl-xl shadow-lg" style={{ backgroundColor: COLORS.primary }}>Best Value</div>}
            <div className="text-lg font-black text-slate-900 mb-2">{plan.name}</div>
            <div className="flex items-baseline gap-1 mb-8">
              <span className="text-5xl font-black text-slate-900">{plan.price}</span>
              {plan.price !== 'Custom' && <span className="text-slate-400 font-bold">/license</span>}
            </div>
            <ul className="space-y-4 mb-10">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-center gap-3 text-sm font-medium text-slate-600">
                  <i className="fas fa-check-circle" style={{ color: COLORS.primary }}></i>
                  {f}
                </li>
              ))}
            </ul>
            <button className={`w-full py-4 rounded-full font-black uppercase tracking-widest text-xs transition-all shadow-lg hover:opacity-90 ${
              plan.active ? 'text-white' : 'bg-slate-900 text-white'
            }`} style={{ backgroundColor: plan.active ? COLORS.primary : undefined }}>
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: COLORS.background }}>
      <Navigation />
      <main className="animate-in fade-in duration-500">
        {currentView === 'home' && <HomeView />}
        {currentView === 'product' && <TechStackView />}
        {currentView === 'solutions' && <AIPipelineView />}
        {currentView === 'pricing' && <PricingView />}
        {currentView === 'enterprise' && (
           <section className="px-8 py-32 max-w-7xl mx-auto text-center rounded-[3rem] my-8" style={{ backgroundColor: COLORS.background }}>
             <h2 className="text-5xl font-black mb-6 uppercase tracking-widest">Enterprise UX Solutions</h2>
             <p className="text-slate-500 max-w-2xl mx-auto">High-performance interface designs for global enterprise scale. Integrated with your brand identity.</p>
             <button onClick={() => onNavigate('home')} className="mt-12 px-10 py-4 rounded-full text-white font-black uppercase tracking-widest text-sm hover:opacity-90 shadow-xl transition-all" style={{ backgroundColor: COLORS.primary }}>
               Return Home
             </button>
           </section>
        )}
      </main>

      <footer className="px-8 py-16 bg-white/50 backdrop-blur-sm border-t border-blue-100 text-center">
        <p className="text-slate-400 text-xs font-black uppercase tracking-[0.5em]">© 2026 MANAS360 • Story 11.x Compliant UX</p>
      </footer>

      <SupportWidget />
    </div>
  );
};
