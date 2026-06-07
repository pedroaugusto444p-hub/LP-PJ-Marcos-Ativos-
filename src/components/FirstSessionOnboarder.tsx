/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { Scissors, Sparkles, TrendingUp, DollarSign, ArrowRight, Trophy } from "lucide-react";
import { StudentProfile } from "../types";

interface OnboarderProps {
  onComplete: (profileData: {
    name: string;
    selectedGoal: string;
    onboardingQuizAnswers: {
      price: number;
      salesCount: number;
      monthlyLoss: number;
    };
  }) => void;
}

export default function FirstSessionOnboarder({ onComplete }: OnboarderProps) {
  const [step, setStep] = useState<number>(1);
  const [name, setName] = useState<string>("");
  const [cortePrice, setCortePrice] = useState<number>(30);
  const [pomadaCount, setPomadaCount] = useState<number>(2);
  const [goal, setGoal] = useState<string>("double-income");

  // Calculations for leaving money on the table:
  // Assuming average 150 clients per month.
  // Standard barber: 150 * price + (2 pomadas * 50 profit = 100)
  // Elite barber sells pomadas to 30% of clients (45 pomadas * 25 profit = 1125 + higher price per cut (+15))
  // Potential monthly loss = (150 * 15) + (43 * 25) = 2250 + 1075 = R$ 3.325,00
  const monthlyClients = 150;
  const targetCortePrice = cortePrice + 15;
  const targetPomadaCount = Math.round(monthlyClients * 0.30); // 30% conversion
  const pomadaProfit = 25; // average profit per product
  
  const currentRevenue = (monthlyClients * cortePrice) + (pomadaCount * pomadaProfit);
  const targetRevenue = (monthlyClients * targetCortePrice) + (targetPomadaCount * pomadaProfit);
  const monthlyLoss = targetRevenue - currentRevenue;

  const handleNext = () => {
    if (step === 1 && !name.trim()) {
      return; // Name is required
    }
    setStep(step + 1);
  };

  const handleFinalize = () => {
    onComplete({
      name,
      selectedGoal: goal,
      onboardingQuizAnswers: {
        price: cortePrice,
        salesCount: pomadaCount,
        monthlyLoss: Math.round(monthlyLoss)
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] font-sans text-neutral-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decorative Gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-650/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-950/20 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Top Red Accent Border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-700 via-red-600 to-red-800" />

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl bg-black/60 border border-white/5 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden relative z-10 backdrop-blur-sm"
        id="onboarding-card"
      >
        {/* Progress indicator */}
        <div className="flex h-1 bg-white/5">
          <div 
            className="bg-red-600 transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        {/* Step 1: Bem-vindo e Identidade */}
        {step === 1 && (
          <div className="p-8 md:p-10" id="onboarding-step-1">
            <div className="w-16 h-16 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-red-600/20">
              <Scissors className="w-8 h-8 text-white stroke-[2]" />
            </div>
            
            <h1 className="text-3xl font-bold tracking-tight text-white mb-2 uppercase italic font-black">
              B.V <span className="text-red-500 font-light not-italic text-lg tracking-widest block mt-1">Transformação de Cadeiras</span>
            </h1>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              Você está prestes a entrar na <span className="text-red-500 font-bold uppercase tracking-widest">Netflix do Barbeiro</span>. Em 30 dias, você vai dominar cortes do básico ao intermediário e aprender a vender como os profissionais mais bem pagos do país.
            </p>

            <div className="space-y-4 mb-8">
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400">
                Qual o seu nome profissional?
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex: Barbeiro Lucas, Mestre Roberto..."
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-neutral-600 focus:outline-none focus:border-red-600 transition-colors text-base"
                maxLength={40}
                required
              />
            </div>

            <button
              onClick={handleNext}
              disabled={!name.trim()}
              className="w-full bg-gradient-to-r from-red-650 to-red-600 hover:from-red-600 hover:to-red-500 disabled:from-neutral-800 disabled:to-neutral-800 disabled:text-neutral-500 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-red-600/10 flex items-center justify-center gap-2 cursor-pointer uppercase"
            >
              Iniciar Diagnóstico Financeiro
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
          </div>
        )}

        {/* Step 2: Diagnóstico financeiro interativo */}
        {step === 2 && (
          <div className="p-8 md:p-10" id="onboarding-step-2">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-5 border border-white/10">
              <DollarSign className="w-6 h-6 text-red-500" />
            </div>

            <h2 className="text-2xl font-bold text-white mb-2 leading-tight uppercase font-black">
              Olá, <span className="text-red-500">{name}</span>! Onde está seu ganho real?
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              Vamos calcular quanto de dinheiro você deixa escapar da sua cadeira todos os meses por não aplicar estratégias de vendas ativas.
            </p>

            <div className="space-y-6 mb-8">
              {/* Slider Valor do Corte */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold tracking-wider uppercase text-neutral-400">
                    Preço atual do seu Corte:
                  </span>
                  <span className="text-lg font-bold text-white bg-black px-3 py-1 rounded-md border border-white/5">
                    R$ {cortePrice}
                  </span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="120"
                  step="5"
                  value={cortePrice}
                  onChange={(e) => setCortePrice(Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-neutral-500 mt-1">
                  <span>R$ 15 (Iniciante)</span>
                  <span>R$ 120+ (Premium)</span>
                </div>
              </div>

              {/* Slider Quantidade de Pomadas vendidas */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold tracking-wider uppercase text-neutral-400">
                    Quantas pomadas vende por mês hoje?
                  </span>
                  <span className="text-lg font-bold text-white bg-black px-3 py-1 rounded-md border border-white/5">
                    {pomadaCount} unidades
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  step="1"
                  value={pomadaCount}
                  onChange={(e) => setPomadaCount(Number(e.target.value))}
                  className="w-full accent-red-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-neutral-500 mt-1">
                  <span>Infelizmente zero</span>
                  <span>30 unidades</span>
                </div>
              </div>
            </div>

            {/* Money Left on Table Gauge banner */}
            <div className="bg-red-955/20 border border-red-500/10 rounded-xl p-4 mb-6 flex items-start gap-3">
              <div className="text-2xl mt-0.5">💰</div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-red-500">
                  Vazamento de Caixa Calculado
                </p>
                <p className="text-xl font-black text-white mt-0.5">
                  R$ {Math.round(monthlyLoss).toLocaleString("pt-BR")},00 <span className="text-xs text-neutral-400 font-normal">/ mês</span>
                </p>
                <p className="text-[11px] text-neutral-400 mt-1">
                  Com técnicas de Visagismo Médico e Venda Sensorial, você cobrará R$ {cortePrice + 15} pelo corte e venderá cerca de {targetPomadaCount} produtos de cabelo mensais passivamente.
                </p>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-gradient-to-r from-red-650 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-red-600/10 flex items-center justify-center gap-2 cursor-pointer uppercase"
            >
              Definir Objetivo do Curso
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
          </div>
        )}

        {/* Step 3: Objetivo do curso e Patente */}
        {step === 3 && (
          <div className="p-8 md:p-10" id="onboarding-step-3">
            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-5 border border-white/10">
              <Trophy className="w-6 h-6 text-red-500" />
            </div>

            <h2 className="text-2xl font-bold text-white mb-2 uppercase font-black">
              Escolha seu foco principal em 30 dias
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed mb-6">
              Ajustaremos o algoritmo da sua trilha para privilegiar a entrega do que você mais necessita agora.
            </p>

            <div className="space-y-3 mb-8">
              <div 
                onClick={() => setGoal("double-income")}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${goal === "double-income" ? 'bg-red-950/20 border-red-500/60' : 'bg-black/40 border-white/5 hover:border-white/15'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-base text-red-500">📈</div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-white">Dobrar Faturamento Geral</p>
                    <p className="text-xs text-neutral-400 mt-0.5 font-light">Foco em elevar o preço do corte com visagismo e empilhar vendas secundárias.</p>
                  </div>
                </div>
              </div>

              <div 
                onClick={() => setGoal("technical-mastery")}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${goal === "technical-mastery" ? 'bg-red-950/20 border-red-500/60' : 'bg-black/40 border-white/5 hover:border-white/15'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-base text-red-500">✂️</div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-white">Segurança de Corte (Fim do Medo)</p>
                    <p className="text-xs text-neutral-400 mt-0.5 font-light">Focar nos fundamentos cirúrgicos da tesoura, navalhete e degradê limpo.</p>
                  </div>
                </div>
              </div>

              <div 
                onClick={() => setGoal("client-retention")}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${goal === "client-retention" ? 'bg-red-950/20 border-red-500/60' : 'bg-black/40 border-white/5 hover:border-white/15'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-base text-red-500">📅</div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-white">Fidelizar & Encher a Agenda</p>
                    <p className="text-xs text-neutral-400 mt-0.5 font-light">Aprender os scripts de fechamento passivo para travar clientes de 15 em 15 dias.</p>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={handleNext}
              className="w-full bg-gradient-to-r from-red-650 to-red-600 hover:from-red-600 hover:to-red-500 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-red-600/10 flex items-center justify-center gap-2 cursor-pointer uppercase"
            >
              Ir para Primeira Vitória Instantânea
              <ArrowRight className="w-5 h-5 text-white" />
            </button>
          </div>
        )}

        {/* Step 4: Primeira Vitória Instantânea (A pegada da tesoura) */}
        {step === 4 && (
          <div className="p-8 md:p-10 text-center" id="onboarding-step-4">
            <motion.div 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="w-20 h-20 bg-gradient-to-br from-red-500 via-red-600 to-red-700 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-red-650/30"
            >
              <Sparkles className="w-10 h-10 text-white animate-pulse fill-white" />
            </motion.div>

            <h2 className="text-3xl font-extrabold text-white mb-2 tracking-tight uppercase font-black">
              Sua Primeira Vitória!
            </h2>
            <p className="text-red-500 font-bold uppercase tracking-widest text-xs mb-4">
              A pegada anatômica ativada
            </p>
            
            <div className="bg-black/40 border border-white/10 rounded-xl p-5 mb-6 text-left space-y-4">
              <p className="text-xs font-bold text-red-500 uppercase tracking-widest">
                🥊 MINI DESAFIO EXECUTADO
              </p>
              
              <div className="flex gap-4 items-start">
                <span className="text-2xl mt-0.5 text-red-500">✂️</span>
                <p className="text-sm text-neutral-300 leading-relaxed font-light">
                  Para começar seu curso sem medo, você executou o alinhamento corporal agora. Você encaixou o anelar, estabilizou com o dedinho e moveu somente o polegar. Sua tesoura mental agora está amolada!
                </p>
              </div>

              <div className="border-t border-white/5 pt-3 flex justify-between items-center bg-red-600/5 -mx-5 -mb-5 px-5 py-3 rounded-b-xl">
                <span className="text-xs font-bold text-red-500 uppercase tracking-wider">Recompensa Inicial</span>
                <div className="flex items-center gap-1.5 bg-red-600 text-white font-black px-3 py-1 rounded-full text-xs shadow-md">
                  ⭐ +100 EXP
                </div>
              </div>
            </div>

            <p className="text-[11px] text-neutral-500 max-w-sm mx-auto mb-6">
              Ao liberar sua jornada, você ganha a patente de <strong className="text-neutral-450">Novato Prateado</strong> e o Módulo 1 será automaticamente desbloqueado no catálogo do app.
            </p>

            <button
              onClick={handleFinalize}
              className="w-full bg-gradient-to-r from-red-650 via-red-600 to-red-800 hover:from-red-600 hover:to-red-700 text-white font-extrabold py-4.5 px-6 rounded-xl transition-all shadow-xl shadow-red-600/20 text-lg uppercase tracking-widest cursor-pointer transform hover:scale-[1.01]"
            >
              Liberar Meu Acesso Netflix 🍿
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
