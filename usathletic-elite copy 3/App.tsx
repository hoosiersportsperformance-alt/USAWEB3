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
  Calendar,
  Volume2,
  VolumeX,
  BookOpen,
  ChevronDown,
  ExternalLink,
  ClipboardList,
  Search,
  UserCheck,
  CheckCircle2
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { STANDARDS, STANDARDS_INTRO, TRAINING_PROGRAMS, COLORS, NAVBAR_LOGO_URL, HERO_BACKGROUND_IMAGE, IMAGES, OUR_REASON_VIDEOS } from './constants';

const BASEBALL_BUTTON_IMAGE = 'https://res.cloudinary.com/dc3xqv19b/image/upload/v1771079882/shiny-baseball-button-icon-vector-1725984_fb8dyd.avif';
const WES_WHISLER_IMAGE = 'https://res.cloudinary.com/dc3xqv19b/image/upload/v1771046824/Screenshot_2026-02-14_at_12.26.38_AM_rngbmo.png';
const BOOKING_LINK = 'https://wes.skedda.com/booking';

// --- Team Roster Data ---

const ROSTER_17U = [
  { name: "Derek Ai", number: "0", school: "Park Tudor" },
  { name: "Luke Regashus", number: "2", school: "Brownsburg" },
  { name: "Garrett Dixon", number: "4", school: "Noblesville" },
  { name: "Kade Dill", number: "5", school: "Northwestern" },
  { name: "Jack Clarke", number: "7", school: "Park Tudor" },
  { name: "Will Countryman", number: "10", school: "Guerin Catholic" },
  { name: "Sam Sponseller", number: "12", school: "Heritage Christian" },
  { name: "Luke Tatum", number: "13", school: "Lawrence North" },
  { name: "Trent Smith", number: "14", school: "Rushville" },
  { name: "DJ Segraves", number: "15", school: "Wapahani" },
  { name: "Dillon Hendrix", number: "17", school: "Noblesville" },
  { name: "Ashton Sommer", number: "18", school: "Guerin Catholic" },
  { name: "Layne Walters", number: "20", school: "Guerin Catholic" },
  { name: "Mason Brumetet", number: "27", school: "Twin Lakes" },
  { name: "Kyle Anderson", number: "33", school: "Wapahani" },
  { name: "Griffin Hughes", number: "34", school: "Cathedral" },
  { name: "Jack Stoner", number: "55", school: "Guerin Catholic" }
];

const COACHES = ["Brian Clarke", "Shawn Hendrix", "Andy Stoner", "Sean Brummett"];

// --- Hitting Manual Data ---

const HITTING_MANUAL_DATA = [
  {
    id: 1,
    title: "Philosophy & Mental Approach",
    content: "Playing deeper means maintaining posture slightly back rather than lunging. This helps hitters recognize fastballs vs. off-speed, extend time to adjust, and drive balls to opposite field.",
    focus: ["Confidence", "Controlling the Zone", "Fouling off tough pitches"],
    link: "https://www.drivelinebaseball.com/2022/03/push-swing-training-point-of-contact-deeper-in-the-zone/"
  },
  {
    id: 2,
    title: "Setup, Load, Stride, Timing",
    content: "Stance should be balanced and athletic, with soft knees and hands relaxed. Load should be controlled with minimal head movement. Stride softly, keeping weight centered.",
    focus: ["Athletic Stance", "Minimal Head Movement", "Consistent Rhythm"],
    link: "https://www.drivelinebaseball.com/2022/08/developing-a-baseball-hitting-approach/"
  },
  {
    id: 3,
    title: "Hand Path & Staying Inside",
    content: "Hands should lead the swing path, keeping the barrel inside the ball. The knob should work slightly inside to the ball, preventing casting.",
    focus: ["Knob to Ball", "Prevent Casting", "Middle/Opposite Field Focus"],
    link: "https://www.hitstreak.com/instruction-lessons"
  },
  {
    id: 4,
    title: "Two-Strike Hitting",
    content: "Hitters must shorten their swing, battle to foul off tough pitches, and stay disciplined. Focus on putting the ball in play and avoiding chase swings.",
    focus: ["Shorten Swing", "Zone Control", "Battle Mentality"],
    link: "https://probaseballinsider.com/baseball-instruction/fundamentals-of-hitting/two-strike-hitting/"
  },
  {
    id: 5,
    title: "Opposite-Field Hitting",
    content: "Learn to drive the ball to the opposite field by keeping the barrel inside and letting the ball travel deeper. Builds adjustability and prevents being 'pull-only'.",
    focus: ["See it Deep", "Inside-Out Swing", "Adjustability"],
    link: "https://www.cornerstonecoachingacademy.com/opposite-field-hitting-theory-cues-and-drills/"
  },
  {
    id: 6,
    title: "Avoiding Lunges & Head Movement",
    content: "Lunging forward disrupts timing and reduces power. Head movement makes pitch recognition difficult.",
    focus: ["Chin Above Back Knee", "Stride Softly", "Track with Eyes"],
    link: "https://athletesuntapped.com/blog/baseball-opposite-field-hitting-drills/"
  },
  {
    id: 7,
    title: "Drill Library (Step-by-Step)",
    content: "A variety of drills reinforce hitting principles. Use tee work, front toss, and live BP to target specific mechanical or mental cues.",
    focus: ["Tee Work", "Front Toss", "Live BP Targets"],
    link: "https://thehittingvault.com/two-strike-hitting/"
  },
  {
    id: 8,
    title: "Cue Sheets & Reminders",
    content: "Simple cue sheets allow athletes to recall key principles quickly. These can be posted in cages or carried by players.",
    focus: ["'See it Deep'", "'Hands Inside'", "'Soft Stride'", "'Stay Balanced'"],
    link: "https://www.abca.org/magazine/magazine/2019-5-September_October/The_Hot_Corner_Effective_Methods_in_Two_Strike_Hitting.aspx"
  },
  {
    id: 9,
    title: "Practice Templates & Schedules",
    content: "Structured templates balance tee work, front toss, BP, and situational drills. 15–20 swings per station, progressing to live game reps.",
    focus: ["Station Progression", "Volume Control", "Game Transition"],
    link: "https://www.drivelinebaseball.com/2022/08/developing-a-baseball-hitting-approach/"
  },
  {
    id: 10,
    title: "Situational Hitting",
    content: "Simulated counts and pressure situations help players transfer cage work to games. Execute with RISP, move runners, and control the zone under stress.",
    focus: ["RISP Execution", "Moving Runners", "Pressure Management"],
    link: "https://probaseballinsider.com/baseball-instruction/fundamentals-of-hitting/two-strike-hitting/"
  },
  {
    id: 11,
    title: "Advanced Approach Strategies",
    content: "Adjust based on pitcher tendencies, sequencing, and scouting reports. Includes zoning up and adjusting to situational demands.",
    focus: ["Pitcher Tendencies", "Zoning Up", "Scouting Intel"],
    link: "https://thehittingvault.com/two-strike-hitting/"
  },
  {
    id: 12,
    title: "Quick Reference Cue Sheets",
    content: "Final reminder sheets with key phrases act as pre-game mental prep cards for athletes.",
    focus: ["'Play Deep'", "'Hands Inside'", "'Soft Stride'", "'Balance Over Back Knee'"],
    link: "https://www.hitstreak.com/instruction-lessons"
  }
];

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

// --- Teams Roster Overlay ---

const TeamsOverlay = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [search, setSearch] = useState('');
  
  if (!isOpen) return null;

  const filteredRoster = ROSTER_17U.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.school.toLowerCase().includes(search.toLowerCase()) ||
    p.number.includes(search)
  );

  return (
    <div className="fixed inset-0 z-[200] bg-[#0A192F] overflow-y-auto animate-in fade-in slide-in-from-bottom-4">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
        <div className="absolute -top-20 -left-20 w-96 h-96 border border-white rounded-full" />
        <div className="absolute -bottom-20 -right-20 w-96 h-96 border border-white rounded-full" />
        <div className="grid grid-cols-12 h-full gap-4 px-4">
           {Array.from({length: 12}).map((_, i) => (
             <div key={i} className="h-full border-r border-white/20" />
           ))}
        </div>
      </div>

      <div className="sticky top-0 z-20 bg-[#0A192F]/90 backdrop-blur-xl border-b border-white/10 p-4 sm:p-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img src={NAVBAR_LOGO_URL} className="h-10 sm:h-14" />
          <div>
            <h2 className="text-white font-black uppercase tracking-tighter text-lg sm:text-2xl italic leading-none">17U Baseball</h2>
            <p className="text-[#FF1E1E] font-black uppercase tracking-[0.4em] text-[8px] sm:text-[10px] mt-1">Official Elite Roster</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-3 sm:p-4 bg-white/5 border border-white/10 rounded-full text-white hover:bg-[#FF1E1E] transition-all"
        >
          <X size={24} />
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 sm:py-24 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4">
            <span className="inline-block px-4 py-1 bg-white/5 border border-white/10 text-[#FF1E1E] text-[10px] font-black uppercase tracking-[0.3em]">2025- 2026</span>
            <h1 className="text-4xl sm:text-7xl font-black text-white uppercase italic tracking-tighter leading-tight">
              USAthletic <span className="text-[#FF1E1E]">17U</span>
            </h1>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
            <input 
              type="text" 
              placeholder="Search by Name, # or School..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-12 pr-6 text-white text-sm focus:border-[#FF1E1E] outline-none transition-all font-bold placeholder:text-white/20"
            />
          </div>
        </div>

        {/* Roster Table */}
        <div className="bg-white/5 border border-white/10 rounded-sm overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Name</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.4em] text-white/40 text-center">Number</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.4em] text-white/40">High School</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.4em] text-white/40 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredRoster.map((player, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-2 h-2 rounded-full bg-[#FF1E1E] group-hover:scale-150 transition-transform" />
                        <span className="text-white font-black uppercase text-lg italic tracking-tight">{player.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className="text-[#FF1E1E] font-black text-2xl italic font-condensed">{player.number}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-white/60 font-bold uppercase text-xs tracking-widest">{player.school}</span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full">
                        <UserCheck size={10} className="text-green-500" />
                        <span className="text-[8px] font-black text-green-500 uppercase tracking-widest">Active</span>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredRoster.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-8 py-20 text-center opacity-40 font-black uppercase tracking-widest text-xs">No matching athletes found in database.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Coaches Section --- */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Trophy className="text-[#FF1E1E]" />
              <h4 className="text-white font-black uppercase italic text-2xl tracking-tight leading-none">Elite Coaching Staff</h4>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COACHES.map((coach, idx) => (
                <div key={idx} className="p-6 bg-white/5 border border-white/5 hover:border-[#FF1E1E]/30 transition-all flex flex-col justify-center">
                  <span className="text-[10px] font-black uppercase text-[#FF1E1E] tracking-widest mb-1">
                    {coach === "Brian Clarke" ? "Head Coach" : "Assistant Coach"}
                  </span>
                  <span className="text-white font-bold uppercase tracking-tight italic">{coach}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-[#FF1E1E] p-10 flex flex-col justify-center rounded-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-20 transform translate-x-1/4 -translate-y-1/4">
               <Users size={120} />
            </div>
            <h4 className="text-3xl font-black text-[#0A192F] uppercase italic tracking-tighter mb-4 leading-tight">Join the Ranks</h4>
            <p className="text-[#0A192F] font-bold text-sm mb-8 opacity-80 leading-relaxed max-w-sm"> We are always scouting for high-character, process-driven athletes who meet the USAthletic Standard.</p>
            <a href="#contact" onClick={onClose} className="w-fit px-8 py-4 bg-[#0A192F] text-white font-black uppercase italic tracking-widest text-xs hover:bg-white hover:text-[#0A192F] transition-all">Submit Recruitment Profile</a>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Inside The Zone Overlay ---

const InsideTheZoneOverlay = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  const facilityImages = [
    "https://res.cloudinary.com/dc3xqv19b/image/upload/v1771118581/Screenshot_2026-02-14_at_8.19.58_PM_trfjyo.png",
    "https://res.cloudinary.com/dc3xqv19b/image/upload/v1771037178/Screenshot_2025-12-06_at_4.38.17_PM_yopaq1.jpg",
    "https://res.cloudinary.com/dc3xqv19b/image/upload/v1771034631/Screenshot_2025-12-06_at_4.38.17_PM_ofesmp.jpg",
    "https://res.cloudinary.com/dc3xqv19b/image/upload/v1771034621/Screenshot_2025-12-06_at_4.37.41_PM_lucj30.jpg"
  ];

  return (
    <div className="fixed inset-0 z-[200] bg-[#0A192F] overflow-y-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="sticky top-0 z-30 bg-[#0A192F]/90 backdrop-blur-xl border-b border-white/10 p-4 sm:p-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img src={NAVBAR_LOGO_URL} className="h-10 sm:h-14" />
          <div>
            <h2 className="text-white font-black uppercase tracking-tighter text-lg sm:text-2xl italic leading-none">The Strike Zone</h2>
            <p className="text-[#FF1E1E] font-black uppercase tracking-[0.4em] text-[8px] sm:text-[10px] mt-1">Elite Performance Center</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-3 sm:p-4 bg-white/5 border border-white/10 rounded-full text-white hover:bg-[#FF1E1E] transition-all"
        >
          <X size={24} />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-24 relative z-10">
        {/* Hero Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32 items-center">
          <div className="space-y-8">
            <span className="inline-block px-4 py-1 bg-white/5 border border-white/10 text-[#FF1E1E] text-[10px] font-black uppercase tracking-[0.3em]">Facility Overview</span>
            <h1 className="text-5xl sm:text-8xl font-black text-white uppercase italic tracking-tighter leading-[0.9]">
              The <span className="text-[#FF1E1E]">Strike</span> Zone
            </h1>
            <p className="text-slate-300 text-xl font-light italic leading-relaxed max-w-xl">
              Nobleview, Indiana's premier indoor baseball and softball performance center. Owned and directed by Wes Whisler, The Strike Zone is where elite development meets systematic precision.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
               <div className="p-6 bg-white/5 border border-white/10 rounded-sm">
                 <p className="text-[9px] font-black uppercase tracking-widest text-[#FF1E1E] mb-2">Director</p>
                 <p className="text-white font-bold text-lg uppercase italic tracking-tight">Wes Whisler</p>
               </div>
               <div className="p-6 bg-white/5 border border-white/10 rounded-sm">
                 <p className="text-[9px] font-black uppercase tracking-widest text-[#FF1E1E] mb-2">Facility Type</p>
                 <p className="text-white font-bold text-lg uppercase italic tracking-tight">Indoor Performance</p>
               </div>
            </div>
          </div>
          <div className="relative">
             <div className="aspect-square bg-slate-800 rounded-sm overflow-hidden shadow-2xl">
               <img src={facilityImages[0]} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
             </div>
             <div className="absolute -bottom-10 -right-10 hidden sm:block">
                <div className="bg-[#FF1E1E] p-10 shadow-2xl">
                   <Target size={48} className="text-white" />
                </div>
             </div>
          </div>
        </div>

        {/* Offerings Grid */}
        <div className="mb-40">
           <SectionHeader subtitle="WHAT WE OFFER" title="Elite Instruction" light centered={false} />
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { 
                  title: "Hitting Instruction", 
                  icon: <Target />, 
                  bullets: ["Individual & Group Sessions", "Mechanics Efficiency", "Contact Consistency", "Video Analysis Feedback"],
                  img: facilityImages[1]
                },
                { 
                  title: "Pitching Development", 
                  icon: <Activity />, 
                  bullets: ["Pitch Design & Sequencing", "Velocity & Command", "Arm Care Programs", "Grip & Spin Analysis"],
                  img: facilityImages[2]
                },
                { 
                  title: "Fielding & Defensive", 
                  icon: <Layers />, 
                  bullets: ["Position-Specific Drills", "Footwork & Funneling", "Throwing Accuracy", "Game-Speed Simulation"],
                  img: facilityImages[3]
                },
                { 
                  title: "Agility & Running", 
                  icon: <Zap />, 
                  bullets: ["Acceleration Quickness", "Leadoffs & Steal Technique", "Sliding Mechanics", "Reading Field Situations"],
                  img: facilityImages[0]
                }
              ].map((item, idx) => (
                <div key={idx} className="group bg-white/5 border border-white/5 hover:border-[#FF1E1E]/40 transition-all flex flex-col">
                  <div className="aspect-video overflow-hidden">
                    <img src={item.img} className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-all duration-700" />
                  </div>
                  <div className="p-8 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="text-[#FF1E1E]">{item.icon}</div>
                      <h4 className="text-white font-black uppercase italic tracking-tight text-xl">{item.title}</h4>
                    </div>
                    <ul className="space-y-3">
                      {item.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs font-medium text-slate-400 italic">
                          <CheckCircle2 size={12} className="text-[#FF1E1E] shrink-0 mt-0.5" /> {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
           </div>
        </div>

        {/* Training Formats & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-40">
           <div className="lg:col-span-5 space-y-12">
              <div>
                <SectionHeader subtitle="SCHEDULES" title="Training Formats" light centered={false} />
                <div className="space-y-6">
                   <div className="p-8 bg-white/5 border-l-4 border-[#FF1E1E]">
                      <h5 className="text-white font-black uppercase italic text-lg mb-2">One-on-One Private Lessons</h5>
                      <p className="text-slate-400 text-sm italic">Personalized coaching tailored specifically to individual player goals.</p>
                   </div>
                   <div className="p-8 bg-white/5 border-l-4 border-white/20 hover:border-[#FF1E1E] transition-colors">
                      <h5 className="text-white font-black uppercase italic text-lg mb-2">Group Sessions & Clinics</h5>
                      <p className="text-slate-400 text-sm italic">Small group training for competitive environments and team preparation.</p>
                   </div>
                   <div className="p-8 bg-white/5 border-l-4 border-white/20 hover:border-[#FF1E1E] transition-colors">
                      <h5 className="text-white font-black uppercase italic text-lg mb-2">Team Rental Times</h5>
                      <p className="text-slate-400 text-sm italic">Reserved facility time for teams practicing skills and game prep.</p>
                   </div>
                </div>
              </div>
           </div>
           <div className="lg:col-span-7 bg-white p-12 sm:p-20 rounded-sm shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 text-[#0A192F] transform rotate-12">
                <ShieldCheck size={200} />
              </div>
              <div className="relative z-10 space-y-8">
                 <SectionHeader subtitle="THE BLUEPRINT" title="Instruction Style" centered={false} />
                 <p className="text-slate-600 font-bold italic text-lg leading-relaxed">
                   The coaching philosophy at The Strike Zone emphasizes repeatable movement patterns and athlete intelligence.
                 </p>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {[
                      { t: "Efficient Mechanics", d: "Building repeatable movement patterns" },
                      { t: "Athlete Intelligence", d: "Teaching “why” as well as “how”" },
                      { t: "Accountability", d: "Ownership of personal development" },
                      { t: "Long-Term Growth", d: "Programs designed for ongoing progress" }
                    ].map((p, i) => (
                      <div key={i} className="space-y-1">
                        <h6 className="text-[#FF1E1E] font-black uppercase tracking-widest text-[10px]">{p.t}</h6>
                        <p className="text-[#0A192F] font-bold text-xs italic">{p.d}</p>
                      </div>
                    ))}
                 </div>
                 <div className="pt-8 border-t border-slate-100">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4">Wes Whisler's Professional Pedigree:</p>
                    <div className="flex flex-wrap gap-4">
                       <span className="px-4 py-2 bg-slate-100 text-[#0A192F] text-[10px] font-black uppercase italic tracking-tighter">UCLA Division I</span>
                       <span className="px-4 py-2 bg-slate-100 text-[#0A192F] text-[10px] font-black uppercase italic tracking-tighter">9 Year Pro Career</span>
                       <span className="px-4 py-2 bg-slate-100 text-[#0A192F] text-[10px] font-black uppercase italic tracking-tighter">MLB Pitcher</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Why Choose & Contact */}
        <div className="bg-[#FF1E1E] p-12 sm:p-24 rounded-sm grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
           <div className="space-y-8">
              <h4 className="text-white text-4xl sm:text-6xl font-black uppercase italic tracking-tighter leading-none">Why Families Choose The Strike Zone</h4>
              <ul className="space-y-4">
                 {[
                   "Video feedback integrated into training",
                   "Customized plans for each player’s age and ability",
                   "High-energy, professional environment",
                   "Coaches with MLB & Pro developmental experience",
                   "Indoor climate-controlled training all year"
                 ].map((item, i) => (
                   <li key={i} className="flex items-center gap-4 text-white font-bold uppercase italic text-sm">
                     <CheckCircle2 size={18} /> {item}
                   </li>
                 ))}
              </ul>
           </div>
           <div className="bg-[#0A192F] p-12 shadow-2xl space-y-8">
              <div className="flex items-center gap-4 border-b border-white/10 pb-6">
                <img src={NAVBAR_LOGO_URL} className="h-10" />
                <h5 className="text-white font-black uppercase italic tracking-tight text-xl leading-none">Contact Operations</h5>
              </div>
              <p className="text-slate-400 text-sm italic leading-relaxed">
                Address and seasonal schedules vary. For reservations, team rentals, or lesson scheduling, connect with our Director directly.
              </p>
              <div className="space-y-6">
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full text-[#FF1E1E]"><Phone size={18} /></div>
                    <span className="text-white font-black uppercase italic text-lg tracking-tight">(310) 924-7684</span>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full text-[#FF1E1E]"><Mail size={18} /></div>
                    <span className="text-white font-black uppercase italic text-lg tracking-tight">wwbaseball@gmail.com</span>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/5 flex items-center justify-center rounded-full text-[#FF1E1E]"><MapPin size={18} /></div>
                    <span className="text-white font-black uppercase italic text-lg tracking-tight">Noblesville, Indiana</span>
                 </div>
              </div>
              <a href="mailto:wwbaseball@gmail.com" className="w-full inline-block text-center py-4 bg-white text-[#0A192F] font-black uppercase italic tracking-widest text-xs hover:bg-[#FF1E1E] hover:text-white transition-all">Schedule Session</a>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- Standards Overlay (PDF Content) ---

const StandardsOverlay = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-[#0A192F] overflow-y-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="sticky top-0 z-20 bg-[#0A192F]/90 backdrop-blur-xl border-b border-white/10 p-4 sm:p-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img src={NAVBAR_LOGO_URL} className="h-10 sm:h-14" />
          <div>
            <h2 className="text-white font-black uppercase tracking-tighter text-lg sm:text-2xl italic leading-none">The USAthletic Standard</h2>
            <p className="text-[#FF1E1E] font-black uppercase tracking-[0.4em] text-[8px] sm:text-[10px] mt-1">Foundational Manifesto</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-3 sm:p-4 bg-white/5 border border-white/10 rounded-full text-white hover:bg-[#FF1E1E] transition-all"
        >
          <X size={24} />
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 sm:py-24">
        {/* Intro Manifesto Header */}
        <div className="text-center mb-24 space-y-8">
           <span className="inline-block px-4 py-1 bg-[#FF1E1E] text-white text-[10px] font-black uppercase tracking-[0.4em] rounded-sm">Official Protocol</span>
           <h1 className="text-5xl sm:text-8xl font-black text-white uppercase italic tracking-tighter leading-[0.9]">
             Character First.<br/>
             <span className="text-[#FF1E1E]">Process Always.</span><br/>
             Results Follow.
           </h1>
           <div className="max-w-2xl mx-auto text-slate-300 text-lg leading-relaxed font-light italic">
             "{STANDARDS_INTRO.body}"
           </div>
           <div className="inline-flex items-center justify-center bg-white/5 border border-white/10 px-12 py-6 rounded-sm shadow-2xl">
             <span className="text-white text-5xl sm:text-7xl font-black tracking-[0.3em] italic">{STANDARDS_INTRO.equation}</span>
           </div>
        </div>

        {/* 9 Principles Feed */}
        <div className="space-y-24">
          {STANDARDS.map((std, idx) => (
            <div key={idx} className="relative group">
              <div className="flex flex-col md:flex-row gap-12">
                <div className="md:w-32 shrink-0">
                  <span className="text-7xl sm:text-9xl font-black text-white opacity-5 italic leading-none sticky top-32">{idx + 1}</span>
                </div>
                <div className="flex-1 space-y-8">
                  <div>
                    <h3 className="text-3xl sm:text-5xl font-black text-white uppercase italic tracking-tight mb-4 group-hover:text-[#FF1E1E] transition-colors">
                      {std.title}
                    </h3>
                    <div className="h-1 w-12 bg-[#FF1E1E]" />
                  </div>

                  {std.description && (
                    <p className="text-xl text-white font-bold italic border-l-4 border-white/10 pl-6 leading-relaxed">
                      {std.description}
                    </p>
                  )}

                  {std.bullets && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {std.bullets.map((bullet, i) => (
                        <li key={i} className={`flex gap-4 p-5 bg-white/5 border border-white/5 rounded-sm hover:border-[#FF1E1E]/30 transition-all ${bullet.includes('“') ? 'sm:col-span-2 bg-white/[0.07] border-l-4 border-l-[#FF1E1E]' : ''}`}>
                          <Zap size={14} className="text-[#FF1E1E] shrink-0 mt-1" />
                          <span className={`text-slate-300 font-medium leading-relaxed ${bullet.includes('“') ? 'text-lg italic text-white' : 'text-sm uppercase tracking-wide'}`}>
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {std.footer && (
                    <div className="pt-6 border-t border-white/5">
                       <p className="text-[10px] font-black text-[#FF1E1E] uppercase tracking-[0.3em]">Protocol Summary:</p>
                       <p className="text-white/60 text-xs font-bold uppercase tracking-widest mt-2">{std.footer}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Final Outro */}
        <div className="mt-40 text-center border-t border-white/10 pt-24 pb-12">
           <Quote size={80} className="mx-auto text-[#FF1E1E] mb-12 opacity-50" />
           <h4 className="text-white text-3xl sm:text-5xl font-black uppercase italic tracking-tighter leading-none mb-8">This is not for everyone.</h4>
           <p className="text-slate-500 font-black uppercase tracking-[0.5em] text-[10px]">And that's intentional.</p>
           <button 
             onClick={onClose}
             className="mt-20 px-16 py-6 bg-white text-[#0A192F] font-black uppercase italic tracking-widest hover:bg-[#FF1E1E] hover:text-white transition-all shadow-2xl"
           >
             Acknowledge & Close
           </button>
        </div>
      </div>
    </div>
  );
};

// --- Hitting Manual Modal Component ---

const HittingManual = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [activeModule, setActiveModule] = useState<number | null>(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] bg-[#0A192F] overflow-y-auto animate-in fade-in slide-in-from-bottom-4">
      <div className="sticky top-0 z-10 bg-[#0A192F]/80 backdrop-blur-xl border-b border-white/10 p-4 sm:p-8 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <img src={NAVBAR_LOGO_URL} className="h-10 sm:h-14" />
          <div>
            <h2 className="text-white font-black uppercase tracking-tighter text-lg sm:text-2xl italic leading-none">Advanced Hitting Manual</h2>
            <p className="text-[#FF1E1E] font-black uppercase tracking-[0.4em] text-[8px] sm:text-[10px] mt-1">#WAT – We Are Together</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-3 sm:p-4 bg-white/5 border border-white/10 rounded-full text-white hover:bg-[#FF1E1E] transition-all"
        >
          <X size={24} />
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 sm:py-24">
        <div className="text-center mb-16 sm:mb-24">
          <span className="inline-block px-4 py-1 bg-[#FF1E1E] text-white text-[10px] font-black uppercase tracking-[0.3em] mb-6">Modules 1–12</span>
          <h1 className="text-4xl sm:text-7xl font-black text-white uppercase italic tracking-tighter leading-tight mb-8">
            The Elite Standard of <span className="text-[#FF1E1E]">Precision Hitting</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-lg leading-relaxed font-light">
            Forging elite performers through systematic biomechanical efficiency and situational intelligence. This manual is the roadmap to the USAthletic offensive system.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6">
          {HITTING_MANUAL_DATA.map((module) => (
            <div 
              key={module.id} 
              className={`bg-white/5 border border-white/10 overflow-hidden transition-all duration-500 ${activeModule === module.id ? 'border-[#FF1E1E]/50 ring-1 ring-[#FF1E1E]/20' : ''}`}
            >
              <button 
                onClick={() => setActiveModule(activeModule === module.id ? null : module.id)}
                className="w-full flex items-center justify-between p-6 sm:p-8 text-left group"
              >
                <div className="flex items-center gap-6 sm:gap-10">
                  <span className="text-3xl sm:text-5xl font-black text-[#FF1E1E]/20 group-hover:text-[#FF1E1E]/50 transition-colors italic leading-none">{module.id < 10 ? `0${module.id}` : module.id}</span>
                  <h3 className="text-lg sm:text-2xl font-black text-white uppercase italic tracking-tight group-hover:translate-x-2 transition-transform">{module.title}</h3>
                </div>
                <ChevronDown className={`text-white/40 group-hover:text-white transition-all ${activeModule === module.id ? 'rotate-180 text-[#FF1E1E]' : ''}`} />
              </button>
              
              <div className={`transition-all duration-500 ease-in-out ${activeModule === module.id ? 'max-h-[800px] opacity-100 pb-10 px-6 sm:px-20' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                <div className="space-y-8">
                  <div className="h-[1px] w-12 bg-[#FF1E1E] mb-6" />
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic">{module.content}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-[10px] font-black uppercase text-[#FF1E1E] tracking-widest mb-4">Core Focus Parameters</h4>
                      <ul className="space-y-3">
                        {module.focus.map((f, i) => (
                          <li key={i} className="flex items-center gap-3 text-xs sm:text-sm text-white/70 font-bold uppercase tracking-tighter italic">
                            <Zap size={12} className="text-[#FF1E1E]" /> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-col justify-end items-start sm:items-end">
                      <a 
                        href={module.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-white text-[#0A192F] font-black uppercase text-[10px] tracking-widest hover:bg-[#FF1E1E] hover:text-white transition-all"
                      >
                        Technical Resource <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 border-t border-white/10 pt-20">
          <SectionHeader subtitle="TECHNICAL REFERENCES" title="Recommended Studies" light centered={false} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Driveline Baseball", type: "Mechanical Cues", desc: "Common cues like 'stay back', 'stay inside', 'see it deep'." },
              { name: "HitStreak", type: "Biometrics", desc: "Understanding the physics of staying inside the ball." },
              { name: "The Hitting Vault", type: "Approach", desc: "Elite two-strike mindset and zone expansion training." },
              { name: "ABCA", type: "Strategy", desc: "Practical adjustments for two-strike high-leverage counts." },
              { name: "Athletes Untapped", type: "Drills", desc: "Specific mechanical patterns for opposite-field power." },
              { name: "Cornerstone Coaching", type: "Theory", desc: "Mental mapping for hitting to all fields effectively." }
            ].map((ref, idx) => (
              <div key={idx} className="p-6 bg-white/5 border border-white/5 rounded-sm hover:border-[#FF1E1E]/40 transition-all">
                <p className="text-[#FF1E1E] font-black uppercase tracking-widest text-[9px] mb-2">{ref.type}</p>
                <h5 className="text-white font-black italic uppercase mb-3">{ref.name}</h5>
                <p className="text-slate-400 text-xs leading-relaxed italic">{ref.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Page Sections ---

const Navbar = ({ onTrainingClick, onTeamsClick, onStandardsClick, onZoneClick }: { onTrainingClick: () => void, onTeamsClick: () => void, onStandardsClick: () => void, onZoneClick: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inside The Zone', href: '#', onClick: (e: any) => { e.preventDefault(); onZoneClick(); } },
    { name: 'Training', href: '#', onClick: (e: any) => { e.preventDefault(); onTrainingClick(); } },
    { name: 'Baseball IQ', href: 'https://basiqs.com/', external: true },
    { name: 'Teams', href: '#', onClick: (e: any) => { e.preventDefault(); onTeamsClick(); } },
    { name: 'Standards', href: '#', onClick: (e: any) => { e.preventDefault(); onStandardsClick(); } },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'bg-white py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-[1600px] mx-auto px-4 lg:px-12 flex items-center justify-between">
        <div className="hidden md:flex flex-1 space-x-12">
          {navLinks.slice(0, 3).map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={link.onClick}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className={`text-[12px] font-extrabold uppercase tracking-[0.35em] ${scrolled ? 'text-[#0A192F]' : 'text-white'}`}
            >
              <NavLinkContent name={link.name} />
            </a>
          ))}
        </div>
        <div className="px-14">
          <a href="#"><img src={NAVBAR_LOGO_URL} alt="USA" className={scrolled ? 'h-16' : 'h-24'} style={{ transform: 'scale(1.5)', transformOrigin: 'center' }} /></a>
        </div>
        <div className="hidden md:flex flex-1 justify-end items-center space-x-12">
          {navLinks.slice(3).map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={link.onClick}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className={`text-[12px] font-extrabold uppercase tracking-[0.35em] ${scrolled ? 'text-[#0A192F]' : 'text-white'}`}
            >
              <NavLinkContent name={link.name} />
            </a>
          ))}
          <a 
            href={BOOKING_LINK} 
            target="_blank" 
            rel="noopener noreferrer" 
            className={`px-8 py-3 text-[15px] font-black uppercase transition-all bg-white text-[#FF1E1E] border border-[#FF1E1E] shadow-sm hover:bg-[#FF1E1E] hover:text-white rounded-full`}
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
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => {
                  if(link.onClick) link.onClick(e);
                  setIsOpen(false);
                }}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="text-3xl font-black block uppercase italic tracking-tighter"
              >
                <NavLinkContent name={link.name} />
              </a>
            ))}
          </div>
          <a 
            href={BOOKING_LINK} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="mt-auto w-full bg-white text-[#FF1E1E] border-2 border-[#FF1E1E] py-5 text-center font-black uppercase text-lg italic rounded-full"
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
        <span className="text-white font-black uppercase tracking-[0.2em] sm:tracking-[0.5em] text-sm sm:text-2xl italic">The Strike Zone</span>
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
        {/* Badges Overlay --- */}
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
      <SectionHeader subtitle="FACILITY & MEMBERSHIPS" title={<span className="italic">Inside The Zone</span>} />
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        <div className="lg:col-span-5 bg-[#0A192F] text-white p-10 rounded-sm shadow-2xl">
          <h3 className="text-2xl font-black uppercase italic mb-8 flex items-center gap-3">
            <Target className="text-[#FF1E1E]" /> Facility Operations
          </h3>
          <ul className="space-y-6">
            <li className="flex gap-4">
              <div className="shrink-0 w-8 h-8 bg-[#FF1E1E] flex items-center justify-center rounded-sm"><MapPin size={16} /></div>
              <p className="text-sm font-medium leading-relaxed italic opacity-90">
                The premier indoor facility: <span className="text-[#FF1E1E] font-black italic text-lg">The Strike Zone</span>.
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
                Individual/group lessons (30/60 min). Focused on <span className="text-white font-black italic">Pitching, Hitting, and Fielding</span>.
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

const TrainingSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      // Browsers block autoplay with sound by default. 
      // Starting muted ensures autoplay success across devices.
      videoRef.current.muted = true;
      videoRef.current.play().catch(error => {
        console.warn("Autoplay was blocked by browser policy.", error);
      });
    }
  }, []);

  const toggleAudio = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (videoRef.current) {
      const newMutedState = !videoRef.current.muted;
      videoRef.current.muted = newMutedState;
      setIsMuted(newMutedState);
    }
  };

  return (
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
          {/* Additional Video Highlight Card with Audio Controls */}
          <div className="group relative aspect-[4/5] overflow-hidden rounded-sm cursor-pointer border border-white/5 h-full">
            <div className="absolute inset-0 w-full h-full">
               <video
                 ref={videoRef}
                 className="w-full h-full object-cover opacity-60 grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:opacity-100"
                 src="https://res.cloudinary.com/dc3xqv19b/video/upload/v1771114499/videoplayback_gqijie.mp4"
                 autoPlay
                 loop
                 muted
                 playsInline
               />
               
               {/* High-visibility audio toggle overlay --- */}
               <button 
                 onClick={toggleAudio}
                 className="absolute top-6 right-6 z-30 p-3 bg-black/40 backdrop-blur-md border border-white/10 rounded-full hover:bg-[#FF1E1E] hover:border-[#FF1E1E] transition-all group/audio-btn shadow-lg"
                 aria-label={isMuted ? "Unmute video" : "Mute video"}
               >
                 {isMuted ? (
                   <VolumeX size={20} className="text-white animate-pulse" />
                 ) : (
                   <Volume2 size={20} className="text-white" />
                 )}
                 
                 {/* Tooltip hint */}
                 <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-[#FF1E1E] text-white text-[10px] font-black uppercase tracking-widest rounded-sm opacity-0 group-hover/audio-btn:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                   {isMuted ? "Enable Sound" : "Mute Audio"}
                 </span>
               </button>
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
};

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
  const [manualOpen, setManualOpen] = useState(false);
  const [teamsOpen, setTeamsOpen] = useState(false);
  const [standardsOpen, setStandardsOpen] = useState(false);
  const [zoneOpen, setZoneOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen selection:bg-[#FF1E1E] selection:text-white bg-white font-inter">
      <Navbar 
        onTrainingClick={() => setManualOpen(true)} 
        onTeamsClick={() => setTeamsOpen(true)} 
        onStandardsClick={() => setStandardsOpen(true)}
        onZoneClick={() => setZoneOpen(true)}
      />
      <main className="flex-grow">
        <Hero />
        <LeadershipSection />
        <StandardsSection />
        <TrainingSection />
        <div className="bg-[#0A192F] relative z-10">
          <div className="max-w-7xl mx-auto px-4 lg:px-12">
            <div className="h-[1px] bg-[#FF1E1E] w-full" />
          </div>
        </div>
        <AIImageLab />
        <OurReasonSection />
        <InsideTheZoneSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <AIChatBot />
      <HittingManual isOpen={manualOpen} onClose={() => setManualOpen(false)} />
      <TeamsOverlay isOpen={teamsOpen} onClose={() => setTeamsOpen(false)} />
      <StandardsOverlay isOpen={standardsOpen} onClose={() => setStandardsOpen(false)} />
      <InsideTheZoneOverlay isOpen={zoneOpen} onClose={() => setZoneOpen(false)} />
      <Footer />
    </div>
  );
};

export default App;