import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, EyeOff, RefreshCw, Heart, CheckCheck, Sparkles, Glasses } from 'lucide-react';

const chatMessages = [
  { id: 1, sender: 'cronos', text: 'I was reminiscing about all my visually impaired friends(four eyes)😈\n\nHope u good', time: '6:03 pm', isMe: true },
  { id: 2, sender: 'Four Eyes', text: 'U are sick okay \nI am good', time: '9:30 pm', isMe: false },
  { id: 3, sender: 'cronos', text: 'The fact you could read my message is a miracle \nGlory to the most High', time: '9:31 pm', isMe: true },
  { id: 4, sender: 'Four Eyes', text: 'Herrr i am not blind ooo\nMtcheww', time: '9:32 pm', isMe: false },
  { id: 5, sender: 'cronos', text: 'Let the weak say I\'m strong\nLet the blind say I can see\nAmen', time: '9:35 pm', isMe: true },
  { id: 6, sender: 'Four Eyes', text: 'Herrr what have gotten into u\nU are annoying', time: '9:36 pm', isMe: false },
];

const roasts = [
  "Are you wearing your glasses, or should I type louder?",
  "I'd tell you a joke about your glasses, but you wouldn't see the point.",
  "You're the only person who needs a prescription to see their own birthday cake.",
  "Happy birthday! I got you a present, but I hid it somewhere you'll never find it... right in front of you without your glasses.",
  "Without your glasses, your face looks like a lost cat. 😸",
  "Doctor Narki on them! Please don't inject me with those eyes.",
  "I was going to get you a nice gift, but I figured 20/20 vision was out of my budget.",
  "You're the reason they put 'Caution: May walk into walls' signs up.",
  "I love how your glasses double as a windshield for your face."
];

function HeroSection() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="text-center space-y-6 pt-12"
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="inline-block"
      >
        <Glasses className="w-24 h-24 mx-auto text-purple-300 drop-shadow-[0_0_15px_rgba(216,180,254,0.5)]" />
      </motion.div>
      <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-200 via-fuchsia-200 to-pink-200 drop-shadow-lg">
        Happy Birthday,<br />Four Eyes! 🤓
      </h1>
      <p className="text-xl md:text-2xl text-purple-100 font-medium max-w-xl mx-auto drop-shadow-md">
        A special day for someone who needs premium subscription to see in 4K.
      </p>
    </motion.section>
  );
}

function ChatSection() {
  const [visibleCount, setVisibleCount] = useState(0);
  const chatRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsInView(true);
      },
      { threshold: 0.3 }
    );
    if (chatRef.current) observer.observe(chatRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isInView && visibleCount < chatMessages.length) {
      const timer = setTimeout(() => {
        setVisibleCount(prev => prev + 1);
      }, 1800); // Typing delay
      return () => clearTimeout(timer);
    }
  }, [isInView, visibleCount]);

  return (
    <motion.section 
      ref={chatRef}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="max-w-md mx-auto w-full"
    >
      <div className="bg-[#efeae2] rounded-3xl overflow-hidden shadow-2xl border border-white/20 flex flex-col h-[500px]">
        {/* WhatsApp Header */}
        <div className="bg-[#008069] p-4 flex items-center gap-3 shadow-md z-10">
          <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center text-purple-900 font-bold text-lg shadow-inner">
            FE
          </div>
          <div>
            <h3 className="font-semibold text-white text-lg leading-tight">Four Eyes 🤓</h3>
            <p className="text-xs text-white/80">online</p>
          </div>
        </div>
        
        {/* Chat Messages */}
        <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4 bg-[url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')] bg-cover bg-center bg-opacity-50">
          <AnimatePresence>
            {chatMessages.slice(0, visibleCount).map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`max-w-[80%] p-3 rounded-2xl shadow-sm relative ${
                  msg.isMe 
                    ? 'self-end bg-[#d9fdd3] text-black rounded-tr-none' 
                    : 'self-start bg-white text-black rounded-tl-none'
                }`}
              >
                <p className="whitespace-pre-wrap text-[15px] leading-snug">{msg.text}</p>
                <div className="flex items-center justify-end gap-1 mt-1">
                  <span className="text-[10px] text-gray-500">{msg.time}</span>
                  {msg.isMe && <CheckCheck className="w-3 h-3 text-blue-500" />}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          {isInView && visibleCount < chatMessages.length && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="self-start bg-white text-black p-3 rounded-2xl rounded-tl-none shadow-sm w-16 flex justify-center gap-1 items-center h-10"
            >
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </motion.div>
          )}
        </div>
      </div>
    </motion.section>
  );
}

function VisionTestSection() {
  const [isClear, setIsClear] = useState(false);

  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col items-center space-y-6 bg-white/10 p-8 rounded-3xl backdrop-blur-md border border-white/20 shadow-2xl w-full max-w-2xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-purple-100 flex items-center gap-3">
        <Eye className="w-8 h-8" /> The Vision Test
      </h2>
      
      <div className="bg-white/5 p-8 rounded-2xl w-full text-center relative overflow-hidden min-h-[200px] flex items-center justify-center border border-white/10">
        <div className={`transition-all duration-1000 ease-in-out ${isClear ? 'blur-none scale-100' : 'blur-[8px] scale-95'}`}>
          <p className="text-2xl md:text-4xl font-bold text-white mb-4 drop-shadow-md">
            {isClear ? "Happy Birthday, Blessing! 🎉" : "E F P T O Z L P E D"}
          </p>
          <p className="text-lg md:text-xl text-purple-200 font-medium">
            {isClear 
              ? "Even with four eyes, you're still blind to how awesome you are. (But seriously, put your glasses on so you can read the rest!)" 
              : "Can you read this? Probably not without your spectacles."}
          </p>
        </div>
      </div>

      <button 
        onClick={() => setIsClear(!isClear)}
        className="px-8 py-4 bg-gradient-to-r from-purple-500 to-fuchsia-500 hover:from-purple-600 hover:to-fuchsia-600 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
      >
        {isClear ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
        {isClear ? "Blur it back, my eyes hurt" : "Can you see this?"}
      </button>
    </motion.section>
  );
}

function RoastGenerator() {
  const [currentRoast, setCurrentRoast] = useState<string | null>(null);

  const generateRoast = () => {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * roasts.length);
    } while (roasts[newIndex] === currentRoast && roasts.length > 1);
    setCurrentRoast(roasts[newIndex]);
  };

  return (
    <motion.section 
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="flex flex-col items-center space-y-6 bg-black/20 p-8 rounded-3xl backdrop-blur-sm border border-white/10 shadow-xl w-full max-w-2xl mx-auto text-center"
    >
      <h2 className="text-2xl font-bold text-fuchsia-200 flex items-center gap-2">
        <Sparkles className="w-6 h-6" /> Daily Dose of Teasing
      </h2>
      
      <div className="min-h-[100px] flex items-center justify-center w-full">
        <AnimatePresence mode="wait">
          {currentRoast ? (
            <motion.p 
              key={currentRoast}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-xl md:text-2xl font-medium text-white italic"
            >
              "{currentRoast}"
            </motion.p>
          ) : (
            <p className="text-lg text-white/50 italic">Click the button for a reality check...</p>
          )}
        </AnimatePresence>
      </div>

      <button 
        onClick={generateRoast}
        className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/30 rounded-full font-semibold transition-all flex items-center gap-2"
      >
        <RefreshCw className="w-5 h-5" /> Roast Me
      </button>
    </motion.section>
  );
}

function HeartfeltMessage() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="bg-gradient-to-br from-pink-500/30 to-purple-800/30 p-8 md:p-12 rounded-3xl backdrop-blur-xl border border-pink-300/30 shadow-2xl text-center relative overflow-hidden w-full max-w-3xl mx-auto mb-24"
    >
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none"></div>
      
      <Heart className="w-16 h-16 mx-auto text-pink-300 mb-6 drop-shadow-[0_0_15px_rgba(244,114,182,0.6)] animate-pulse" />
      
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 drop-shadow-md">
        Jokes Aside...
      </h2>
      
      <div className="space-y-4 text-lg md:text-xl text-pink-50 font-medium leading-relaxed drop-shadow-sm">
        <p>
          Happy Birthday, Blessing! 🎂
        </p>
        <p>
          You might be "Four Eyes" to me, and I might tease you endlessly about looking like a lost cat without your glasses, but you're also one of the most special people I know.
        </p>
        <p>
          Keep shining, keep working hard in Biomedical Science, and never lose that amazing, funny spirit of yours. I'm truly lucky to have a friend like you to annoy.
        </p>
        <p className="pt-4 text-2xl font-bold text-pink-200">
          Have the absolute best day ever! ❤️
        </p>
      </div>
    </motion.section>
  );
}

export default function App() {
  return (
    <div 
      className="min-h-screen bg-fixed bg-cover bg-center text-white font-sans selection:bg-purple-500/50"
      style={{ backgroundImage: `url('/background.jpg')` }}
    >
      {/* Deep purple/blue gradient overlay to match the uploaded image's vibe */}
      <div className="min-h-screen bg-gradient-to-br from-[#2a0845]/90 via-[#6441A5]/80 to-[#1e1366]/90 overflow-x-hidden flex flex-col items-center">
        <div className="w-full max-w-4xl mx-auto px-4 py-8 space-y-32">
          <HeroSection />
          <ChatSection />
          <VisionTestSection />
          <RoastGenerator />
          <HeartfeltMessage />
        </div>
      </div>
    </div>
  );
}
