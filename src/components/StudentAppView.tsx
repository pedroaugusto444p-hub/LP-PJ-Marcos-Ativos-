/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Scissors, Award, Sparkles, CheckCircle, TrendingUp, Flame, Search, 
  DollarSign, Shield, MessageSquare, Lock, Play, Pause, ChevronDown, 
  ChevronUp, Clock, Calendar, Check, AlertCircle, RefreshCw, Trophy, 
  FileText, Printer, Volume2, PlayCircle, Star, Sparkle
} from "lucide-react";
import { COURSES_DATA, ROLEPLAY_SCENARIOS } from "../data";
import { StudentProfile, Module, Lesson, RoleplayScenario } from "../types";

export function getAllLessonsForModule(mod: Module): Lesson[] {
  if (mod.id === "m1") {
    return mod.lessons;
  }
  
  const list = [...(mod.lessons || [])];
  
  if (list.length < 5) {
    const existingCount = list.length;
    const thematicTitles = [
      "Processo de Ativação do Visagismo Rápido",
      "Controle Deslizante e Alinhamento Lateral",
      "Ergonomia Prática de Atendimento Concreto",
      "Análise de Textura e Caimento Natural",
      "Roteiro de Retorno Blindado e Fechamento"
    ];
    
    for (let i = existingCount; i < 5; i++) {
      const lessonIndex = i + 1;
      const title = `${mod.index}.${lessonIndex} ${thematicTitles[i] || "Abordagem Teórica e Prática"}`;
      
      list.push({
        id: `${mod.id}_sub_${lessonIndex}`,
        moduleId: mod.id,
        title: title,
        description: `Treinamento intensivo prático de nível premium para aperfeiçoar suas competências em ${mod.objective.toLowerCase()}. Domine este segredo de cadeira e reduza seu tempo por cabeça.`,
        objective: `Aplicar a técnica de ${title} de maneira consistente com foco em ${mod.objective.toLowerCase()}.`,
        duration: `${5 + (i % 3)} min`,
        action: `Pratique a técnica ensinada em ${title} no seu próximo cliente por 3 a 5 minutos consecutivos.`,
        videoCover: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&auto=format&fit=crop&q=60",
        quiz: {
          question: `Qual o principal benefício técnico de aplicar o método de ${title}?`,
          options: [
            "Economizar tempo de bancada e organizar pentes",
            `Garantir uma execução simétrica, ergonômica e focada em ${mod.objective.toLowerCase()}`,
            "Apenas entreter o cliente durante o atendimento de corte",
            "Permitir realizar o corte com ferramentas analógicas simples"
          ],
          correctIndex: 1,
          explanation: `Excelente! O método de ${title} foi desenvolvido para otimizar movimentos e postura, garantindo maior precisão e aumentando o valor agregado do seu tempo.`
        }
      });
    }
  }
  
  return list.slice(0, 5);
}

const getModulePosterDetails = (modId: string, idx: number) => {
  const posters: Record<string, { title: string; bottomLabel: string; bgImage: string; hasCrown: boolean; hasYellowBgUrl?: boolean }> = {
    m1: {
      title: "Boas Vindas",
      bottomLabel: "O SEGREDO - LETÍCIA UNTERSTELL - MÓDULO 01",
      bgImage: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&auto=format&fit=crop&q=80",
      hasCrown: false
    },
    m2: {
      title: "O melhor Suporte",
      bottomLabel: "O SEGREDO - LETÍCIA UNTERSTELL - MÓDULO 02",
      bgImage: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&auto=format&fit=crop&q=80",
      hasCrown: true,
      hasYellowBgUrl: true
    },
    m3: {
      title: "Como sair na frente",
      bottomLabel: "O SEGREDO - LETÍCIA UNTERSTELL - MÓDULO 03",
      bgImage: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&auto=format&fit=crop&q=80",
      hasCrown: true
    },
    m4: {
      title: "Comunicação x1",
      bottomLabel: "O SEGREDO - LETÍCIA UNTERSTELL - MÓDULO 04",
      bgImage: "https://images.unsplash.com/photo-1512864084360-7c0c4d0a0845?w=800&auto=format&fit=crop&q=80",
      hasCrown: false
    },
    m5: {
      title: "Visagismo Rápido",
      bottomLabel: "O SEGREDO - HARMONIA FACIAL - MÓDULO 05",
      bgImage: "https://images.unsplash.com/photo-1593702295094-aea22597af65?w=800&auto=format&fit=crop&q=80",
      hasCrown: false
    },
    m6: {
      title: "Venda Passiva",
      bottomLabel: "RITUAL DE CADEIRA - MULTIPLICAR - MÓDULO 06",
      bgImage: "https://images.unsplash.com/photo-1532710093739-9470acff878f?w=800&auto=format&fit=crop&q=80",
      hasCrown: false
    },
    m7: {
      title: "Script Secreto",
      bottomLabel: "AGENDAMENTO RECORRENTE AUTOMÁTICO - MÓDULO 07",
      bgImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&auto=format&fit=crop&q=80",
      hasCrown: false
    },
    m8: {
      title: "Mídias Sociais",
      bottomLabel: "FOTO E VÍDEO EXCELENTES - INSTAGRAM - MÓDULO 08",
      bgImage: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&auto=format&fit=crop&q=80",
      hasCrown: false
    },
    m9: {
      title: "Roleplay Prático",
      bottomLabel: "SIMULADOR DE VENDAS - BARBEARIA - MÓDULO 09",
      bgImage: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=800&auto=format&fit=crop&q=80",
      hasCrown: false
    },
    m10: {
      title: "Certificado VIP",
      bottomLabel: "PROVA FINAL & FORMATURA - ELITE - MÓDULO 10",
      bgImage: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop&q=80",
      hasCrown: true
    }
  };

  return posters[modId] || {
    title: `Módulo ${idx + 1}`,
    bottomLabel: `O SEGREDO - CURSO DE VENDAS - MÓDULO ${idx + 1}`,
    bgImage: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&auto=format&fit=crop&q=80",
    hasCrown: false
  };
};

interface LessonsCarouselProps {
  moduleLessons: Lesson[];
  activeLesson: Lesson | null;
  setActiveLesson: (les: Lesson | null) => void;
  videoPlaying: boolean;
  setVideoPlaying: (playing: boolean) => void;
  profile: StudentProfile;
}

export function LessonsCarousel({
  moduleLessons,
  activeLesson,
  setActiveLesson,
  videoPlaying,
  setVideoPlaying,
  profile
}: LessonsCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [dragged, setDragged] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsMouseDown(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
    setDragged(false);
  };

  const handleMouseLeave = () => {
    setIsMouseDown(false);
  };

  const handleMouseUp = () => {
    setIsMouseDown(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // Drag scroll velocity
    if (Math.abs(x - startX) > 5) {
      setDragged(true);
    }
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div className="relative group/carousel py-2">
      {/* Scroll indicator badges on hover */}
      <div className="absolute left-2 top-1/2 -translate-y-1/2 z-20 pointer-events-none opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300">
        <div className="bg-black/90 text-red-500 font-extrabold px-3 py-2 rounded-lg border border-white/10 text-[9px] shadow-2xl flex items-center gap-1">
          <span>◀</span> ARRASTE PARA ROLAR
        </div>
      </div>
      <div className="absolute right-2 top-1/2 -translate-y-1/2 z-20 pointer-events-none opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300">
        <div className="bg-black/90 text-red-500 font-extrabold px-3 py-2 rounded-lg border border-white/10 text-[9px] shadow-2xl flex items-center gap-1">
          ARRASTE PARA ROLAR <span>▶</span>
        </div>
      </div>

      {/* Horizontal Draggable row */}
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className="flex gap-4 overflow-x-auto scroll-smooth cursor-grab active:cursor-grabbing select-none pb-4 pt-1 px-1 custom-scrollbar-hidden"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {moduleLessons.map((les, lesIdx) => {
          const isLesActive = activeLesson?.id === les.id;
          const isLesCompleted = profile.completedLessons.includes(les.id);
          
          return (
            <div
              key={les.id}
              onClick={(e) => {
                e.stopPropagation();
                if (!dragged) {
                  setActiveLesson(les);
                  setVideoPlaying(true);
                  // Scroll to video screen smoothly
                  document.getElementById("netflix-hero-player")?.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className={`flex-shrink-0 w-[240px] md:w-[280px] bg-[#0c0c0c] border rounded-xl overflow-hidden shadow-xl transition-all duration-300 hover:scale-[1.02] flex flex-col justify-between ${
                isLesActive 
                  ? "border-red-600 ring-2 ring-red-600/20" 
                  : "border-white/5 hover:border-white/15"
              }`}
            >
              {/* Cover Aspect-Video Image */}
              <div className="relative aspect-video w-full overflow-hidden bg-neutral-950">
                <img 
                  src={les.videoCover} 
                  alt={les.title} 
                  className={`w-full h-full object-cover transition-transform duration-500 hover:scale-105 pointer-events-none ${isLesActive ? "opacity-70" : "opacity-40"}`}
                  referrerPolicy="no-referrer"
                />
                
                {/* Micro Indicators */}
                <div className="absolute top-2.5 left-2.5 flex gap-1">
                  <span className="bg-black/80 backdrop-blur-md text-[7px] text-white font-black px-1.5 py-0.5 rounded uppercase tracking-wider border border-white/5">
                    EP {lesIdx + 1}
                  </span>
                  {isLesCompleted && (
                    <span className="bg-emerald-600/90 text-[7.5px] text-white font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                      CONCLUÍDO ✔
                    </span>
                  )}
                </div>

                {/* Video Duration */}
                <span className="absolute bottom-2.5 right-2 a bg-black/80 backdrop-blur-md text-[8.5px] font-sans text-neutral-300 px-1.5 py-0.5 rounded border border-white/5 font-black">
                  {les.duration}
                </span>

                {/* Selected active check bars */}
                {isLesActive && (
                  <div className="absolute inset-0 bg-black/45 flex items-center justify-center">
                    {videoPlaying ? (
                      <div className="flex gap-1 items-end h-4">
                        <div className="w-1 bg-red-600 rounded-full animate-pulse h-4" />
                        <div className="w-1 bg-red-600 rounded-full animate-pulse h-2" />
                        <div className="w-1 bg-red-600 rounded-full animate-pulse h-3.5" />
                        <div className="w-1 bg-red-600 rounded-full animate-pulse h-1.5" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-600/20">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Lesson meta under banner */}
              <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2.5">
                <div className="space-y-1">
                  <h5 className="font-extrabold text-white text-[11px] leading-tight line-clamp-1">
                    {les.title}
                  </h5>
                  <p className="text-[10px] text-neutral-400 font-light line-clamp-2 leading-relaxed">
                    {les.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[8.5px]">
                  <span className={`font-black tracking-wider uppercase ${isLesActive ? "text-red-500 animate-pulse" : "text-neutral-500"}`}>
                    {isLesActive ? "REPRODUZINDO" : "ASSISTIR AULA"}
                  </span>
                  <span className="text-neutral-500 font-sans font-bold text-[8px]">REPRODUZIR</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface StudentAppViewProps {
  profile: StudentProfile;
  setProfile: React.Dispatch<React.SetStateAction<StudentProfile>>;
  onReset: () => void;
}

export default function StudentAppView({ profile, setProfile, onReset }: StudentAppViewProps) {
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(
    COURSES_DATA[0] ? getAllLessonsForModule(COURSES_DATA[0])[0] : null
  );
  
  // Video player playing simulation fields
  const [videoPlaying, setVideoPlaying] = useState<boolean>(false);
  const [videoProgress, setVideoProgress] = useState<number>(0);
  const [videoDurationSeconds] = useState<number>(180); // 3 minutes mock length
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [quizAnswered, setQuizAnswered] = useState<number | null>(null);
  const [quizSuccess, setQuizSuccess] = useState<boolean | null>(null);
  const videoInterval = useRef<NodeJS.Timeout | null>(null);

  // Roleplay simulator state
  const [activeScenario, setActiveScenario] = useState<RoleplayScenario | null>(null);
  const [scenarioStepId, setScenarioStepId] = useState<number>(1);
  const [scenarioHistory, setScenarioHistory] = useState<Array<{ text: string; sender: "customer" | "you" | "system" }>>([]);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [scenarioFeedback, setScenarioFeedback] = useState<string>("");
  const [scenarioComplete, setScenarioComplete] = useState<boolean>(false);

  // Exam state
  const [examStarted, setExamStarted] = useState<boolean>(false);
  const [examStep, setExamStep] = useState<number>(0);
  const [examAnswers, setExamAnswers] = useState<number[]>([]);
  const [examComplete, setExamComplete] = useState<boolean>(false);
  const [examPassed, setExamPassed] = useState<boolean>(false);

  const examQuestions = [
    {
      q: "Qual elemento do visagismo lateral instantaneamente aumenta a percepção de simetria facial em 200%?",
      o: [
        "Desbastar o topo com tesoura de dente aleatória",
        "Desenhar o contorno (pezinho) perfeitamente reto, alinhado à costeleta",
        "Passar gel molhado sem escovar",
        "Pintar o couro cabeludo de preto"
      ],
      correct: 1,
      exp: "O pezinho reto emoldura o rosto e eleva as linhas laterais de simetria!"
    },
    {
      q: "Como o barbeiro vendedor cria posse psicológica instantânea (Endowment Effect) de um shampoo?",
      o: [
        "Ameaça não cortar mais o cabelo se ele não comprar",
        "Discursa os ingredientes químicos técnicos em latim",
        "Aplica o produto em demonstração ativa e coloca o frasco na mão dele",
        "Cola etiquetas de preço de desconto de mentira"
      ],
      correct: 2,
      exp: "Colocar o produto de demonstração na mão do cliente faz seu cérebro já agir como proprietário!"
    },
    {
      q: "Qual a melhor reiteração do script de retenção de agenda na retirada da capa?",
      o: [
        "'Sua costeleta vai crescer em 15 dias perdendo esse visual. Já vamos deixar garantido seu retoque de pezinho para quarta dia 22?'",
        "'Você quer marcar outra hora quando lembrar?'",
        "'Volta aí depois que tiver feião hein, valeu!'",
        "'Seu cabelo tá crescendo muito rápido, acho que você tá com problemas hormonais.'"
      ],
      correct: 0,
      exp: "Prescrever o retorno exato amparado no crescimento biológico elimina o esforço decisório do cliente."
    }
  ];

  // Video simulated play effect
  useEffect(() => {
    if (videoPlaying) {
      videoInterval.current = setInterval(() => {
        setVideoProgress(prev => {
          if (prev >= 100) {
            setVideoPlaying(false);
            if (videoInterval.current) clearInterval(videoInterval.current);
            return 100;
          }
          return prev + (1.5 * playbackSpeed);
        });
      }, 1000);
    } else {
      if (videoInterval.current) {
        clearInterval(videoInterval.current);
      }
    }
    return () => {
      if (videoInterval.current) clearInterval(videoInterval.current);
    };
  }, [videoPlaying, playbackSpeed]);

  // Reset quiz state when switching lesson
  useEffect(() => {
    setVideoPlaying(false);
    setVideoProgress(0);
    setQuizAnswered(null);
    setQuizSuccess(null);
  }, [activeLesson]);

  // Deactivated awardXP for anti-gamification scope
  const awardXP = (amount: number, reason: string) => {
    // Gamification is removed
  };

  const selectModule = (mod: Module) => {
    setSelectedModuleId(mod.id);
    const lessons = getAllLessonsForModule(mod);
    if (lessons.length > 0) {
      const isAlreadyInModule = activeLesson && lessons.some(l => l.id === activeLesson.id);
      if (!isAlreadyInModule) {
        setActiveLesson(lessons[0]);
      }
    } else {
      setActiveLesson(null);
    }
  };

  const handleQuizAnswer = (optionIdx: number) => {
    if (!activeLesson) return;
    setQuizAnswered(optionIdx);
    
    const isCorrect = optionIdx === activeLesson.quiz.correctIndex;
    setQuizSuccess(isCorrect);
    
    if (isCorrect && !profile.completedLessons.includes(activeLesson.id)) {
      // Mark lesson complete
      const updatedCompleted = [...profile.completedLessons, activeLesson.id];
      
      // Determine if this unlocks the next module
      let updatedUnlocked = [...profile.unlockedModules];
      const currentModuleIndex = COURSES_DATA.findIndex(m => m.id === activeLesson.moduleId);
      const nextModule = COURSES_DATA[currentModuleIndex + 1];
      
      if (nextModule && !profile.unlockedModules.includes(nextModule.id)) {
        updatedUnlocked.push(nextModule.id);
      }
      
      setProfile(prev => ({
        ...prev,
        completedLessons: updatedCompleted,
        unlockedModules: updatedUnlocked
      }));
    }
  };

  const getCategoryThemeColor = (category: string) => {
    switch (category) {
      case "Fundamentos Técnicos": return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "Cortes na Prática": return "bg-purple-500/10 text-purple-400 border-purple-500/20";
      case "A Arte de Vender": return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      default: return "bg-amber-500/10 text-amber-400 border-amber-500/30";
    }
  };

  const getModuleBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case "Scissors": return <Scissors className="w-5 h-5 text-amber-400" />;
      case "Sparkles": return <Sparkles className="w-5 h-5 text-indigo-400" />;
      case "CheckCircle": return <CheckCircle className="w-5 h-5 text-pink-400" />;
      case "TrendingUp": return <TrendingUp className="w-5 h-5 text-emerald-400" />;
      case "Flame": return <Flame className="w-5 h-5 text-purple-400" />;
      case "Search": return <Search className="w-5 h-5 text-teal-400" />;
      case "DollarSign": return <DollarSign className="w-5 h-5 text-yellow-400" />;
      case "Shield": return <Shield className="w-5 h-5 text-violet-400" />;
      case "MessageSquare": return <MessageSquare className="w-5 h-5 text-orange-400" />;
      default: return <Award className="w-5 h-5 text-yellow-500" />;
    }
  };

  // Scenario Simulator Mechanics
  const startScenario = (scenario: RoleplayScenario) => {
    setActiveScenario(scenario);
    setScenarioStepId(1);
    setSelectedOptionIndex(null);
    setScenarioFeedback("");
    setScenarioComplete(false);
    setScenarioHistory([
      { text: `Sessão iniciada com ${scenario.customerName}.`, sender: "system" },
      { text: `Perfil do Cliente: ${scenario.customerProfile}`, sender: "system" },
      { text: scenario.initialMessage, sender: "customer" }
    ]);
  };

  const handleScenarioMove = (optionIdx: number) => {
    if (!activeScenario) return;
    setSelectedOptionIndex(optionIdx);
    
    const curStep = activeScenario.steps.find(s => s.id === scenarioStepId);
    if (!curStep) return;
    const option = curStep.options[optionIdx];
    
    // Add player dialog
    const updatedHistory = [
      ...scenarioHistory,
      { text: option.text, sender: "you" as const }
    ];
    setScenarioHistory(updatedHistory);
    setScenarioFeedback(option.feedback);

    setTimeout(() => {
      const systemFeedbackNode = { 
        text: `Feedback: ${option.feedback} ${option.isCorrect ? '(Comportamento Correto ✔️)' : '(Comportamento Errado ⚠️)'}`, 
        sender: "system" as const 
      };
      
      if (option.nextStepId !== null) {
        const nextStep = activeScenario.steps.find(s => s.id === option.nextStepId);
        if (nextStep) {
          setScenarioHistory(prev => [
            ...prev, 
            systemFeedbackNode,
            { text: nextStep.prompt, sender: "customer" as const }
          ]);
          setScenarioStepId(option.nextStepId);
          setSelectedOptionIndex(null);
          setScenarioFeedback("");
        } else {
          endScenario(true);
        }
      } else {
        // Ends here
        const success = option.isCorrect;
        endScenario(success);
      }
    }, 1800);
  };

  const endScenario = (success: boolean) => {
    setScenarioComplete(true);
    if (success) {
      setScenarioHistory(prev => [
        ...prev, 
        { text: "🎈 Parabéns! Você desarmou o cliente, resolveu a dor dele e gerou faturamento extra na cadeira usando venda consultiva!", sender: "system" }
      ]);
      
      // Unlock module 10 if not unlocked
      if (!profile.unlockedModules.includes("m10")) {
        setProfile(prev => ({
          ...prev,
          unlockedModules: [...prev.unlockedModules, "m10"]
        }));
      }
    } else {
      setScenarioHistory(prev => [
        ...prev, 
        { text: "💥 Falha Comercial. O cliente sentiu que você empurrou o produto ou ignorou sua urgência e saiu apressado.", sender: "system" }
      ]);
    }
  };

  // Exam Mechanics
  const handleExamAnswer = (idx: number) => {
    const updatedAnswers = [...examAnswers, idx];
    setExamAnswers(updatedAnswers);
    
    if (examStep < examQuestions.length - 1) {
      setExamStep(examStep + 1);
    } else {
      // Calculate grade
      let correctCount = 0;
      updatedAnswers.forEach((ans, qIdx) => {
        if (ans === examQuestions[qIdx].correct) correctCount++;
      });
      
      const passed = correctCount === examQuestions.length;
      setExamComplete(true);
      setExamPassed(passed);
      
      if (passed) {
        // Save milestone
        setProfile(prev => ({
          ...prev,
          rank: "Barbeiro Vendedor de Elite ⭐"
        }));
      }
    }
  };

  const restartExam = () => {
    setExamStarted(true);
    setExamStep(0);
    setExamAnswers([]);
    setExamComplete(false);
    setExamPassed(false);
  };

  return (
    <div className="space-y-8" id="student-app-view">
      {/* Top Banner - Netflix Premium Student Dashboard Overview */}
      {selectedModuleId === null && (
        <div className="relative bg-gradient-to-r from-[#030303] to-[#0e0e0e] border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 overflow-hidden shadow-2xl" id="student-overview">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-600/5 via-transparent to-transparent pointer-events-none" />
          <div className="space-y-3 relative z-10">
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="w-16 h-16 rounded-md bg-gradient-to-tr from-red-600 to-red-800 flex items-center justify-center text-white text-3xl font-black shadow-md border-2 border-white/10 group-hover:scale-105 transition-all">
                  <Trophy className="w-8 h-8 text-neutral-100" />
                </div>
                <span className="absolute -bottom-1 -right-1 bg-red-600 text-[8px] font-black uppercase text-white px-1.5 py-0.5 rounded-sm border border-black animate-pulse">
                  VIP
                </span>
              </div>
              <div>
                <p className="text-[10px] font-black text-red-500 uppercase tracking-widest flex items-center gap-1 leading-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse"></span>
                  Assinatura Premium Ativa
                </p>
                <h2 className="text-2xl font-black text-white tracking-tight uppercase mt-1">
                  {profile.name || "Aluno de Elite"}
                </h2>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-3 text-xs pt-1">
              <span className="px-2.5 py-1 bg-white/5 text-neutral-300 rounded border border-white/5 font-medium">
                Conexão Diária: <strong className="text-red-500 font-bold">{profile.currentStreak} Dias</strong>
              </span>
              <span className="text-neutral-700 font-sans font-black">|</span>
              <span className="text-neutral-400 font-medium">
                Foco Atual: {profile.selectedGoal === "double-income" ? "Dobrar Ganhos 📈" : profile.selectedGoal === "technical-mastery" ? "Técnica Forte ✂️" : "Agenda Cheia 📅"}
              </span>
            </div>
          </div>

          {/* Netflix Course Progression Card instead of Level and XP */}
          <div className="w-full md:w-80 bg-black/40 border border-white/5 p-5 rounded-xl space-y-3 relative z-10">
            <div className="flex justify-between items-center text-xs font-bold text-neutral-300">
              <span>Progresso da Maratona</span>
              <span className="text-red-500 font-black uppercase tracking-wider text-[10px]">
                {profile.completedLessons.length} ASSISTIDAS
              </span>
            </div>
            <div className="h-1.5 bg-neutral-900 rounded-full overflow-hidden">
              <div 
                className="h-full bg-red-600 transition-all duration-300"
                style={{ 
                  width: `${Math.min(
                    100, 
                    (profile.completedLessons.length / 
                      Math.max(1, COURSES_DATA.reduce((acc, m) => acc + getAllLessonsForModule(m).length, 0))) * 100
                  )}%` 
                }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-neutral-500">
              <span>Certificado de Vendas e Corte disponível de forma ilimitada</span>
            </div>
          </div>
        </div>
      )}

      {/* Screen 2 Top Navigation and Carbon wave Backdrops (Image 2 style) */}
      {selectedModuleId !== null && (
        (() => {
          const selectedModule = COURSES_DATA.find(c => c.id === selectedModuleId);
          if (!selectedModule) return null;
          return (
            <div className="space-y-6">
              {/* Back actions and progress indicators */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-neutral-950/60 border border-white/5 p-4 rounded-2xl shadow-xl">
                <button
                  onClick={() => setSelectedModuleId(null)}
                  className="flex items-center gap-2 text-xs font-bold text-neutral-300 hover:text-white transition-all cursor-pointer bg-black/45 hover:bg-neutral-900 py-2 px-4 rounded-xl border border-white/5 shadow"
                >
                  <span className="text-sm font-bold text-red-500">←</span> Ver todos os módulos
                </button>

                <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                  {/* Search query field inside active module videos */}
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-500" />
                    <input 
                      type="text"
                      placeholder="Pesquisar aulas..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-[#0e0e0e] border border-white/5 hover:border-white/10 focus:border-red-650/40 outline-none text-xs rounded-xl pl-8 pr-3 py-1.5 w-36 sm:w-44 transition-all text-white placeholder-neutral-500"
                    />
                  </div>

                  {/* Dynamic Progress circular progress rate matching "97%" */}
                  <div className="flex items-center gap-1.5 bg-black/45 border border-white/5 py-1 px-3 rounded-full shadow">
                    <div className="relative flex items-center justify-center w-6 h-6 bg-[#0c0c0c] rounded-full border border-emerald-500 text-center shadow animate-pulse">
                      <span className="text-[8px] font-black leading-none text-emerald-400">97%</span>
                    </div>
                    <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider hidden xs:inline">Progresso</span>
                  </div>

                  {/* Class Owner Portrait / Student Avatar with glow */}
                  <div className="relative">
                    <div className="w-8 h-8 rounded-full border border-white/20 bg-neutral-900 flex items-center justify-center text-[10px] font-black text-white hover:scale-105 transition-all overflow-hidden shadow">
                      <img 
                        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                        alt="User Avatar"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Asphalt sandy wave style giant cover banner (Image 2 representation) */}
              <div className="relative rounded-2xl overflow-hidden border border-white/5 p-6 sm:p-10 shadow-2xl bg-[#080808]">
                <div 
                  className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-30 pointer-events-none"
                  style={{ backgroundImage: `url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1200&auto=format&fit=crop&q=80')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-black pointer-events-none" />

                <div className="relative z-10 space-y-1.5 max-w-xl pointer-events-none">
                  <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-red-500 px-2 py-0.5 bg-red-955/10 border border-red-500/10 rounded">
                    Módulo de Formação • {selectedModule.category}
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight uppercase">
                    {selectedModule.name.replace(/^Módulo\s+\d+:\s*/i, "")}
                  </h1>
                  <p className="text-xs text-neutral-400 font-light leading-relaxed">
                    {selectedModule.objective}
                  </p>
                </div>
              </div>
            </div>
          );
        })()
      )}

      {/* Netflix Active Lesson / Top Banner */}
      {selectedModuleId !== null && activeLesson && (
        <div className="relative rounded-2xl overflow-hidden border border-white/5 bg-black/60 shadow-2xl backdrop-blur-sm" id="netflix-hero-player">
          {/* Cinema/Player Box */}
          <div className="relative aspect-video w-full bg-black max-h-[460px] flex items-center justify-center overflow-hidden">
            <img 
              src={activeLesson.videoCover} 
              alt={activeLesson.title} 
              className="absolute inset-0 w-full h-full object-cover opacity-35"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/40" />

            {/* Video overlay controls/state */}
            {!videoPlaying && videoProgress === 0 ? (
              <button 
                onClick={() => setVideoPlaying(true)}
                className="group relative z-10 w-20 h-20 bg-red-600 hover:bg-red-500 rounded-full flex items-center justify-center text-white shadow-2xl cursor-pointer transition-all hover:scale-110"
              >
                <Play className="w-9 h-9 fill-white translate-x-0.5 text-white" />
                <div className="absolute inset-0 rounded-full bg-red-600 opacity-20 animate-ping group-hover:hidden" />
              </button>
            ) : null}

            {videoPlaying ? (
              <div className="absolute inset-0 z-10 p-4 flex flex-col justify-between pointer-events-none">
                <div className="flex justify-between items-center bg-black/40 backdrop-blur-md p-3 rounded-xl">
                  <span className="text-sm font-bold text-white flex items-center gap-1.5 leading-none">
                    <span className="w-2.5 h-2.5 bg-rose-500 rounded-full animate-pulse" />
                    Assistindo Aula de Entrega de Transformação
                  </span>
                  <span className="text-xs text-red-500 font-sans font-extrabold bg-[#0a0a0a] border border-white/5 px-2 py-0.5 rounded">
                    {activeLesson.duration}
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center space-y-2 py-10">
                  <div className="w-12 h-12 rounded-full border-2 border-t-red-600 border-neutral-800 animate-spin" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-neutral-300 drop-shadow">
                    Rodando Fluxo de Vídeo com {playbackSpeed}x de Velocidade
                  </span>
                </div>

                <div className="bg-black/60 backdrop-blur-md p-3 rounded-xl pointer-events-auto flex items-center justify-between gap-4">
                  <button 
                    onClick={() => setVideoPlaying(false)}
                    className="text-white hover:text-red-500 cursor-pointer"
                  >
                    <Pause className="w-5 h-5 fill-white" />
                  </button>
                  <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-red-600" style={{ width: `${videoProgress}%` }} />
                  </div>
                  <div className="flex items-center gap-3 text-xs text-neutral-300">
                    <span>{Math.round((videoProgress / 100) * videoDurationSeconds)}s / {videoDurationSeconds}s</span>
                    <button 
                      onClick={() => setPlaybackSpeed(prev => prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1)}
                      className="bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded font-bold text-[10px]"
                    >
                      {playbackSpeed}x
                    </button>
                  </div>
                </div>
              </div>
            ) : videoProgress > 0 ? (
              <button 
                onClick={() => setVideoPlaying(true)}
                className="group relative z-10 w-16 h-16 bg-neutral-850/90 border border-white/10 text-white rounded-full flex items-center justify-center hover:bg-neutral-800 cursor-pointer transition-all hover:scale-105"
              >
                <Play className="w-6 h-6 fill-white translate-x-0.5" />
              </button>
            ) : null}

            {/* Float badge indicators in video frame */}
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="px-2.5 py-1 text-[10px] uppercase font-bold tracking-widest bg-red-650 text-white rounded-md font-sans">
                Masterclass
              </span>
              <span className="px-2.5 py-1 text-[10px] uppercase font-bold tracking-widest bg-black/60 backdrop-blur-sm text-neutral-300 rounded-md border border-white/5">
                Resolução Vertical
              </span>
            </div>
          </div>

          {/* Under player metadata and actions */}
          <div className="p-6 md:p-8 space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-white/5">
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 text-xs font-bold uppercase rounded bg-black/40 border border-white/10 text-red-500">
                  {COURSES_DATA.find(m => m.id === activeLesson.moduleId)?.name}
                </span>
                <h3 className="text-2xl font-black text-white tracking-tight mt-1.5">
                  {activeLesson.title}
                </h3>
                <p className="text-sm text-neutral-400 max-w-xl pt-1">
                  {activeLesson.description}
                </p>

                {/* Highly Functional 'Terminei de Assistir' Button */}
                <div className="pt-3">
                  <button
                    onClick={() => {
                      setVideoProgress(100);
                      setVideoPlaying(false);
                      
                      if (!profile.completedLessons.includes(activeLesson.id)) {
                        const updatedCompleted = [...profile.completedLessons, activeLesson.id];
                        let updatedUnlocked = [...profile.unlockedModules];
                        const currentModuleIndex = COURSES_DATA.findIndex(m => m.id === activeLesson.moduleId);
                        const nextModule = COURSES_DATA[currentModuleIndex + 1];
                        
                        if (nextModule && !profile.unlockedModules.includes(nextModule.id)) {
                          updatedUnlocked.push(nextModule.id);
                        }
                        
                        setProfile(prev => ({
                          ...prev,
                          completedLessons: updatedCompleted,
                          unlockedModules: updatedUnlocked
                        }));
                      }
                    }}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-md border ${
                      profile.completedLessons.includes(activeLesson.id)
                        ? "bg-emerald-950/40 border-emerald-500/30 text-emerald-400 hover:bg-emerald-950/60"
                        : "bg-red-650 border-red-500/30 hover:bg-red-600 hover:shadow-[0_4px_12px_rgba(220,38,38,0.2)] text-white"
                    }`}
                  >
                    <CheckCircle className="w-4 h-4" />
                    {profile.completedLessons.includes(activeLesson.id) ? "Conteúdo Concluído ✓" : "Terminei de Assistir"}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-black/40 p-4 rounded-xl border border-white/5 w-full md:w-auto">
                <div className="text-2xl">🎯</div>
                <div>
                  <p className="text-xs font-bold uppercase text-red-500 tracking-wider">Objetivo Prático</p>
                  <p className="text-xs text-neutral-300 font-medium">{activeLesson.objective}</p>
                </div>
              </div>
            </div>

            {/* Dual block: Ação Concreta and Interactive Quiz */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Box Action */}
              <div className="bg-black/30 border border-white/5 p-6 rounded-xl space-y-4">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-red-650/10 flex items-center justify-center text-red-500 font-bold text-sm border border-red-550/20">
                    ✓
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">Ação Oblígua de Conclusão</h4>
                    <p className="text-[11px] text-neutral-500 uppercase tracking-widest">AÇÃO REAL FORA DO APLICATIVO</p>
                  </div>
                </div>

                <p className="text-sm text-neutral-300 leading-relaxed bg-[#0a0a0a] p-4 rounded-lg border border-white/5">
                  {activeLesson.action}
                </p>

                <div className="flex items-center gap-2 text-xs text-neutral-500">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Para validar, realize o quiz teórico ao lado. Ele comprova que você reteve o visagismo estrutural de cadeira!</span>
                </div>
              </div>

              {/* Box Interactive Quiz */}
              <div className="bg-black/30 border border-white/5 p-6 rounded-xl space-y-4" id="lesson-quiz">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-red-650/10 flex items-center justify-center text-red-500 font-bold text-sm border border-red-500/20">
                    ?
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">Quiz de Ativação de Sinapse</h4>
                    <p className="text-[11px] text-neutral-500 uppercase tracking-widest">VALIDE SEU COMPORTAMENTO E APRENDIZADO</p>
                  </div>
                </div>

                <p className="text-sm font-semibold text-white leading-relaxed">
                  {activeLesson.quiz.question}
                </p>

                <div className="space-y-2">
                  {activeLesson.quiz.options.map((option, idx) => {
                    let btnStyle = "bg-black border-white/5 text-neutral-300 hover:bg-white/5";
                    if (quizAnswered !== null) {
                      if (idx === activeLesson.quiz.correctIndex) {
                        btnStyle = "bg-emerald-950/40 border-emerald-500 text-emerald-300 font-medium";
                      } else if (idx === quizAnswered) {
                        btnStyle = "bg-rose-950/40 border-rose-500 text-rose-300";
                      } else {
                        btnStyle = "bg-black border-white/5 text-neutral-600 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={quizAnswered !== null}
                        onClick={() => handleQuizAnswer(idx)}
                        className={`w-full text-left p-3.5 rounded-lg border text-xs transition-all flex items-start gap-2.5 ${btnStyle} ${quizAnswered === null ? "cursor-pointer" : ""}`}
                      >
                        <span className="font-bold text-neutral-500 text-[11px] uppercase">
                          {String.fromCharCode(65 + idx)})
                        </span>
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>

                {quizAnswered !== null && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3.5 rounded-lg border text-xs leading-relaxed ${quizSuccess ? 'bg-emerald-950/20 border-emerald-900/60 text-emerald-400' : 'bg-rose-950/10 border-rose-900/60 text-rose-400'}`}
                  >
                    <p className="font-bold uppercase tracking-wider text-[10px] mb-1">
                      {quizSuccess ? "🎉 Resposta Exata!" : "⚠️ Poxa, quase lá!"}
                    </p>
                    <p>{activeLesson.quiz.explanation}</p>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Specialty Content: Module 9 Interactive Roleplay */}
      {selectedModuleId === "m9" && (
        <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl" id="special-roleplay">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-white/5">
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 text-xs font-bold uppercase rounded bg-red-650/10 border border-red-500/20 text-red-500">
                Módulo 9 Exclusivo
              </span>
              <h3 className="text-2xl font-black text-white tracking-tight mt-1">
                Jogo de Cadeira Cérebro Ativo 🧠
              </h3>
              <p className="text-sm text-neutral-400 font-light">
                Simule situações reais com clientes desafiadores na cadeira. Consiga vencer as objeções usando venda indireta de forma elegante!
              </p>
            </div>

            <div className="flex items-center gap-2 bg-black/40 p-2.5 rounded-lg border border-white/5 text-xs">
              <span className="text-red-500">⭐</span>
              <span className="font-bold text-neutral-300">Desafio de Atendimento</span>
            </div>
          </div>

          {!activeScenario ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {ROLEPLAY_SCENARIOS.map((sc, scIdx) => (
                <div 
                  key={sc.id}
                  className="bg-black/60 border border-white/5 rounded-xl p-5 hover:border-red-600/40 transition-all flex flex-col justify-between"
                  id={`scenario-card-${scIdx}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl p-2 bg-white/5 rounded-lg">{sc.customerAvatar}</span>
                      <div>
                        <h4 className="font-bold text-white text-base leading-snug">{sc.customerName}</h4>
                        <p className="text-[11px] text-neutral-500 uppercase font-black">Cliente Nível {scIdx + 1}</p>
                      </div>
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed italic">
                      "{sc.customerProfile.substring(0, 110)}..."
                    </p>
                  </div>

                  <button
                    onClick={() => startScenario(sc)}
                    className="w-full mt-5 bg-[#0a0a0a] hover:bg-white/5 text-red-500 border border-red-600/20 hover:border-red-500/50 font-bold py-2.5 px-4 rounded-lg text-xs transition-colors cursor-pointer"
                  >
                    Sentar Cliente na Cadeira 💈
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {/* Dialogue History Container */}
              <div className="h-64 overflow-y-auto bg-black/50 border border-white/5 rounded-xl p-4 space-y-3 flex flex-col gap-2 relative">
                {scenarioHistory.map((item, idx) => {
                  if (item.sender === "system") {
                    return (
                      <div key={idx} className="text-center text-[10px] text-neutral-500 py-1 uppercase tracking-widest font-black border-y border-white/5">
                        {item.text}
                      </div>
                    );
                  }
                  
                  const isYou = item.sender === "you";
                  return (
                    <div 
                      key={idx}
                      className={`flex ${isYou ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`p-3 max-w-sm rounded-xl text-xs leading-relaxed ${isYou ? 'bg-red-600 text-white rounded-br-none' : 'bg-white/5 text-neutral-200 rounded-bl-none border border-white/10'}`}>
                        <p className="text-[10px] uppercase font-black tracking-widest mb-1 opacity-70">
                          {isYou ? "Você (Barbeiro Vendedor)" : activeScenario.customerName.split(" ")[0]}
                        </p>
                        <p>{item.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dialogue options to choose from */}
              {!scenarioComplete ? (
                <div className="space-y-2">
                  <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-1">
                    Como você responde a este cliente?
                  </p>
                  {activeScenario.steps.find(s => s.id === scenarioStepId)?.options.map((option, idx) => (
                    <button
                      key={idx}
                      disabled={selectedOptionIndex !== null}
                      onClick={() => handleScenarioMove(idx)}
                      className={`w-full text-left p-3.5 rounded-lg border text-xs leading-relaxed transition-all ${selectedOptionIndex === idx ? 'bg-red-650/20 border-red-500 text-red-400' : 'bg-black border-white/5 hover:bg-white/5 hover:border-white/10 text-neutral-300'} ${selectedOptionIndex === null ? "cursor-pointer" : "opacity-60"}`}
                    >
                      <span className="font-bold uppercase text-[10px] mr-2 text-red-500">Opção {idx + 1}</span>
                      {option.text}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-6 bg-black/40 border border-white/5 rounded-xl text-center space-y-4">
                  <h4 className="text-lg font-black text-white">Simulação Encerrada</h4>
                  <p className="text-xs text-neutral-400 max-w-md mx-auto font-light">
                    Você rodou todo o diálogo comportamental de vendas e fixação deste cliente. Treinar no simulador constrói a musculatura cerebral para que no salão real você aja sem hesitação!
                  </p>
                  <div className="space-x-3">
                    <button
                      onClick={() => setActiveScenario(null)}
                      className="bg-black border border-white/5 text-neutral-300 py-2 px-5 rounded-lg text-xs font-bold cursor-pointer hover:bg-white/5"
                    >
                      Voltar para Seleção de Clientes
                    </button>
                    <button
                      onClick={() => startScenario(activeScenario)}
                      className="bg-red-600 text-white py-2 px-5 rounded-lg text-xs font-bold cursor-pointer hover:bg-neutral-500"
                    >
                      Simular Novamente
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Specialty Content: Module 10 Final Examination */}
      {selectedModuleId === "m10" && (
        <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl" id="final-graduation-portal">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-white/5 font-sans">
            <div className="space-y-1">
              <span className="px-2.5 py-0.5 text-xs font-bold uppercase rounded bg-red-655/10 border border-red-500/25 text-red-500 animate-pulse">
                Módulo 10 Final
              </span>
              <h3 className="text-2xl font-black text-white tracking-tight mt-1 uppercase">
                Portal de Graduação de Elite 📜
              </h3>
              <p className="text-sm text-neutral-400 font-light">
                Você percorreu a jornada de 30 dias. Chegou a hora de provar que absorveu os fundamentos de visagismo de corte e táticas secretas de vendas.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-black/40 p-2.5 rounded-lg border border-white/5 text-xs text-red-500 font-bold">
              👑 DIPLOMA EXPEDIDO NA APROVAÇÃO
            </div>
          </div>

          {!examStarted && !examComplete ? (
            <div className="bg-black/50 border border-white/5 rounded-xl p-6 text-center space-y-6">
              <div className="w-16 h-16 bg-red-650/10 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto text-3xl">
                🎓
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-black text-white">Pronto para o Exame de Sobrevivência?</h4>
                <p className="text-xs text-neutral-400 max-w-md mx-auto leading-relaxed font-light">
                  Este teste contém 3 perguntas de fusão técnica do barbeiro vendedor. Para passar e gerar o diploma em seu nome, você deve acertar todas as questões consecutivamente.
                </p>
              </div>

              {/* Requirement indicator checklist */}
              <div className="max-w-md mx-auto text-left border border-white/5 bg-[#0a0a0a] p-4 rounded-lg space-y-2.5">
                <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Acesso ao Exame</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-400">Status das Aulas Módulos 1-9</span>
                  <span className="text-emerald-500 font-bold">✓ TOTALMENTE LIBERADO</span>
                </div>
              </div>

              <button
                onClick={restartExam}
                className="bg-gradient-to-r from-red-655 to-red-500 hover:from-red-600 hover:to-red-400 text-white font-bold py-3 px-8 rounded-lg text-xs uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-red-500/10"
              >
                Começar Prova Escrita
              </button>
            </div>
          ) : examStarted && !examComplete ? (
            <div className="bg-black/50 border border-white/5 p-6 rounded-xl space-y-6">
              <div className="flex justify-between text-xs text-neutral-400 border-b border-white/5 pb-3">
                <span className="font-bold uppercase tracking-wider">Questão {examStep + 1} de {examQuestions.length}</span>
                <span className="text-red-500">Módulo 10 Final</span>
              </div>

              <div className="space-y-4">
                <h4 className="text-base font-bold text-white">{examQuestions[examStep].q}</h4>
                <div className="space-y-2.5">
                  {examQuestions[examStep].o.map((opt, oIdx) => (
                    <button
                      key={oIdx}
                      onClick={() => handleExamAnswer(oIdx)}
                      className="w-full text-left p-3.5 bg-black hover:bg-white/5 border border-white/5 hover:border-white/10 rounded-lg text-xs text-neutral-350 transition-all cursor-pointer block"
                    >
                      <span className="font-bold text-red-500 mr-2">{String.fromCharCode(65 + oIdx)})</span>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {examPassed ? (
                <div className="bg-black/60 border-2 border-red-600/30 rounded-2xl p-6 md:p-8 space-y-6 text-center shadow-lg relative overflow-hidden" id="diploma-box">
                  {/* Confetti effect simulation */}
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-650/10 via-transparent to-transparent pointer-events-none" />
                  
                  <div className="w-16 h-16 bg-gradient-to-br from-red-500 via-red-600 to-red-700 rounded-full flex items-center justify-center mx-auto text-3xl shadow-lg shadow-red-600/20">
                    👑
                  </div>

                  <div className="space-y-3 font-sans">
                    <h4 className="text-2xl font-black text-white tracking-tight uppercase">DIPLOMA OFICIAL DE ELITE</h4>
                    <p className="text-xs text-red-500 font-bold uppercase tracking-widest">BARBEIRO VENDEDOR PROFISSIONAL</p>
                    <p className="text-neutral-400 text-xs max-w-md mx-auto font-light leading-relaxed">
                      Certificamos e homologamos que <span className="font-bold text-white uppercase">{profile.name}</span> concluiu com excelência todos os requisitos de visagismo prático e técnicas ativas de vendas.
                    </p>
                  </div>

                  {/* Golden frame simulated certificate */}
                  <div className="max-w-lg mx-auto bg-black border-4 border-double border-red-655/35 p-6 text-left rounded-xl space-y-6 relative mt-4">
                    <div className="flex justify-between items-start border-b border-red-600/20 pb-3">
                      <div>
                        <p className="text-xs text-red-500 font-bold tracking-widest">DIPLOMA N° BV-{Math.floor(Math.random()*90000) + 10000}</p>
                        <p className="text-[9px] text-neutral-500 uppercase tracking-wide">ACADEMIA BARBEIRO DO FUTURO</p>
                      </div>
                      <span className="text-xl">🏆</span>
                    </div>

                    <div className="text-center py-4 space-y-2">
                      <p className="text-[10px] text-neutral-500 uppercase tracking-widest">Outorgado a:</p>
                      <p className="text-xl font-serif font-black text-white tracking-wide uppercase italic">{profile.name}</p>
                      <p className="text-xs text-neutral-400 max-w-sm mx-auto pt-2 font-light leading-relaxed">
                        Pelo cumprimento integral de 30 dias de transformação com nota de proficiência em Vendas de Alto Impacto.
                      </p>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-neutral-500 border-t border-red-600/20 pt-4">
                      <span>Data: {new Date().toLocaleDateString()}</span>
                      <span className="font-bold text-red-500">SELO DE EXCELÊNCIA RED BARBER ●</span>
                    </div>
                  </div>

                  <div className="pt-4 space-x-3">
                    <button
                      onClick={() => window.print()}
                      className="bg-white text-black py-2.5 px-6 rounded-lg text-xs font-black hover:bg-neutral-100 transition-colors shadow-lg shadow-white/10 cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <Printer className="w-4 h-4" />
                      Imprimir Certificado
                    </button>
                    <button
                      onClick={() => {
                        setExamComplete(false);
                        setExamStarted(false);
                      }}
                      className="bg-black border border-white/5 hover:bg-white/5 text-neutral-400 py-2.5 px-5 rounded-lg text-xs transition-colors cursor-pointer"
                    >
                      Concluído
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-black/50 border border-rose-500/20 p-6 rounded-xl text-center space-y-4">
                  <div className="text-3xl">😢</div>
                  <h4 className="text-lg font-bold text-white">Licença Recusada</h4>
                  <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                    Você errou algumas questões importantes do visagismo e precificação. Mas não se desespere, um bom barbeiro se amola na persistência!
                  </p>
                  <button
                    onClick={restartExam}
                    className="bg-rose-600 hover:bg-rose-500 text-white font-bold py-2 px-6 rounded-lg text-xs cursor-pointer transition-colors"
                  >
                    Estudar de Novo e Refazer Prova
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Double-Screen Responsive Catalog Selector (Image 1 / Image 2) */}
      <div className="space-y-6 animate-fade-in" id="course-catalog">
        {selectedModuleId === null ? (
          /* ==================== SCREEN 1: CINEMATIC PORTRAIT FILM CATALOG (Image 1 style) ==================== */
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
              <div>
                <h3 className="text-2xl font-black text-white tracking-widest uppercase font-sans">
                  O segredo das vendas
                </h3>
                <p className="text-[11px] text-neutral-400 font-light mt-0.5">Clique em um módulo para entrar no catálogo de vídeo aulas e assistir</p>
              </div>
              <div className="flex items-center gap-3">
                {/* Search query inside course catalog */}
                <div className="relative">
                  <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-neutral-400" />
                  <input
                    type="text"
                    placeholder="Filtrar catálogo..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-[#0e0e0e] border border-white/5 hover:border-white/10 focus:border-red-650/40 outline-none text-[10px] rounded-lg pl-7 pr-3 py-1.5 w-36 sm:w-44 transition-all text-white placeholder-neutral-500"
                  />
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-neutral-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-650 animate-pulse"></span>
                  <span className="font-sans text-[9px] uppercase tracking-wider text-neutral-300 font-black">10 Módulos de Elite</span>
                </div>
              </div>
            </div>

            {/* Portrait grid shelf matching the ratio in Image 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              {[...COURSES_DATA]
                .sort((a, b) => a.index - b.index)
                .filter(mod => {
                  const query = searchQuery.toLowerCase();
                  return mod.name.toLowerCase().includes(query) || 
                         mod.objective.toLowerCase().includes(query);
                }).map((mod) => {
                  const isUnlocked = true;
                  const moduleLessons = getAllLessonsForModule(mod);
                  const completedInModule = moduleLessons.filter(l => profile.completedLessons.includes(l.id)).length;
                  const isModuleDone = moduleLessons.length > 0 && completedInModule === moduleLessons.length;
                  const poster = getModulePosterDetails(mod.id, mod.index - 1);

                  return (
                    <div
                      key={mod.id}
                      onClick={() => selectModule(mod)}
                      className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border transition-all duration-300 aspect-[9/13] shadow-lg cursor-pointer bg-[#0e0e0e] ${
                        poster.hasYellowBgUrl 
                          ? "border-yellow-500/30 hover:border-yellow-500/80 hover:shadow-[0_15px_40px_rgba(234,179,8,0.15)]"
                          : "border-white/5 hover:border-red-600/65 hover:shadow-[0_15px_40px_rgba(220,38,38,0.15)]"
                      } hover:-translate-y-1`}
                      id={`module-poster-${mod.id}`}
                    >
                      {/* Cover Art Image */}
                      <div className="absolute inset-0 z-0">
                        <img
                          src={poster.bgImage}
                          alt={mod.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        {/* Cinema gradient overlay */}
                        {poster.hasYellowBgUrl ? (
                          <div className="absolute inset-0 bg-gradient-to-t from-yellow-950/90 via-black/30 to-black/10" />
                        ) : (
                          <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-black/40 to-black/10" />
                        )}
                      </div>

                      {/* Styled Floating Index (SÉRIE • EP. XX) */}
                      <div className="absolute top-3 left-3 z-10">
                        <span className="bg-black/85 backdrop-blur-md px-1.5 py-0.5 rounded text-[8px] font-black tracking-widest uppercase border text-red-500 border-red-950/60 leading-none">
                          SÉRIE • EP. {mod.index}
                        </span>
                      </div>

                      {/* Golden Crown badge if requested */}
                      {poster.hasCrown && (
                        <div className="absolute top-3 right-3 z-10 bg-black/80 backdrop-blur-md p-1 rounded-full border border-yellow-500/30 flex items-center justify-center animate-bounce">
                          <span className="text-[11px]">👑</span>
                        </div>
                      )}

                    {/* Módulo 4: WhatsApp orange counts and earnings simulated tags */}
                    {mod.id === "m4" && (
                      <>
                        <div className="absolute top-10 right-3 z-10 bg-emerald-600 border border-white/10 px-1.5 py-0.5 rounded-full text-[7.5px] font-black text-white flex items-center gap-1 shadow-lg leading-none scale-95 origin-right">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                          <span>48 Conversas</span>
                        </div>
                        <div className="absolute top-16 left-3 right-3 z-10 bg-black/95 border border-emerald-500/40 p-1.5 rounded-lg text-[7px] flex items-center gap-1 shadow-xl leading-normal shrink-0 scale-90 origin-top">
                          <span className="text-xs">💬</span>
                          <div>
                            <p className="font-extrabold text-white text-[7px] leading-none flex items-center gap-0.5">Venda Realizada! <span className="bg-orange-600 text-[5px] text-white px-0.5 rounded">X1</span></p>
                            <p className="text-neutral-400 text-[6.5px] scale-95 origin-left mt-0.5">Comissão: US$ 52.20</p>
                          </div>
                        </div>
                      </>
                    )}

                    {/* Bottom Title Cover Branding */}
                    <div className="relative z-10 mt-auto p-4 flex flex-col items-center text-center space-y-1">
                      {mod.id === "m2" && (
                        <div className="flex justify-center mb-0.5">
                          <span className="text-sm text-yellow-500 font-bold drop-shadow">👑</span>
                        </div>
                      )}
                      
                      <h4 className="font-bold text-white tracking-widest text-lg uppercase leading-none font-sans select-none">
                        {poster.title}
                      </h4>

                      <div className="pt-2 border-t border-white/10 mt-1 w-full flex flex-col items-center">
                        <p className="text-[7.5px] font-black tracking-wider text-neutral-400 font-sans leading-none uppercase">
                          {poster.bottomLabel}
                        </p>
                        {isModuleDone ? (
                          <span className="text-[7px] bg-emerald-600 text-white font-extrabold px-1 text-[6.5px] rounded uppercase mt-1.5 tracking-wider font-sans">Concluído</span>
                        ) : completedInModule > 0 ? (
                          <span className="text-[7px] bg-red-600 text-white font-extrabold px-1 text-[6.5px] rounded uppercase mt-1.5 tracking-wider font-sans animate-pulse">Assistindo</span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* ==================== SCREEN 2: HORIZONTAL VIDEO LIST CATALOG (Image 2 style) ==================== */
          (() => {
            const selectedModule = COURSES_DATA.find(c => c.id === selectedModuleId);
            if (!selectedModule) return null;
            const moduleLessons = getAllLessonsForModule(selectedModule);
            
            // Filter lessons with active search
            const filteredLessons = moduleLessons.filter(l => 
              l.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              l.description.toLowerCase().includes(searchQuery.toLowerCase())
            );

            return (
              <div className="space-y-6 pt-4">
                <div className="border-b border-white/5 pb-2">
                  <h3 className="text-lg font-black text-white tracking-widest uppercase flex items-center gap-2">
                    Aulas
                  </h3>
                </div>

                <div className="space-y-4">
                  {filteredLessons.length > 0 ? (
                    filteredLessons.map((les, lesIdx) => {
                      const isLesActive = activeLesson?.id === les.id;
                      const isLesCompleted = profile.completedLessons.includes(les.id);

                      return (
                        <div
                          key={les.id}
                          onClick={() => {
                            setActiveLesson(les);
                            setVideoPlaying(true);
                            // Smooth scroll back up to simulated player
                            document.getElementById("netflix-hero-player")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className={`group flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                            isLesActive 
                              ? "bg-red-950/20 border-red-650/30 shadow-lg" 
                              : "bg-neutral-900/40 border-white/5 hover:border-white/10 hover:bg-neutral-900/80"
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 min-w-0 flex-1">
                            {/* 16:9 Thumbnail preview on the absolute left */}
                            <div className="relative aspect-video w-full sm:w-44 rounded-lg overflow-hidden bg-neutral-950 border border-white/5 shadow-md flex-shrink-0">
                              <img
                                src={les.videoCover}
                                alt={les.title}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-102"
                                referrerPolicy="no-referrer"
                              />
                              {/* Glowing Red Play Indicator overlay */}
                              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity">
                                <div className="w-8 h-8 rounded-full bg-red-600/85 flex items-center justify-center select-none shadow">
                                  <span className="text-[10px] text-white font-sans font-bold select-none">▶</span>
                                </div>
                              </div>
                            </div>

                            {/* Info text */}
                            <div className="space-y-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="bg-black/50 border border-white/10 px-2 py-0.5 rounded text-[8px] font-black uppercase text-red-500 tracking-wider">
                                  Vídeo {lesIdx + 1}
                                </span>
                                <span className="text-[9px] text-neutral-400 font-bold tracking-tight">{les.duration}</span>
                                {isLesCompleted && (
                                  <span className="text-[8px] bg-emerald-900/40 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-black uppercase tracking-widest">
                                    Concluído ✓
                                  </span>
                                )}
                              </div>
                              <h4 className="font-extrabold text-white text-base tracking-tight truncate leading-tight mt-1">
                                {les.title}
                              </h4>
                              <p className="text-xs text-neutral-400 font-light leading-relaxed line-clamp-1">
                                {les.description}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-end md:pl-4">
                            <span className="text-red-500 font-black text-xs uppercase tracking-wider group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                              ASSISTIR <span>→</span>
                            </span>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-10 bg-neutral-900/20 border border-white/5 rounded-xl">
                      <p className="text-neutral-500 text-sm font-light">Nenhum vídeo coincide com sua busca.</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })()
        )}
      </div>
    </div>
  );
}
