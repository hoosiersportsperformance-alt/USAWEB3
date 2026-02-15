import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, 
  X, 
  ShieldCheck, 
  Zap, 
  Users, 
  Trophy, 
  ChevronRight, 
  Instagram, 
  Twitter, 
  Facebook, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight,
  MessageSquare,
  Sparkles,
  Send,
  Loader2,
  Image as ImageIcon,
  Key,
  Quote,
  Play,
  Activity,
  Maximize2,
  Settings2,
  Target,
  Dna,
  Layers,
  Download,
  Focus,
  Award,
  Star,
  Clock,
  Calendar
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { STANDARDS, STANDARDS_INTRO, TRAINING_PROGRAMS, COLORS, NAVBAR_LOGO_URL, HERO_BACKGROUND_IMAGE, IMAGES, OUR_REASON_VIDEOS } from './constants';

const BASEBALL_BUTTON_IMAGE = 'https://res.cloudinary.com/dc3xqv19b/image/upload/v1771079882/shiny-baseball-button-icon-vector-1725984_fb8dyd.avif';
const WES_WHISLER_IMAGE = 'https://res.cloudinary.com/dc3xqv19b/image/upload/v1771046824/Screenshot_2026-02-14_at_12.26.38_AM_rngbmo.png';
const BOOKING_LINK = 'https://wes.skedda.com/booking';

// --- Types ---

interface VisualPopup {
  type: string;
  title: string;
  prompt: string;
}

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  popups?: Record<string, VisualPopup>;
}

interface PresetTemplate {
  id: string;
  label: string;
  icon: React.ReactNode;
  prompt: string;
}

// --- Constants & Configs ---

const VISUAL_PRESETS: PresetTemplate[] = [
  { 
    id: 'hitting', 
    label: 'Hitting', 
    icon: <Zap size={14} />, 
    prompt: 'Ultra-high detail biomechanical analysis of an elite baseball hitter at the point of contact. Technical focus on the kinetic chain: firm front leg block, 90-degree rear leg angle, palm-up/palm-down hand position, and "V" shape in the arms. Visual highlight on bat-path entry and barrel-to-ball alignment with cinematic lighting.' 
  },
  { 
    id: 'pitching', 
    label: 'Pitching', 
    icon: <Target size={14} />, 
    prompt: 'Professional technical render of a pitcher at maximum external rotation. Biomechanical markers: 90-degree elbow height, lead leg extension for energy transfer, hip-shoulder separation (the "X-Factor"), and uphill shoulder orientation. Clear focus on the drive leg pushing off the rubber with dirt flying.' 
  },
  { 
    id: 'fielding', 
    label: 'Fielding', 
    icon: <Layers size={14} />, 
    prompt: 'Instructional view of an elite infielder at the "funnel" stage of a ground ball. Technical requirements: flat back, eyes behind the glove, "triangle" footwork setup, and glove open to the ball at the midline. Detailed focus on soft hands and the transfer to the throwing hand near the chest.' 
  },
  { 
    id: 'baserunning', 
    label: 'Base Running', 
    icon: <Activity size={14} />, 
    prompt: 'Technical capture of a base runner at the peak of the second step of a sprint. High-intensity biomechanics: 45-degree body lean for force application, explosive arm drive with hands passing the face, low heel recovery, and triple extension (ankle, knee, hip) of the drive leg.' 
  }
];

// --- Sub-components ---

const NavLinkContent = ({ name }: { name: string }) => {
  const redNames = ['Standards', 'Inside The Zone', 'Baseball IQ'];
  if (redNames.includes(name)) {
    return <span style={{ color: COLORS.CRIMSON }}>{name}</span>;
  }
  return <>{name}</>;
};

const SectionHeader = ({ subtitle, title, centered = true, light = false }: any) => (
  <div className={`mb-12 sm:mb-20 ${centered ? 'text-center' : 'text-left'}`}>
    <h2 className={`text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight mb-3 sm:mb-4 leading-tight ${light ? 'text-white' : 'text-[#0A192F]'}`}>
      {title}
    </h2>
    <span className={`font-medium uppercase tracking-[0.4em] sm:tracking-[0.8em] text-[10px] sm:text-[14px] block mb-4 sm:mb-6 ${centered ? 'sm:translate-x-[0.4em]' : ''} ${light ? 'text-white/60' : 'text-[#FF1E1E]'}`}>
      {subtitle}
    </span>
    <div className={`h-1 w-10 sm:w-12 bg-[#FF1E1E] ${centered ? 'mx-auto' : ''}`}></div>
  </div>
);

// --- AI Components ---

const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Elite AI Lab online. Describe a specific mechanic, technical deficiency, or advanced drill you want to optimize. I am programmed with pro-grade biomechanical data to enhance your output.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [popupLoading, setPopupLoading] = useState<string | null>(null);
  const [popupImages, setPopupImages] = useState<Record<string, string>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, popupImages, popupLoading]);

  const extractJson = (text: string) => {
    try {
      const match = text.match(/\{[\s\S]*"visualPopups"[\s\S]*\}/);
      if (match) {
        const jsonStr = match[0];
        const data = JSON.parse(jsonStr);
        const cleanText = text.replace(jsonStr, '').trim();
        return { cleanText, popups: data.visualPopups };
      }
    } catch (e) {
      console.error("Failed to parse visual popups JSON", e);
    }
    return { cleanText: text, popups: null };
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-3-pro-preview',
        config: {
          systemInstruction: `You are the USAthletic Elite AI Lab, a High-Performance Baseball Biomechanics Specialist. 
          Your mission is to provide professional-grade, actionable instruction to serious athletes and coaches.
          
          RULES:
          1. STRUCTURE: Analyze movement through the Kinetic Chain (Ground Force -> Hip/Torso Separation -> Delivery).
          2. TERMINOLOGY: Use advanced coaching terms (e.g., Scap Load, Uphill Shoulder, Firm Front Side, Bat Path Entry, Kinetic Sequencing).
          3. FEEDBACK: Be direct, objective, and evidence-based.
          4. DRILLS: Every response must include at least one "High-Transfer Drill" with specific set-up and objective.
          5. VISUALS: Always suggest technical visuals in the JSON format below to illustrate mechanics.
          
          RESPONSE FORMAT:
          - Biomechanical Breakdown
          - Common Leak (What goes wrong)
          - Elite Adjustment
          - Pro-Transfer Drill
          - JSON Visual Request: {"visualPopups": {"mechanic_view": {"title": "Technical Mechanic View", "prompt": "Technical close-up showing [specific mechanic details]"}}}`,
        },
      });
      const response = await chat.sendMessage({ message: userMessage });
      const { cleanText, popups } = extractJson(response.text || "");
      
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: cleanText || "Analysis complete. Review the technical data provided.",
        popups 
      }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "System recalibrating. Focus on your foundational process while I reconnect to the database." }]);
    } finally {
      setLoading(false);
    }
  };

  const generatePopupVisual = async (msgIndex: number, popupKey: string, prompt: string) => {
    const uniqueKey = `${msgIndex}-${popupKey}`;
    if (popupImages[uniqueKey] || popupLoading === uniqueKey) return;
    
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await (window as any).aistudio.openSelectKey();
      return;
    }

    setPopupLoading(uniqueKey);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: `Instructional technical baseball training visual for high-performance development. 
        Focus: ${prompt}. 
        Style: Professional sports photography, cinematic lighting, 8k resolution, photorealistic, intense focus on biomechanical accuracy.` }] },
        config: { imageConfig: { aspectRatio: "16:9", imageSize: "1K" } },
      });

      const candidates = (response as any).candidates;
      if (candidates?.[0]?.content?.parts) {
        for (const part of candidates[0].content.parts) {
          if (part.inlineData) {
            setPopupImages(prev => ({ ...prev, [uniqueKey]: `data:image/png;base64,${part.inlineData.data}` }));
            break;
          }
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setPopupLoading(null);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen ? (
        <div className="bg-white w-[350px] sm:w-[500px] h-[700px] shadow-2xl border border-slate-200 flex flex-col rounded-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-[#0A192F] p-4 flex justify-between items-center border-b border-[#FF1E1E]/30">
            <div className="flex items-center gap-2">
              <Activity className="text-[#FF1E1E] animate-pulse" size={18} />
              <span className="text-white font-black uppercase tracking-widest text-xs">Elite AI Lab Dashboard</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-8 bg-slate-50 no-scrollbar">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[95%] p-5 text-sm leading-relaxed rounded-sm ${msg.role === 'user' ? 'bg-[#FF1E1E] text-white font-bold' : 'bg-white text-[#0A192F] shadow-sm font-medium border border-slate-100'}`}>
                  <div className="whitespace-pre-wrap mb-4">{msg.text}</div>
                  {msg.popups && (
                    <div className="mt-6 pt-6 border-t border-slate-100 space-y-4">
                      {Object.entries(msg.popups).map(([key, popup]) => {
                        const uniqueKey = `${i}-${key}`;
                        const isGenerated = !!popupImages[uniqueKey];
                        const isLoading = popupLoading === uniqueKey;
                        return (
                          <div key={key} className="space-y-2">
                            <button 
                              onClick={() => generatePopupVisual(i, key, popup.prompt)}
                              className="w-full flex items-center justify-between p-3 rounded-sm border bg-white border-[#FF1E1E]/20 hover:border-[#FF1E1E] transition-colors"
                            >
                              <div className="flex items-center gap-2">
                                <ImageIcon size={14} className="text-[#FF1E1E]" />
                                <span className="font-black uppercase tracking-widest text-[9px]">{popup.title}</span>
                              </div>
                              {isLoading ? <Loader2 size={14} className="animate-spin text-[#FF1E1E]" /> : <Sparkles size={14} className="text-[#FF1E1E]" />}
                            </button>
                            {isGenerated && <img src={popupImages[uniqueKey]} className="w-full rounded-sm shadow-md animate-in fade-in slide-in-from-top-2" />}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
               <div className="flex justify-start">
                 <div className="bg-white p-4 shadow-sm border border-slate-100 rounded-sm">
                   <Loader2 className="animate-spin text-[#FF1E1E]" />
                 </div>
               </div>
            )}
          </div>
          <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Query technical data..."
              className="flex-1 text-sm outline-none border-b border-slate-200 focus:border-[#FF1E1E] py-2 transition-colors"
            />
            <button onClick={handleSend} className="bg-[#0A192F] text-white p-3 rounded-sm hover:bg-[#1B263B] transition-all">
              <Send size={18} />
            </button>
          </div>
        </div>
      ) : (
        <button onClick={() => setIsOpen(true)} className="bg-[#0A192F] text-white p-4 rounded-full border-2 border-[#FF1E1E] hover:scale-110 transition-transform shadow-xl"><Activity className="text-[#FF1E1E]" /></button>
      )}
    </div>
  );
};

const AIImageLab = () => {
  const [prompt, setPrompt] = useState('');
  const [cameraAngle, setCameraAngle] = useState('Technical Detail (Macro)');
  const [lighting, setLighting] = useState('Cinematic Studio');
  const [athleteType, setAthleteType] = useState('Elite Performance');
  const [visualType, setVisualType] = useState('Mechanical Detail (Grip/Hand)');
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [hasKey, setHasKey] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    const checkKey = async () => {
      const selected = await (window as any).aistudio.hasSelectedApiKey();
      setHasKey(selected);
    };
    checkKey();
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim() || loading) return;
    setLoading(true);

    const statuses = [
      "Isolating Biomechanical Parameters...",
      "Analyzing Kinetic Force Vectors...",
      "Rendering Joint Articulation...",
      "Finalizing Elite Instructional Visual..."
    ];
    let statusIndex = 0;
    const statusInterval = setInterval(() => {
      setStatusMessage(statuses[statusIndex % statuses.length]);
      statusIndex++;
    }, 2000);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const technicalContext = visualType === 'Mechanical Detail (Grip/Hand)' 
        ? "Macro-focus photography intensely centered on hand-to-ball interface or grip mechanics. Clear visibility of finger pressure points and seam alignment."
        : "Full kinetic chain view showing the total body movement. Emphasize energy transfer from the ground up through the core and to the extremities.";

      const finalPrompt = `Professional technical baseball developmental visual. 
      Subject: ${prompt}. ${technicalContext}.
      Style: High-fidelity sports photography, 8k resolution, cinematic lighting to highlight muscle definition and mechanical precision.
      Perspective: ${cameraAngle}. Athlete Quality: ${athleteType}. Lighting Environment: ${lighting}.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: { parts: [{ text: finalPrompt }] },
        config: { imageConfig: { aspectRatio: "16:9", imageSize: "1K" } },
      });

      const candidates = (response as any).candidates;
      if (candidates?.[0]?.content?.parts) {
        for (const part of candidates[0].content.parts) {
          if (part.inlineData) {
            setImage(`data:image/png;base64,${part.inlineData.data}`);
            break;
          }
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      clearInterval(statusInterval);
      setStatusMessage("");
    }
  };

  const selectPreset = (preset: PresetTemplate) => {
    setPrompt(preset.prompt);
    if (preset.id === 'hitting') setVisualType('Mechanical Detail (Grip/Hand)');
    else setVisualType('Full Body Mechanics (Kinetic Chain)');
  };

  return (
    <section className="py-24 bg-[#0A192F] text-white border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03]">
        <div className="absolute top-10 left-10 border-l border-t w-40 h-40 border-white" />
        <div className="absolute bottom-10 right-10 border-r border-b w-40 h-40 border-white" />
      </div>

      <div className="max-w-7xl mx-auto px-4 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        <div className="lg:col-span-5 space-y-8">
          <SectionHeader subtitle="Elite Lab Visualization" title="Performance AI Lab" centered={false} light />
          
          <div className="grid grid-cols-2 gap-2 mb-6">
            {VISUAL_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => selectPreset(preset)}
                className="flex items-center gap-2 p-3 text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 hover:border-[#FF1E1E] transition-all rounded-sm"
              >
                <span className="text-[#FF1E1E]">{preset.icon}</span>
                {preset.label}
              </button>
            ))}
          </div>

          <div className="bg-white/5 p-6 space-y-6 rounded-sm border border-white/10">
            <div className="space-y-2">
              <label className="text-[9px] font-black uppercase text-white/40">Technical Parameters</label>
              <textarea 
                value={prompt} onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-white/5 border border-white/10 text-white p-4 h-32 rounded-sm text-sm outline-none focus:border-[#FF1E1E] transition-colors"
                placeholder="Describe a technical mechanic or high-transfer drill..."
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase text-white/40">Perspective</label>
                <select 
                  value={cameraAngle} onChange={(e) => setCameraAngle(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white p-2 text-[10px] rounded-sm appearance-none outline-none"
                >
                  <option className="bg-[#0A192F]">Technical Detail (Macro)</option>
                  <option className="bg-[#0A192F]">Open Side (90°)</option>
                  <option className="bg-[#0A192F]">Catchers View</option>
                  <option className="bg-[#0A192F]">Pitcher's View</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase text-white/40">Lighting</label>
                <select 
                  value={lighting} onChange={(e) => setLighting(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white p-2 text-[10px] rounded-sm appearance-none outline-none"
                >
                  <option className="bg-[#0A192F]">Cinematic Studio</option>
                  <option className="bg-[#0A192F]">High Noon Contrast</option>
                  <option className="bg-[#0A192F]">Stadium Night Lights</option>
                </select>
              </div>
            </div>

            <button 
              onClick={handleGenerate} disabled={loading}
              className="w-full bg-[#FF1E1E] py-4 font-black uppercase tracking-widest rounded-sm hover:bg-white hover:text-[#0A192F] transition-all flex items-center justify-center gap-3"
            >
              {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
              {loading ? "Optimizing Render..." : "Generate Mechanic"}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col">
          <div className="bg-white/5 p-4 border-b border-white/10 flex justify-between items-center rounded-t-sm">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${loading ? 'bg-yellow-500 animate-pulse' : 'bg-green-500'}`} />
              <span className="text-white/40 font-black uppercase tracking-widest text-[8px]">Processor Status: {loading ? 'Computing Biomechanics' : 'System Ready'}</span>
            </div>
            <span className="text-white/20 font-black text-[8px] uppercase">Instructional: Lab_V5.0_PRO</span>
          </div>
          
          <div className="bg-black/40 border-x border-b border-white/10 rounded-b-sm aspect-video flex items-center justify-center overflow-hidden relative">
            {image ? (
              <img src={image} className="w-full h-full object-contain animate-in fade-in zoom-in duration-1000 p-4" />
            ) : (
              <div className="text-center p-12 max-w-xs">
                <ImageIcon size={64} className="text-white/5 mx-auto mb-4" />
                <p className="text-white/20 text-[10px] font-black uppercase tracking-widest leading-loose">Initialize technical parameters to render elite training visual.</p>
              </div>
            )}
            
            {loading && (
              <div className="absolute inset-0 bg-[#0A192F]/80 backdrop-blur-sm flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Loader2 className="animate-spin text-[#FF1E1E] mx-auto" size={48} />
                  <p className="text-white font-black uppercase tracking-[0.2em] text-[10px] animate-pulse">{statusMessage}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Page Sections ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Standards', href: '#standards' },
    { name: 'Training', href: '#training' },
    { name: 'Baseball IQ', href: '#iq' },
    { name: 'Teams', href: '#teams' },
    { name: 'Inside The Zone', href: '#zone' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'bg-white py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-[1600px] mx-auto px-4 lg:px-12 flex items-center justify-between">
        <div className="hidden md:flex flex-1 space-x-12">
          {navLinks.slice(0, 3).map((link) => (
            <a key={link.name} href={link.href} className={`text-[12px] font-extrabold uppercase tracking-[0.35em] ${scrolled ? 'text-[#0A192F]' : 'text-white'}`}><NavLinkContent name={link.name} /></a>
          ))}
        </div>
        <div className="px-14">
          <a href="#"><img src={NAVBAR_LOGO_URL} alt="USA" className={scrolled ? 'h-16' : 'h-24'} style={{ transform: 'scale(1.5)', transformOrigin: 'center' }} /></a>
        </div>
        <div className="hidden md:flex flex-1 justify-end items-center space-x-12">
          {navLinks.slice(3).map((link) => (
            <a key={link.name} href={link.href} className={`text-[12px] font-extrabold uppercase tracking-[0.35em] ${scrolled ? 'text-[#0A192F]' : 'text-white'}`}><NavLinkContent name={link.name} /></a>
          ))}
          <a 
            href={BOOKING_LINK} 
            target="_blank" 
            rel="noopener noreferrer" 
            className={`px-8 py-3 text-[15px] font-black uppercase transition-all bg-white text-[#FF1E1E] border border-[#FF1E1E] shadow-sm hover:bg-[#FF1E1E] hover:text-white`}
          >
            Member Training Access
          </a>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className={`md:hidden ${scrolled ? 'text-[#0A192F]' : 'text-white'}`}><Menu size={24} /></button>
      </div>
      {/* Mobile Menu --- */}
      {isOpen && (
        <div className="fixed inset-0 bg-white z-[60] p-6 flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <img src={NAVBAR_LOGO_URL} className="h-12" style={{ transform: 'scale(1.5)', transformOrigin: 'center' }} />
            <button onClick={() => setIsOpen(false)} className="text-[#0A192F]"><X size={32} /></button>
          </div>
          <div className="space-y-6">
            {navLinks.map(link => <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-3xl font-black block uppercase italic tracking-tighter"><NavLinkContent name={link.name} /></a>)}
          </div>
          <a 
            href={BOOKING_LINK} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="mt-auto w-full bg-white text-[#FF1E1E] border-2 border-[#FF1E1E] py-5 text-center font-black uppercase text-lg italic"
          >
            Member Training Access
          </a>
        </div>
      )}
    </nav>
  );
};

const Hero = () => (
  <div className="relative min-h-screen bg-[#0A192F] flex flex-col items-center justify-center overflow-hidden">
    <img src={HERO_BACKGROUND_IMAGE} className="absolute inset-0 w-full h-full object-cover opacity-10" />
    <div className="relative z-10 text-center space-y-12 px-4">
      <div className="inline-flex items-center gap-4 reveal" style={{ animationDelay: '0.1s' }}>
        <div className="h-[1px] w-20 bg-white/30 hidden sm:block"></div>
        <span className="text-white font-black uppercase tracking-[0.4em] sm:tracking-[1em] text-[10px] italic">The Strike Zone</span>
        <div className="h-[1px] w-20 bg-white/30 hidden sm:block"></div>
      </div>
      <h1 className="flex flex-col reveal" style={{ animationDelay: '0.3s' }}>
        <span className="text-white text-6xl md:text-9xl font-bold uppercase tracking-tight antialiased">USAthletic</span>
        <span className="text-[#FF1E1E] text-xl md:text-4xl font-medium uppercase tracking-[0.4em] sm:tracking-[0.8em] mt-2">Baseball</span>
      </h1>
      <p className="text-slate-300 max-w-2xl mx-auto italic reveal" style={{ animationDelay: '0.5s' }}>Forging the next generation of American leaders on the diamond through discipline and precision training.</p>
      <div className="flex flex-col sm:flex-row gap-6 justify-center items-center reveal" style={{ animationDelay: '0.7s' }}>
        <a href="#contact" className="px-12 py-4 bg-[#FF1E1E] text-white font-black uppercase italic hover:bg-white hover:text-[#0A192F] transition-all w-full sm:w-auto">Start Training</a>
        <a href="#training" className="px-12 py-4 border border-white/20 text-white font-black uppercase italic hover:bg-white/10 transition-all w-full sm:w-auto">Explore Programs</a>
      </div>
    </div>
  </div>
);

const LeadershipSection = () => (
  <section id="leadership" className="py-24 bg-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
      <div className="relative">
        <div className="aspect-[4/5] bg-slate-100 rounded-sm overflow-hidden shadow-2xl relative group">
          <img src={WES_WHISLER_IMAGE} alt="Wes Whisler" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
        {/* Badges Overlay */}
        <div className="absolute bottom-6 left-6 flex flex-col gap-2">
           <div className="bg-white p-4 shadow-xl border border-slate-100 flex items-center gap-4 min-w-[200px]">
             <div className="text-[#FF1E1E]"><Award size={20} /></div>
             <div>
               <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">Career Drafted</p>
               <p className="text-[11px] font-bold text-[#0A192F] leading-none">53rd Overall MLB Draft</p>
             </div>
           </div>
           <div className="bg-white p-4 shadow-xl border border-slate-100 flex items-center gap-4 min-w-[200px]">
             <div className="text-[#FF1E1E]"><Star size={20} /></div>
             <div>
               <p className="text-[9px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">State Honor</p>
               <p className="text-[11px] font-bold text-[#0A192F] leading-none">Indiana Mr. Baseball</p>
             </div>
           </div>
        </div>
      </div>
      
      <div className="space-y-8 pt-4">
        <div>
          <h2 className="text-5xl md:text-7xl font-black text-[#0A192F] mb-2 tracking-tight">Wes Whisler</h2>
          <div className="space-y-1">
            <p className="text-[#FF1E1E] text-[11px] font-black uppercase tracking-[0.5em]">Founder & Player Development</p>
            <div className="h-1 w-12 bg-[#FF1E1E] mt-4" />
          </div>
        </div>

        <p className="text-[17px] font-black italic uppercase text-[#0A192F] leading-snug font-condensed tracking-tight">
          "MY APPROACH IS SHAPED BY FIRSTHAND EXPERIENCE AT EVERY LEVEL OF THE GAME. EFFICIENCY IS EARNED THROUGH INTELLIGENCE AND DISCIPLINE."
        </p>

        <p className="text-slate-600 leading-relaxed text-[15px] font-light">
          Wes Whisler is a former Major League Baseball pitcher and veteran of professional baseball for over nine seasons. Selected 53rd overall by the Chicago White Sox, Whisler's career includes stints with the White Sox and Florida Martins organizations at the Major League level. 
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 bg-slate-50 border-l-4 border-[#FF1E1E] rounded-sm">
            <h4 className="text-[10px] font-black uppercase text-[#FF1E1E] mb-2 tracking-widest">Collegiate</h4>
            <p className="text-[13px] font-bold text-[#0A192F]">UCLA NCAA Division I</p>
          </div>
          <div className="p-5 bg-slate-50 border-l-4 border-[#FF1E1E] rounded-sm">
            <h4 className="text-[10px] font-black uppercase text-[#FF1E1E] mb-2 tracking-widest">Summer League</h4>
            <p className="text-[13px] font-bold text-[#0A192F]">Outstanding Pro Prospect (CCBL)</p>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-100">
           <h4 className="text-[11px] font-black uppercase tracking-widest text-[#0A192F]">Professional Philosophy</h4>
           <div className="grid grid-cols-2 gap-y-3">
              {['Efficient Mechanics', 'High-Stakes Accountability', 'Intelligent Training', 'Long-Term Athlete Development'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-[#FF1E1E] rounded-full" />
                  <span className="text-xs font-bold text-slate-500 italic uppercase tracking-tighter">{item}</span>
                </div>
              ))}
           </div>
        </div>

        <div className="pt-8 flex items-center justify-between">
           <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">Resident of Noblesville, IN</p>
           <a href="mailto:wwbaseball@gmail.com" className="flex items-center gap-2 text-[#FF1E1E] font-black uppercase tracking-widest text-[10px] hover:gap-3 transition-all">
             Book A Session <ArrowRight size={14} />
           </a>
        </div>
      </div>
    </div>
  </section>
);

const InsideTheZoneSection = () => (
  <section id="zone" className="py-24 bg-[#FAFAFA] border-t border-slate-100">
    <div className="max-w-7xl mx-auto px-4 lg:px-12">
      <SectionHeader subtitle="FACILITY & MEMBERSHIPS" title="Inside The Zone" />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        <div className="lg:col-span-5 bg-[#0A192F] text-white p-10 rounded-sm shadow-2xl">
          <h3 className="text-2xl font-black uppercase italic mb-8 flex items-center gap-3">
            <Target className="text-[#FF1E1E]" /> Facility Operations
          </h3>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="shrink-0 w-8 h-8 bg-[#FF1E1E] flex items-center justify-center rounded-sm"><MapPin size={16} /></div>
              <p className="text-sm font-medium leading-relaxed italic opacity-90">
                The premier indoor facility: <span className="text-[#FF1E1E] font-black not-italic">The Strike Zone</span>.
              </p>
            </li>
            <li className="flex gap-4">
              <div className="shrink-0 w-8 h-8 bg-[#FF1E1E] flex items-center justify-center rounded-sm"><Clock size={16} /></div>
              <p className="text-sm font-medium leading-relaxed italic opacity-90">
                24/7/365 access available. Operating with individual and team memberships.
              </p>
            </li>
            <li className="flex gap-4">
              <div className="shrink-0 w-8 h-8 bg-[#FF1E1E] flex items-center justify-center rounded-sm"><Users size={16} /></div>
              <p className="text-sm font-medium leading-relaxed italic opacity-90">
                Individual/group lessons (30/60 min). Focused on <span className="text-white font-black not-italic">Pitching, Hitting, and Fielding</span>.
              </p>
            </li>
          </ul>
        </div>
        
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white p-8 border-t-4 border-[#FF1E1E] shadow-xl rounded-sm hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <h4 className="font-black uppercase italic text-[#0A192F]">Summer Break</h4>
              <span className="text-[#FF1E1E] font-black">$150</span>
            </div>
            <p className="text-slate-500 text-[10px] mb-6 uppercase tracking-widest font-black">3 Month Membership</p>
            <p className="text-xs italic font-bold text-[#0A192F]/70">For college athletes home over break. 24/7 access.</p>
          </div>
          
          <div className="bg-white p-8 border-t-4 border-[#FF1E1E] shadow-xl rounded-sm hover:-translate-y-1 transition-transform">
            <div className="flex justify-between items-start mb-4">
              <h4 className="font-black uppercase italic text-[#0A192F]">Winter Break</h4>
              <span className="text-[#FF1E1E] font-black">$40</span>
            </div>
            <p className="text-slate-500 text-[10px] mb-6 uppercase tracking-widest font-black">4 Month Membership</p>
            <p className="text-xs italic font-bold text-[#0A192F]/70">Seasonal facility usage for returning local athletes.</p>
          </div>
          
          <div className="sm:col-span-2 bg-[#0A192F] text-white p-10 border-l-8 border-[#FF1E1E] rounded-sm relative overflow-hidden group">
            <h4 className="text-2xl font-black uppercase italic mb-2 relative z-10">Annual Family Membership</h4>
            <p className="text-white/40 text-xs mb-8 uppercase tracking-[0.2em] font-black relative z-10">Year-long training for the entire family</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <div className="space-y-3">
                <p className="text-[10px] font-black uppercase tracking-widest text-[#FF1E1E]">Trimester Schedule:</p>
                <ul className="text-xs space-y-2 italic font-medium">
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#FF1E1E] rounded-full"/>Jan 1st - April 30th</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#FF1E1E] rounded-full"/>May 1st - August 30th</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 bg-[#FF1E1E] rounded-full"/>Sept 1st - Year End</li>
                </ul>
              </div>
              <div className="text-right flex flex-col justify-end">
                <p className="text-[#FF1E1E] text-4xl font-black">$375 / Year</p>
                <p className="text-[9px] uppercase tracking-widest opacity-40 mt-1 font-black">Or $150 per trimester</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const TestimonialsSection = () => {
  const individualTestimonials = [
    {
      name: "Marcus Thorne",
      program: "Collegiate Bridge Program",
      quote: "The mental shifts I made here were as important as the physical gains. USAthletic taught me that elite competition is won in the quiet hours of disciplined process.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      name: "Jordan Evans",
      program: "Elite HS Development",
      quote: "Before USAthletic, I just worked hard. Now, I work with intention. The metrics don't lie, and the culture of accountability keeps me at my best every day.",
      image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=200&h=200"
    },
    {
      name: "Elena Rossi",
      program: "Softball Performance Lab",
      quote: "USAthletic is more than a gym; it's a family of high-performers. The standards here pushed me to reach for goals I thought were years away.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white border-t border-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 lg:px-12">
        <SectionHeader subtitle="PARENT & ATHLETE VOICES" title="The Culture of Excellence" />
        
        <div className="max-w-5xl mx-auto bg-[#0A192F] p-8 sm:p-20 shadow-2xl border-l-8 border-[#FF1E1E] relative rounded-sm mb-20">
          <Quote size={160} className="absolute top-8 left-8 text-white/[0.03] -z-0" />
          <p className="text-white text-lg sm:text-3xl font-bold leading-relaxed italic mb-10 relative z-10 tracking-tight">
            &ldquo;USAthletic Baseball is more than a training facility. It is a culture. From day one, the focus is on character, discipline, and doing things the right way. The coaching is intentional, the standards are clear, and the development goes far beyond on field performance. Athletes are challenged to commit to the process, hold themselves accountable, and grow as competitors and as people. USAthletic does not chase shortcuts or hype. They build confidence, consistency, and results the right way.&rdquo;
          </p>
          <div className="flex items-center gap-6 relative z-10">
            <div className="h-1 w-16 bg-[#FF1E1E]"></div>
            <div>
              <h4 className="text-white font-black uppercase text-xl italic">Brian Clarke</h4>
              <p className="text-[#FF1E1E] text-[10px] uppercase tracking-[0.3em] font-black">Parent</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {individualTestimonials.map((t, idx) => (
            <div key={idx} className="group bg-[#FAFAFA] p-10 border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 rounded-sm">
              <div className="flex items-center gap-4 mb-8">
                <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div>
                  <h4 className="text-[#0A192F] font-black uppercase tracking-tight text-sm">{t.name}</h4>
                  <span className="text-[#FF1E1E] font-bold uppercase tracking-widest text-[9px]">{t.program}</span>
                </div>
              </div>
              <p className="text-slate-600 italic text-sm leading-relaxed font-medium">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StandardsSection = () => {
  const getIcon = (iconName: string) => {
    const props = { size: 24, strokeWidth: 1.5, className: "shrink-0 group-hover:scale-110 transition-transform duration-500" };
    switch (iconName) {
      case 'ShieldCheck': return <ShieldCheck {...props} />;
      case 'Zap': return <Zap {...props} />;
      case 'Users': return <Users {...props} />;
      case 'Trophy': return <Trophy {...props} />;
      default: return null;
    }
  };

  return (
    <section id="standards" className="py-16 sm:py-32 bg-[#FAFAFA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <SectionHeader subtitle="THE CORE VALUES" title="Uncompromising Standards" />

        <div className="max-w-4xl mx-auto mb-20 text-center">
          <h3 className="text-2xl sm:text-4xl font-black text-[#0A192F] uppercase mb-6 leading-tight font-condensed italic">
            {STANDARDS_INTRO.headline}
          </h3>
          <p className="text-slate-600 leading-relaxed text-sm sm:text-lg mb-8 font-light">
            {STANDARDS_INTRO.body}
          </p>
          <div className="inline-block bg-[#0A192F] text-white px-8 py-4 text-3xl sm:text-4xl font-black tracking-[0.2em] italic shadow-2xl rounded-sm">
            {STANDARDS_INTRO.equation}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {STANDARDS.map((std, idx) => (
            <div 
              key={idx} 
              className="group bg-white p-8 sm:p-10 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-1 relative flex flex-col rounded-sm"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="text-[#FF1E1E]">
                  {getIcon(std.icon)}
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-[#0A192F] uppercase tracking-tight leading-none font-condensed italic">
                  {std.id}. {std.title}
                </h3>
              </div>
              {std.description && (
                <p className="text-slate-500 text-[13px] leading-relaxed mb-6 font-medium italic border-l-2 border-[#FF1E1E]/10 pl-4">
                  {std.description}
                </p>
              )}
              {std.bullets && (
                <ul className="space-y-3 mb-6">
                  {std.bullets.map((bullet, i) => (
                    <li key={i} className="flex gap-3 text-[13px] leading-relaxed text-slate-500 font-medium italic">
                      <span className="text-[#FF1E1E] font-bold">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {std.footer && (
                <p className="mt-auto text-[12px] font-black text-[#0A192F] uppercase tracking-widest pt-6 border-t border-slate-50">
                  {std.footer}
                </p>
              )}
              <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-[#FF1E1E] group-hover:w-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const OurReasonSection = () => (
  <section id="reason" className="py-24 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
      <SectionHeader subtitle="WHY WE LEAD" title="OUR REASON" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-20">
        {OUR_REASON_VIDEOS.map((video, idx) => (
          <div key={idx} className="flex flex-col group">
            <div className="relative aspect-video bg-slate-100 shadow-lg overflow-hidden mb-8 rounded-sm">
              <iframe
                src={`https://player.vimeo.com/video/${video.id}?title=0&byline=0&portrait=0`}
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                allow="autoplay; fullscreen"
                allowFullScreen
                title={video.title}
              ></iframe>
            </div>
            <div className="text-center px-2">
              <h3 className="text-base sm:text-lg font-black text-[#0A192F] leading-tight mb-2 uppercase group-hover:text-[#FF1E1E] transition-colors">{video.title}</h3>
              <p className="text-xs sm:text-sm font-bold text-[#4A5568] opacity-90 italic">{video.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const TrainingSection = () => (
  <section id="training" className="py-32 bg-[#0A192F] text-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
      <SectionHeader subtitle="Elite Systematic Development" title="The USAthletic Model" light centered={false} />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {TRAINING_PROGRAMS.map((program: any, idx) => {
          const content = (
            <div className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer border border-white/5 h-full">
              <img src={program.image} className="w-full h-full object-cover opacity-60 grayscale transition-all duration-1000 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-2 mb-2 text-[#FF1E1E]">
                  <div className="h-[1px] w-3 bg-[#FF1E1E]"></div>
                  <span className="text-[9px] font-black uppercase tracking-widest">Available Now</span>
                </div>
                <h4 className="text-2xl font-bold uppercase italic tracking-tighter">{program.title}</h4>
                <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 mt-2 font-light text-slate-300">{program.detail}</p>
              </div>
            </div>
          );
          
          if (program.link) {
            return (
              <a key={idx} href={program.link} target="_blank" rel="noopener noreferrer" className="block">
                {content}
              </a>
            );
          }
          
          return <div key={idx}>{content}</div>;
        })}
        {/* Additional Video Highlight Card */}
        <div className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer border border-white/5 h-full">
          <div className="absolute inset-0 w-full h-full">
             <video
               className="w-full h-full object-cover opacity-60 grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:opacity-100"
               src="https://res.cloudinary.com/dc3xqv19b/video/upload/v1771114499/videoplayback_gqijie.mp4"
               autoPlay
               loop
               muted
               playsInline
               controls
             />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A192F] via-[#0A192F]/20 to-transparent pointer-events-none" />
          <div className="absolute bottom-8 left-8 right-8 pointer-events-none">
            <h4 className="text-2xl font-bold uppercase italic tracking-tighter">Why Not You?</h4>
            <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 mt-2 font-light text-slate-300">You make the goal, we help you achieve it</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ContactSection = () => (
  <section id="contact" className="bg-[#F8FAFC] py-32 border-t border-slate-100">
    <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-5 gap-16">
      <div className="lg:col-span-2">
        <SectionHeader subtitle="JOIN THE ELITE" title="Recruitment" centered={false} />
        <p className="text-slate-500 mb-10 font-medium text-sm -mt-10">Submit your profile for review. Our team evaluates every candidate based on the USAthletic Standard.</p>
        <div className="space-y-6">
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-12 h-12 bg-white shadow-md flex items-center justify-center rounded-sm group-hover:bg-[#FF1E1E] group-hover:text-white transition-colors"><Phone size={18} /></div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#FF1E1E]">Direct Line</span>
              <span className="font-bold text-[#0A192F]">(310) 924-7684</span>
            </div>
          </div>
          <div className="flex items-center gap-4 group cursor-pointer">
            <div className="w-12 h-12 bg-white shadow-md flex items-center justify-center rounded-sm group-hover:bg-[#FF1E1E] group-hover:text-white transition-colors"><Mail size={18} /></div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#FF1E1E]">Admissions</span>
              <span className="font-bold text-[#0A192F]">wwbaseball@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:col-span-3">
        <form className="bg-white p-12 shadow-2xl space-y-8 rounded-sm" onSubmit={e => e.preventDefault()}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">First Name</label>
              <input type="text" className="w-full border-b py-2 outline-none focus:border-[#FF1E1E] transition-colors font-bold text-[#0A192F]" placeholder="John" />
            </div>
            <div className="space-y-1">
              <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Last Name</label>
              <input type="text" className="w-full border-b py-2 outline-none focus:border-[#FF1E1E] transition-colors font-bold text-[#0A192F]" placeholder="Doe" />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Email</label>
            <input type="email" className="w-full border-b py-2 outline-none focus:border-[#FF1E1E] transition-colors font-bold text-[#0A192F]" placeholder="j.doe@example.com" />
          </div>
          <button className="w-full bg-[#FF1E1E] text-white py-6 font-black uppercase italic tracking-[0.2em] hover:bg-[#0A192F] transition-all transform active:scale-[0.98]">Submit Inquiry</button>
        </form>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#0A192F] text-white py-24">
    <div className="max-w-7xl mx-auto px-4 lg:px-12 grid grid-cols-1 md:grid-cols-12 gap-16">
      <div className="md:col-span-5">
        <img src={NAVBAR_LOGO_URL} className="h-16 mb-8" />
        <p className="opacity-60 max-w-sm font-light leading-relaxed">The premier destination for elite performance and character-driven leadership. We don't just build athletes; we build the next generation of American leaders.</p>
        <div className="flex gap-6 mt-10">
          {[Instagram, Twitter, Facebook].map((Icon, i) => (
            <a key={i} href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center rounded-full hover:bg-[#FF1E1E] hover:border-[#FF1E1E] transition-all">
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
      <div className="md:col-span-3 text-sm space-y-6">
        <h5 className="font-black uppercase text-[#FF1E1E] tracking-[0.3em] text-[11px]">Programs</h5>
        <ul className="space-y-4 font-bold uppercase tracking-widest text-[10px]">
          <li><a href="#standards" className="opacity-60 hover:opacity-100 hover:text-[#FF1E1E] transition-all">Foundations</a></li>
          <li><a href="#training" className="opacity-60 hover:opacity-100 hover:text-[#FF1E1E] transition-all">Performance Lab</a></li>
          <li><a href="#zone" className="opacity-60 hover:opacity-100 hover:text-[#FF1E1E] transition-all">Inside The Zone</a></li>
        </ul>
      </div>
      <div className="md:col-span-4 text-sm space-y-6">
        <h5 className="font-black uppercase text-[#FF1E1E] tracking-[0.3em] text-[11px]">Headquarters</h5>
        <div className="space-y-6 opacity-60 font-light">
          <p className="flex items-center gap-3"><MapPin size={18} className="text-[#FF1E1E]" /> Noblesville, IN 46060</p>
          <p className="flex items-center gap-3"><Phone size={18} className="text-[#FF1E1E]" /> (310) 924-7684</p>
          <p className="flex items-center gap-3"><Mail size={18} className="text-[#FF1E1E]" /> wwbaseball@gmail.com</p>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 lg:px-12 pt-16 mt-16 border-t border-white/5 opacity-30 text-[10px] text-center uppercase tracking-[0.5em] font-black">
      &copy; {new Date().getFullYear()} USAthletic Group. All Rights Reserved.
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen selection:bg-[#FF1E1E] selection:text-white bg-white font-inter">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <LeadershipSection />
        <StandardsSection />
        <TrainingSection />
        <AIImageLab />
        <OurReasonSection />
        <InsideTheZoneSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <AIChatBot />
      <Footer />
    </div>
  );
};

export default App;
