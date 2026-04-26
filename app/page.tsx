"use client";
import React, { useState, useEffect, Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Text, MeshDistortMaterial, Environment } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Lock, Zap, Globe, Menu, X, ChevronRight } from 'lucide-react';

// --- 3D COMPONENTS ---
function AlliancePlanet({ position, color, name }: { position: [number, number, number], color: string, name: string }) {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh position={position}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <MeshDistortMaterial color={color} speed={3} distort={0.4} />
      </mesh>
      <Text position={[position[0], position[1] - 0.25, position[2]]} fontSize={0.08} color="white">
        {name}
      </Text>
    </Float>
  );
}

// --- MAIN PAGE ---
export default function SSUniverse() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#020210] text-white overflow-x-hidden font-sans">
      
      {/* 1. LOADING SCREEN ANIMATION */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            exit={{ opacity: 0, scale: 1.5 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          >
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-center"
            >
              <div className="w-24 h-24 border-t-2 border-cyan-500 rounded-full animate-spin mb-4 shadow-[0_0_20px_cyan]" />
              <h2 className="text-cyan-400 tracking-[0.5em] font-bold">ASSEMBLING UNIVERSE</h2>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. COSMIC BACKGROUND (Three.js) */}
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 3] }}>
          <Suspense fallback={null}>
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <AlliancePlanet position={[-1, 0.5, 0]} color="#00f2ff" name="Clicklify" />
            <AlliancePlanet position={[1, -0.2, 0]} color="#fbbf24" name="Zandor Zeal" />
            <AlliancePlanet position={[0.2, 0.8, -0.5]} color="#22c55e" name="LearnPeak" />
            <Environment preset="city" />
          </Suspense>
        </Canvas>
      </div>

      {/* 3. ULTRA SMART HEADER */}
      <nav className="fixed top-0 w-full z-50 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-tr from-cyan-500 to-indigo-600 rounded-lg shadow-lg shadow-cyan-500/20" />
            <span className="font-black text-xl tracking-tighter">SS UNIVERSE</span>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* 4. HERO SECTION */}
      <section className="relative z-10 pt-32 px-6 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 3.2 }}
        >
          <span className="px-4 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs mb-6 inline-block">
            <Shield className="inline w-3 h-3 mr-1" /> ALLIANCE VERIFIED
          </span>
          <h1 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-white via-cyan-200 to-indigo-400 bg-clip-text text-transparent">
            For A Better <br/> Future
          </h1>
          <p className="max-w-xl mx-auto text-gray-400 text-lg mb-10">
            The central command for the world's most innovative alliances. 
            Connect, Learn, and Scale in our digital ecosystem.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-cyan-600 rounded-full font-bold hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all">
              Enter Universe
            </button>
            <button className="px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full font-bold">
              Alliances
            </button>
          </div>
        </motion.div>
      </section>

      {/* 5. ALLIANCE HUB (MOBILE READY) */}
      <section className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 p-6 mt-20 max-w-7xl mx-auto">
        <GlassCard title="Clicklify" desc="Digital Skills Lab" color="cyan" />
        <GlassCard title="Step By Step" desc="Learning Roadmap" color="indigo" />
        <GlassCard title="LearnPeak" desc="EcoSave Missions" color="green" />
      </section>

      {/* 6. SECURITY FOOTER */}
      <footer className="relative z-10 py-10 text-center border-t border-white/5 mt-20 bg-black/50 backdrop-blur-3xl">
         <div className="flex justify-center gap-8 mb-4 opacity-50 grayscale hover:grayscale-0 transition-all">
            <div className="flex items-center gap-1 text-xs"><Lock size={14}/> SSL SECURED</div>
            <div className="flex items-center gap-1 text-xs"><Zap size={14}/> 2FA PROTECTED</div>
         </div>
         <p className="text-gray-600 text-sm">© 2026 SS Universe Alliances. Built for Maximum Scalability.</p>
      </footer>
    </div>
  );
}

function GlassCard({ title, desc, color }: { title: string, desc: string, color: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-2xl flex flex-col gap-4 group cursor-pointer"
    >
      <div className={`w-12 h-12 rounded-2xl bg-${color}-500/20 flex items-center justify-center text-${color}-400 group-hover:scale-110 transition-transform`}>
        <Globe size={24} />
      </div>
      <h3 className="text-2xl font-bold">{title}</h3>
      <p className="text-gray-400">{desc}</p>
      <div className="flex items-center text-cyan-400 font-bold gap-2 mt-4">
        Lauch Portal <ChevronRight size={16} />
      </div>
    </motion.div>
  );
}
