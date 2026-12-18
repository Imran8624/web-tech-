import React, { useEffect, useState } from 'react';
import { FastForward, UserCheck, Sparkles, Hand, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SIGN_DICTIONARY = {
  "HELLO": {
    label: "Hello / Greetings",
    handshape: "Open 5-Finger Palm",
    description: "Hand touches temple and sweeps outward with open palm in friendly salute",
    icon: "👋",
    image: "/signs/hello.jpg",
    motionClass: "gesture-salute",
    duration: 2000,
    steps: [
      "Raise open right palm to temple",
      "Sweep hand outward in friendly salute"
    ],
    visualCard: {
      title: "Friendly Greeting",
      cue: "Rider is greeting you with ASL salute",
      bgGradient: "from-cyan-600 to-blue-600"
    }
  },
  "LEAVE AT DOOR": {
    label: "Leave at Door",
    handshape: "Flat Palms Facing Down",
    description: "Palms flat facing downward pressing gently towards doorstep",
    icon: "🚪",
    image: "/signs/leave-at-door.jpg",
    motionClass: "gesture-press-down",
    duration: 2500,
    steps: [
      "Hold both flat palms at chest height",
      "Press both hands gently downward"
    ],
    visualCard: {
      title: "Leave Food Outside Door",
      cue: "Place parcel on doorstep, ring bell & step back",
      bgGradient: "from-emerald-600 to-teal-700"
    }
  },
  "GATE CODE": {
    label: "Gate Code / Intercom",
    handshape: "Extended Index Finger",
    description: "Index finger tapping keypad digits in air",
    icon: "🔢",
    image: "/signs/gate-code.jpg",
    motionClass: "gesture-tap",
    duration: 2200,
    steps: [
      "Extend index finger toward keypad",
      "Tap digits 4 · 0 · 2 · 2 in air"
    ],
    visualCard: {
      title: "Building Gate Code: 4022",
      cue: "Enter 4022 on keypad or dial unit 4B",
      bgGradient: "from-amber-600 to-yellow-600"
    }
  },
  "FOOD PICKED UP": {
    label: "Food Picked Up",
    handshape: "Cupped Lifting Hands",
    description: "Both hands cupped underneath parcel and lifting securely to chest",
    icon: "🛍️",
    image: "/signs/food-picked-up.jpg",
    motionClass: "gesture-lift-up",
    duration: 2200,
    steps: [
      "Cup both hands underneath order",
      "Lift both hands securely to chest"
    ],
    visualCard: {
      title: "Order Secured at Restaurant",
      cue: "Food hot in thermal container, heading to you",
      bgGradient: "from-blue-600 to-indigo-700"
    }
  },
  "I AM OUTSIDE": {
    label: "I'm Outside / Arrived",
    handshape: "Pointing Index Finger",
    description: "Index finger pointing forward with double tap gesture towards entrance",
    icon: "📍",
    image: "/signs/i-am-outside.jpg",
    motionClass: "gesture-point-forward",
    duration: 2000,
    steps: [
      "Point index finger forward",
      "Double-tap toward building entrance"
    ],
    visualCard: {
      title: "Rider Has Arrived Outside",
      cue: "Alex is waiting outside building entrance",
      bgGradient: "from-cyan-500 to-emerald-600"
    }
  },
  "TRAFFIC DELAY": {
    label: "Traffic Delay",
    handshape: "Alternating Open Hands",
    description: "Hands alternating undulating waves signifying street congestion",
    icon: "🚦",
    image: "/signs/traffic-delay.jpg",
    motionClass: "gesture-wave-side",
    duration: 2400,
    steps: [
      "Hold both open hands at chest level",
      "Wave hands alternately side-to-side"
    ],
    visualCard: {
      title: "Heavy Traffic En Route",
      cue: "Slight 3-5 min delay due to downtown congestion",
      bgGradient: "from-amber-500 to-orange-600"
    }
  },
  "THANK YOU": {
    label: "Thank You!",
    handshape: "Chin-to-Forward Open Hand",
    description: "Fingertips touch chin and sweep forward towards user with warm nod",
    icon: "🙏",
    image: "/signs/thank-you.jpg",
    motionClass: "gesture-thank-sweep",
    duration: 2000,
    steps: [
      "Touch open fingertips gently to chin",
      "Sweep hand forward with warm nod"
    ],
    visualCard: {
      title: "Thank You & Have a Great Day!",
      cue: "Rider appreciates your clear communication",
      bgGradient: "from-purple-600 to-pink-600"
    }
  }
};

export const resolveSignFromText = (text = '') => {
  const q = String(text).toLowerCase().trim();
  if (!q) return 'HELLO';

  if (q.includes('gate') || q.includes('code') || q.includes('intercom') || q.includes('pin') || /\b\d{4}\b/.test(q)) {
    return 'GATE CODE';
  }
  if (q.includes('door') || q.includes('leave') || q.includes('drop') || q.includes('porch') || q.includes('step')) {
    return 'LEAVE AT DOOR';
  }
  if (q.includes('pick') || q.includes('food') || q.includes('ready') || q.includes('bag') || q.includes('order') || q.includes('kitchen')) {
    return 'FOOD PICKED UP';
  }
  if (q.includes('outside') || q.includes('arrived') || q.includes('here') || q.includes('lobby') || q.includes('entrance')) {
    return 'I AM OUTSIDE';
  }
  if (q.includes('traffic') || q.includes('delay') || q.includes('late') || q.includes('slow') || q.includes('wait')) {
    return 'TRAFFIC DELAY';
  }
  if (q.includes('thank') || q.includes('appreciate') || q.includes('great') || q.includes('awesome')) {
    return 'THANK YOU';
  }
  if (q.includes('hello') || q.includes('hi') || q.includes('hey') || q.includes('greet')) {
    return 'HELLO';
  }

  return 'HELLO';
};

export const SignAvatar3D = ({ activeSignKey, activePhraseKey, height = "400px" }) => {
  const { signSpeed, setSignSpeed, reducedMotion, sectorColors } = useApp();
  const [stepIndex, setStepIndex] = useState(0);
  const [isPerformingSign, setIsPerformingSign] = useState(true);
  const [replayTick, setReplayTick] = useState(0);

  const resolvedKey = activeSignKey || activePhraseKey || "HELLO";
  const signData = SIGN_DICTIONARY[resolvedKey] || SIGN_DICTIONARY["HELLO"];
  const steps = signData.steps || [signData.description];

  // Preload all human sign images once for instant zero-flicker switching
  useEffect(() => {
    const urls = ['/alex-human.jpg', ...Object.values(SIGN_DICTIONARY).map((s) => s.image)];
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // Perform the selected sign whenever the command or message changes
  useEffect(() => {
    setStepIndex(0);
    setIsPerformingSign(true);
    if (reducedMotion) return;

    const speed = signSpeed || 1;
    const stepMs = Math.round(1400 / speed);

    const phaseTimer = setInterval(() => {
      setStepIndex((prev) => {
        const next = (prev + 1) % (steps.length + 1);
        setIsPerformingSign(next < steps.length);
        return next;
      });
    }, stepMs);

    return () => clearInterval(phaseTimer);
  }, [resolvedKey, signSpeed, reducedMotion, steps.length, replayTick]);

  if (reducedMotion) {
    return (
      <div
        className={`w-full rounded-2xl bg-gradient-to-br ${signData.visualCard.bgGradient} p-6 text-white shadow-xl flex flex-col justify-between`}
        style={{ minHeight: height }}
      >
        <div className="flex items-center justify-between border-b border-white/20 pb-3">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{signData.icon}</span>
            <div>
              <h4 className="font-bold text-xl">{signData.visualCard.title}</h4>
              <p className="text-xs text-white/80">Handshape: {signData.handshape}</p>
            </div>
          </div>
          <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold uppercase tracking-wider">
            {resolvedKey}
          </span>
        </div>
        <div className="my-4 bg-black/20 backdrop-blur-md rounded-xl p-4 border border-white/10">
          <p className="text-lg font-medium">{signData.visualCard.cue}</p>
          <p className="text-xs text-white/70 mt-1 italic">{signData.description}</p>
        </div>
        <div className="flex items-center justify-between text-xs text-white/70">
          <span>Alex &bull; Human Sign Interpreter</span>
          <span className="flex items-center gap-1"><Sparkles className="w-3.5 h-3.5" /> High Visibility</span>
        </div>
      </div>
    );
  }

  const activeStepText = stepIndex < steps.length
    ? steps[stepIndex]
    : `Ready · Completed "${signData.label}"`;

  const motionDuration = `${(1.8 / (signSpeed || 1)).toFixed(2)}s`;

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden border border-white/15 shadow-2xl select-none flex flex-col justify-between"
      style={{
        height,
        backgroundColor: sectorColors?.avatarBg || '#0b1120',
        backgroundImage: 'radial-gradient(circle at 50% 40%, rgba(30, 41, 59, 0.55), rgba(11, 17, 32, 0.98) 75%)'
      }}
    >
      <style>{`
        @keyframes gestureSalute {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(4px, -3px) scale(1.02); }
        }
        @keyframes gesturePressDown {
          0%, 100% { transform: translateY(-3px) scale(1); }
          50% { transform: translateY(4px) scale(1.015); }
        }
        @keyframes gestureTap {
          0%, 100% { transform: translateY(0px) scale(1); }
          25% { transform: translate(-3px, -2px) scale(1.02); }
          50% { transform: translate(3px, 1px) scale(1.025); }
          75% { transform: translate(-2px, 2px) scale(1.02); }
        }
        @keyframes gestureLiftUp {
          0%, 100% { transform: translateY(4px) scale(1); }
          50% { transform: translateY(-4px) scale(1.02); }
        }
        @keyframes gesturePointForward {
          0%, 100% { transform: scale(1) translateZ(0); }
          50% { transform: scale(1.035) translateY(-2px); }
        }
        @keyframes gestureWaveSide {
          0%, 100% { transform: translateX(-4px) rotate(-0.6deg); }
          50% { transform: translateX(4px) rotate(0.6deg); }
        }
        @keyframes gestureThankSweep {
          0%, 100% { transform: translateY(-2px) scale(1); }
          50% { transform: translateY(3px) scale(1.025); }
        }
        .gesture-salute { animation: gestureSalute ${motionDuration} ease-in-out infinite; }
        .gesture-press-down { animation: gesturePressDown ${motionDuration} ease-in-out infinite; }
        .gesture-tap { animation: gestureTap ${motionDuration} ease-in-out infinite; }
        .gesture-lift-up { animation: gestureLiftUp ${motionDuration} ease-in-out infinite; }
        .gesture-point-forward { animation: gesturePointForward ${motionDuration} ease-in-out infinite; }
        .gesture-wave-side { animation: gestureWaveSide ${motionDuration} ease-in-out infinite; }
        .gesture-thank-sweep { animation: gestureThankSweep ${motionDuration} ease-in-out infinite; }
      `}</style>

      {/* Full Upper-Body & Complete Hands Framing (object-contain prevents cropping hands) */}
      <div className="absolute inset-0 pb-14 pt-10 flex items-center justify-center overflow-hidden">
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Ready Human Pose */}
          <img
            src="/alex-human.jpg"
            alt="Alex — Human Sign Language Interpreter"
            className={`max-h-full max-w-full object-contain rounded-xl transition-opacity duration-300 ${
              isPerformingSign ? 'opacity-0' : 'opacity-100'
            }`}
          />

          {/* Active Complete Hand-Gesture Photo */}
          <img
            key={`${resolvedKey}-${replayTick}`}
            src={signData.image}
            alt={`Alex performing complete hand gesture for ${signData.label}`}
            className={`absolute max-h-full max-w-full object-contain rounded-xl transition-opacity duration-300 ${
              isPerformingSign ? `opacity-100 ${signData.motionClass}` : 'opacity-0'
            }`}
          />
        </div>
      </div>

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between px-3.5 pt-3">
        <div className="flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-xs font-bold text-white">
            Alex &bull; Human Sign Interpreter
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setReplayTick((n) => n + 1)}
            className="bg-slate-950/80 hover:bg-slate-900 text-slate-200 border border-white/15 text-xs px-2.5 py-1.5 rounded-full font-semibold transition flex items-center gap-1 backdrop-blur-md"
            title="Replay Complete Hand Gesture"
          >
            <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden sm:inline">Replay</span>
          </button>

          <button
            onClick={() => setSignSpeed(signSpeed === 1 ? 1.5 : signSpeed === 1.5 ? 0.5 : 1)}
            className="bg-slate-950/80 hover:bg-slate-900 text-slate-100 border border-white/15 text-xs px-3 py-1.5 rounded-full font-bold transition flex items-center gap-1 backdrop-blur-md"
            title="Adjust Signing Pace"
          >
            <FastForward className="w-3.5 h-3.5 text-cyan-400" />
            {signSpeed}x
          </button>
        </div>
      </div>

      {/* Bottom Complete Hand Gesture Action Bar */}
      <div className="relative z-10 mx-3 mb-3 bg-slate-950/90 backdrop-blur-xl px-4 py-2.5 rounded-2xl border border-white/15 flex items-center justify-between gap-3 shadow-xl">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-xl flex-shrink-0">
            {signData.icon}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] text-cyan-400 font-extrabold tracking-wider uppercase">
                {signData.label}
              </span>
              <span className="text-[10px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-1.5 py-0.5 rounded font-semibold">
                {signData.handshape}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-semibold text-white truncate mt-0.5">
              {activeStepText}
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-2.5 py-1 rounded-full flex-shrink-0">
          <Hand className="w-3.5 h-3.5" />
          <span>{isPerformingSign ? `Step ${stepIndex + 1}/${steps.length}` : 'Complete'}</span>
        </div>
      </div>
    </div>
  );
};
