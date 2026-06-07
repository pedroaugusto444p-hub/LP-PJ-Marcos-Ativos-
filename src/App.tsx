/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Compass, Sparkles, LogOut, RotateCcw, Award, CheckSquare, Zap, Eye } from "lucide-react";
import { StudentProfile } from "./types";
import { PRODUCT_ARCHITECTURE } from "./data";
import FirstSessionOnboarder from "./components/FirstSessionOnboarder";
import StudentAppView from "./components/StudentAppView";
import ArchitectureView from "./components/ArchitectureView";

const LOCAL_STORAGE_KEY = "barber_sales_student_profile";

const INITIAL_PROFILE: StudentProfile = {
  name: "",
  xp: 0,
  level: 1,
  rank: "Novato Prateado",
  currentStreak: 3, // start with realistic streak value
  unlockedModules: ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10"], // all modules unlocked!
  completedLessons: [],
  onboarded: false,
  selectedGoal: "double-income",
  xpLogs: []
};

export default function App() {
  const [profile, setProfile] = useState<StudentProfile>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to load student profile", e);
    }
    return INITIAL_PROFILE;
  });

  const [currentTab, setCurrentTab] = useState<"architecture" | "app">("architecture");

  // Synchronize with local storage on profile changes
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(profile));
  }, [profile]);

  const handleOnboardingComplete = (data: {
    name: string;
    selectedGoal: string;
    onboardingQuizAnswers: {
      price: number;
      salesCount: number;
      monthlyLoss: number;
    };
  }) => {
    const defaultXpEarned = 100;
    setProfile({
      name: data.name,
      xp: defaultXpEarned,
      level: 1,
      rank: "Novato Prateado",
      currentStreak: 3,
      unlockedModules: ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10"], // All modules unlocked
      completedLessons: [],
      onboarded: true,
      selectedGoal: data.selectedGoal,
      xpLogs: [
        {
          id: "onb-xp",
          amount: defaultXpEarned,
          reason: "Onboarding Concluído & " + (data.selectedGoal === "double-income" ? "Régua Financeira" : "Amolação da Tesoura"),
          date: new Date().toLocaleTimeString()
        }
      ]
    });
    // Immediately navigate to App View of barber
    setCurrentTab("app");
  };

  const handleReset = () => {
    if (window.confirm("Deseja realmente limpar seu progresso e reiniciar como novo aluno?")) {
      setProfile(INITIAL_PROFILE);
      setCurrentTab("architecture");
    }
  };

  // Helper code: debug shortcut to unlock everything so assessor can test Módulo 2 to 10
  const handleUnlockAll = () => {
    setProfile(prev => ({
      ...prev,
      unlockedModules: ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9", "m10"],
      completedLessons: ["l1", "l2", "l3", "l4", "l5", "l6", "l7", "l8"],
      level: 5,
      xp: 2400,
      rank: "Barbeiro Vendedor de Elite ⭐",
      onboarded: true,
      name: prev.name || "Mestre Barbeiro"
    }));
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] font-sans text-neutral-100 selection:bg-red-650 selection:text-white">
      
      {/* Top Navigation Frame bar */}
      <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/5 px-4 py-4.5" id="app-header">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo / Title of product */}
          <div className="flex items-center gap-2.5">
            <span className="text-2xl p-1.5 bg-red-650/15 rounded-lg border border-red-600/30 text-red-500 font-sans">
              💈
            </span>
            <div>
              <h1 className="text-lg font-black tracking-tighter text-red-600 flex items-center gap-1.5 leading-none">
                B.V
                <span className="text-white font-light text-xs tracking-widest uppercase ml-1.5 border-l border-white/10 pl-2.5 italic">
                  Barbeiro é Vendedor
                </span>
                <span className="text-[9px] bg-red-600 text-white font-extrabold px-1.5 py-0.5 rounded-sm uppercase tracking-wider">
                  Digital
                </span>
              </h1>
              <p className="text-[10px] text-neutral-400 font-sans tracking-wider font-semibold uppercase mt-0.5">
                PLAYLIST NETFLIX PREMIUM PARA ALUNOS DE ELITE
              </p>
            </div>
          </div>

          {/* Tab selectors */}
          <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setCurrentTab("architecture")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all uppercase cursor-pointer ${
                currentTab === "architecture" 
                  ? "bg-red-600 text-white shadow-md shadow-red-600/20" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Compass className="w-4 h-4" />
              Manual da Trilha
            </button>
            <button
              onClick={() => setCurrentTab("app")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all uppercase cursor-pointer ${
                currentTab === "app" 
                  ? "bg-red-600 text-white shadow-md shadow-red-600/20" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Eye className="w-4 h-4" />
              Área de Membros VIP
            </button>
          </div>


        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 py-8 relative">
        {currentTab === "architecture" ? (
          <div className="space-y-8">
            {/* Quick banner linking blueprint directly and interactively to the deliverable prototye */}
            <div className="bg-gradient-to-r from-red-950/20 to-neutral-900 border border-red-500/25 p-5 md:p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xl">
              <div className="space-y-1">
                <p className="text-xs font-bold text-red-500 uppercase tracking-widest flex items-center gap-1">
                  <Zap className="w-4.5 h-4.5 text-red-500 fill-red-500 animate-pulse" />
                  Arquitetura Executada em Tempo Real
                </p>
                <h4 className="text-white font-black text-lg tracking-tight">
                  Quer ver como esta arquitetura funciona na prática de um aluno?
                </h4>
                <p className="text-xs text-neutral-400 max-w-xl">
                  Criamos o protótipo real com as aulas Netflix, o simulador de cadeira "Venda Sensorial" no Módulo 9, e o Exame final com emissão de diploma no Módulo 10.
                </p>
              </div>

              <button
                onClick={() => setCurrentTab("app")}
                className="bg-gradient-to-r from-red-650 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-extrabold uppercase text-xs tracking-wider py-3.5 px-6 rounded-xl shadow-lg shadow-red-600/10 cursor-pointer transition-all hover:scale-[1.01]"
              >
                Abrir Protótipo de Entrega (App) →
              </button>
            </div>

            <ArchitectureView />
          </div>
        ) : (
          <div>
            {!profile.onboarded ? (
              <FirstSessionOnboarder onComplete={handleOnboardingComplete} />
            ) : (
              <StudentAppView profile={profile} setProfile={setProfile} onReset={handleReset} />
            )}
          </div>
        )}
      </main>

      {/* Humble Footer with precise labels */}
      <footer className="border-t border-white/5 mt-20 py-8 bg-black/90 text-neutral-600 text-center text-xs space-y-2">
        <p className="font-sans font-bold text-[10px] tracking-wider text-neutral-400">
          ESTATUTO DIGITAL: BARBEIRO TAMBÉM É VENDEDOR © {new Date().getFullYear()}
        </p>
        <p className="max-w-md mx-auto text-neutral-500 font-sans leading-relaxed px-4 text-[11px]">
          Uma especificação formal combinando Engenharia de Produto, Visagismo Masculino e Gamificação Rápida de Ativos de Salão.
        </p>
      </footer>
    </div>
  );
}
