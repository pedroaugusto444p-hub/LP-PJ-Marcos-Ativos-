/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Compass, ListOrdered, Lock, Key, Compass as Orientation, 
  BarChart4, ArrowRight, Play, Award, Scissors, Target, Clock, Zap
} from "lucide-react";
import { PRODUCT_ARCHITECTURE, COURSES_DATA } from "../data";

export default function ArchitectureView() {
  const [activeTab, setActiveTab] = useState<string>("jornada");

  return (
    <div className="space-y-8" id="architecture-view">
      {/* Blueprint Header */}
      <div className="bg-black/40 border border-white/5 rounded-2xl p-6 relative overflow-hidden backdrop-blur-sm">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-[80px]" />
        
        {/* Tech Decorator Lines */}
        <div className="absolute top-4 right-4 flex gap-1 font-sans font-bold text-[9px] tracking-wider text-red-500/60">
          <span>REV: 3.5</span>
          <span>●</span>
          <span>ARQ: GAMIFIED_30D</span>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-sans font-bold tracking-wider text-red-500 uppercase">
            Especificações de Produto Digital
          </span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight leading-none uppercase font-black">
            Arquitetura <span className="text-red-600">B.V</span>
          </h2>
          <p className="text-sm text-neutral-400 max-w-2xl leading-relaxed font-light">
            Plano estrutural e psicológico gamificado desenhado para entregar a transformação do amador hesitante ao barbeiro de alta performance em exatamente 30 dias.
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5 mt-6 md:gap-4">
          <button
            onClick={() => setActiveTab("jornada")}
            className={`flex items-center gap-2 py-2 px-4 rounded-lg font-bold text-xs tracking-wide transition-all uppercase cursor-pointer ${activeTab === "jornada" ? 'bg-red-600 text-white shadow-lg shadow-red-600/10' : 'bg-black/40 text-gray-400 border border-white/5 hover:text-white'}`}
          >
            <Compass className="w-4 h-4" />
            1. Jornada do Usuário
          </button>

          <button
            onClick={() => setActiveTab("modulos")}
            className={`flex items-center gap-2 py-2 px-4 rounded-lg font-bold text-xs tracking-wide transition-all uppercase cursor-pointer ${activeTab === "modulos" ? 'bg-red-600 text-white shadow-lg shadow-red-600/10' : 'bg-black/40 text-gray-400 border border-white/5 hover:text-white'}`}
          >
            <ListOrdered className="w-4 h-4" />
            2. Trilha de Módulos (10)
          </button>

          <button
            onClick={() => setActiveTab("desbloqueio")}
            className={`flex items-center gap-2 py-2 px-4 rounded-lg font-bold text-xs tracking-wide transition-all uppercase cursor-pointer ${activeTab === "desbloqueio" ? 'bg-red-600 text-white shadow-lg shadow-red-600/10' : 'bg-black/40 text-gray-400 border border-white/5 hover:text-white'}`}
          >
            <Key className="w-4 h-4" />
            3. Motor de Desbloqueio
          </button>

          <button
            onClick={() => setActiveTab("primeira-sessao")}
            className={`flex items-center gap-2 py-2 px-4 rounded-lg font-bold text-xs tracking-wide transition-all uppercase cursor-pointer ${activeTab === "primeira-sessao" ? 'bg-red-600 text-white shadow-lg shadow-red-600/10' : 'bg-black/40 text-gray-400 border border-white/5 hover:text-white'}`}
          >
            <Orientation className="w-4 h-4" />
            4. Primeira Sessão & Hook
          </button>

          <button
            onClick={() => setActiveTab("metricas")}
            className={`flex items-center gap-2 py-2 px-4 rounded-lg font-bold text-xs tracking-wide transition-all uppercase cursor-pointer ${activeTab === "metricas" ? 'bg-red-600 text-white shadow-lg shadow-red-600/10' : 'bg-black/40 text-gray-400 border border-white/5 hover:text-white'}`}
          >
            <BarChart4 className="w-4 h-4" />
            5. Métricas de Sucesso
          </button>

        </div>
      </div>

      {/* Dynamic Content Views */}
      <div className="bg-black/20 border border-white/5 rounded-2xl p-6 md:p-8" id="architecture-content">
        
        {/* TAB 1: USER JOURNEY */}
        {activeTab === "jornada" && (
          <div className="space-y-8" id="arq-jornada">
            {/* Start & End Profiles */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl border border-red-950/20 bg-red-955/5 space-y-3">
                <div className="flex items-center gap-2 text-red-500">
                  <span className="text-2xl">⚠️</span>
                  <h4 className="font-bold text-base tracking-tight">{PRODUCT_ARCHITECTURE.jornada.nivelInicial.titulo}</h4>
                </div>
                <p className="text-neutral-400 text-xs leading-relaxed font-light">
                  {PRODUCT_ARCHITECTURE.jornada.nivelInicial.descricao}
                </p>
              </div>

              <div className="p-6 rounded-xl border border-emerald-950/25 bg-emerald-950/5 space-y-3">
                <div className="flex items-center gap-2 text-emerald-400">
                  <span className="text-2xl">🔥</span>
                  <h4 className="font-bold text-base tracking-tight">{PRODUCT_ARCHITECTURE.jornada.nivelFinal.titulo}</h4>
                </div>
                <p className="text-neutral-400 text-xs leading-relaxed font-light">
                  {PRODUCT_ARCHITECTURE.jornada.nivelFinal.descricao}
                </p>
              </div>
            </div>

            {/* Progression Milestones */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase text-neutral-400 tracking-wider flex items-center gap-2">
                <Target className="w-4.5 h-4.5 text-red-600" />
                Marcos de Progressão da Transformação (Checkpoints Emocionais)
              </h4>
              
              <div className="relative border-l border-white/5 pl-6 ml-3 space-y-8 py-2">
                {PRODUCT_ARCHITECTURE.jornada.marcosProgressao.map((mc, idx) => (
                  <div key={idx} className="relative">
                    {/* Circle Node indicator */}
                    <span className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 bg-black border-2 border-red-600 rounded-full flex items-center justify-center text-[9px] font-bold text-red-500">
                      {idx + 1}
                    </span>
                    <div className="space-y-1">
                      <h5 className="text-sm font-bold text-white">{mc.titulo}</h5>
                      <p className="text-xs text-neutral-400 leading-relaxed font-light">{mc.descricao}</p>
                      <p className="text-[11px] text-red-400 font-medium leading-relaxed italic bg-red-600/5 p-2 rounded-lg border border-red-600/10 mt-1 max-w-xl">
                        💡 Gatilho Emocional: {mc.gatilhoEmocional}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Aha Moments */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold uppercase text-neutral-400 tracking-wider flex items-center gap-2">
                <Zap className="w-4.5 h-4.5 text-red-600" />
                Momentos "Aha!" Planejados (Quebras de Paradigmas Práticos)
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {PRODUCT_ARCHITECTURE.jornada.momentosAha.map((aha, idx) => (
                  <div key={idx} className="bg-black/40 border border-white/5 p-5 rounded-xl space-y-2">
                    <span className="text-2xl p-2 bg-black rounded-lg inline-block border border-white/5">💡</span>
                    <h5 className="font-bold text-white text-xs leading-snug">{aha.titulo}</h5>
                    <p className="text-[11px] text-neutral-400 leading-relaxed font-light">{aha.descricao}</p>
                    <p className="text-[10px] text-red-500 font-semibold pt-1">
                      Efeito Prático: {aha.efeito}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MODULE STRUCTURE */}
        {activeTab === "modulos" && (
          <div className="space-y-6" id="arq-modulos">
            <h4 className="text-sm font-bold uppercase text-neutral-400 tracking-wider flex items-center gap-2">
              <ListOrdered className="w-4.5 h-4.5 text-red-500" />
              Mapeamento de 10 Módulos de Entrega (100% Linguagem do Usuário)
            </h4>

            <div className="space-y-3">
              {COURSES_DATA.map((mod, idx) => (
                <div 
                  key={mod.id}
                  className="bg-black/40 border border-white/5 rounded-xl p-5 flex flex-col md:flex-row justify-between gap-4 md:items-center relative overflow-hidden"
                >
                  <div className="space-y-2 max-w-xl">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 bg-red-600/10 text-red-500 border border-red-600/15 rounded flex items-center justify-center text-xs font-black font-sans">
                        {idx + 1}
                      </span>
                      <h5 className="font-extrabold text-white text-sm">{mod.name}</h5>
                    </div>
                    
                    <p className="text-xs text-neutral-400 font-light">
                      <strong className="text-neutral-300 font-semibold">Conquista Prática:</strong> {mod.objective}
                    </p>

                    <div className="flex flex-wrap gap-2 text-[10px] text-neutral-400 pt-1 font-sans font-semibold">
                      <span>Categoria: {mod.category}</span>
                      <span>•</span>
                      <span>Total: {mod.lessons.length > 0 ? `${mod.lessons.length} aulas gravadas` : "Atividade Especial"}</span>
                    </div>
                  </div>

                  <div className="text-xs space-y-1 md:text-right border-t border-white/5 md:border-t-0 pt-3 md:pt-0 max-w-xs w-full md:w-auto">
                    <p className="text-[10px] uppercase font-bold text-red-500">Recompensa Conclusão:</p>
                    <p className="text-neutral-300 font-medium text-xs truncate max-w-[240px]">{mod.reward}</p>
                    <p className="text-[10px] text-neutral-500 font-light">Lógica de Bloqueio: <strong className="text-neutral-400 font-semibold">{mod.unlockCondition}</strong></p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: LOCKING SYSTEM */}
        {activeTab === "desbloqueio" && (
          <div className="space-y-8" id="arq-desbloqueio">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase text-neutral-400 tracking-wider flex items-center gap-2">
                  <Lock className="w-4.5 h-4.5 text-red-600" />
                  Mecanismos Contra Overwhelm
                </h4>
                
                <div className="bg-black/40 border border-white/5 rounded-xl p-5 space-y-4 text-xs leading-relaxed font-light">
                  <p>
                    Para evitar que o barbeiro desista por enxurrada de vídeos, o app aplica a <span className="text-red-500 font-bold">Barreira Progressiva Linear</span>. No início, apenas o primeiro módulo de ambientação e postura está liberado.
                  </p>
                  
                  <div className="border-t border-white/5 pt-4 space-y-3">
                    <div className="flex gap-3">
                      <span className="text-sm">🔑</span>
                      <p className="text-neutral-400"><strong>Condição de Liberação:</strong> Assistir a aula do módulo vigente e vencer o desafio de ativação do seu Quiz correspondente (Nota mínima de 100% de proficiência técnica).</p>
                    </div>
                    <div className="flex gap-3">
                      <span className="text-sm">🎮</span>
                      <p className="text-neutral-400"><strong>Ações Concretas Obrigatórias:</strong> O aluno é instigado a praticar o encaixe do polegar com tesoura na sua própria bancada antes de correr para as partes avançadas de contorno.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rewards blueprint */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase text-neutral-400 tracking-wider flex items-center gap-2">
                  <Award className="w-4.5 h-4.5 text-red-500" />
                  Plano Geral de Premiação
                </h4>

                <div className="bg-black/40 border border-white/5 rounded-xl p-5 space-y-4 text-xs leading-relaxed font-light">
                  <div className="space-y-3">
                    <div>
                      <h5 className="font-bold text-white text-xs">Pela conclusão de cada Módulo:</h5>
                      <p className="text-neutral-400 text-[11px] mt-0.5">Selo temático de competência (Emblemas digitais como 'Dedos de Aço' e 'Mestre Consultor') decorando a assinatura do aluno.</p>
                    </div>

                    <div className="border-t border-white/5 pt-3">
                      <h5 className="font-bold text-white text-xs">Certificação Integrada de Elite:</h5>
                      <p className="text-neutral-400 text-[11px] mt-0.5">O Diploma de Conclusão no final do Módulo 10 não é falso. Ele exige aprovação sequencial no Exame e ativação militar de bônus, agindo como gerador de autoridade para o barbeiro pendurar na parede do salão.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Linear flowchart visual representation using clean text block */}
            <div className="bg-black/40 p-5 rounded-xl border border-white/5 space-y-4">
              <h5 className="text-xs font-bold text-neutral-300 uppercase tracking-widest">Fluxograma Visual da Trilha</h5>
              
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 py-2 text-xs">
                <div className="bg-black/50 p-3 rounded border border-white/5 w-full md:w-auto text-center font-bold">
                  🚪 Módulo 1 (Livre) <span className="block text-[10px] font-normal text-red-500 mt-0.5">Ganhe +100 XP</span>
                </div>
                <div className="hidden md:block text-neutral-600">→</div>
                <div className="bg-black/50 p-3 rounded border border-white/5 w-full md:w-auto text-center text-neutral-500">
                  🔒 Módulos 2-8 <span className="block text-[10px] font-normal text-neutral-600 mt-0.5">Aulas Técnicas</span>
                </div>
                <div className="hidden md:block text-neutral-600">→</div>
                <div className="bg-black/50 p-3 rounded border border-white/5 w-full md:w-auto text-center text-neutral-500">
                  🔒 Módulo 9 <span className="block text-[10px] font-normal text-neutral-600 mt-0.5">Simulador Cadeira</span>
                </div>
                <div className="hidden md:block text-neutral-600">→</div>
                <div className="bg-black/50 p-3 rounded border border-red-500/20 w-full md:w-auto text-center text-neutral-500">
                  🔒 Módulo 10 <span className="block text-[10px] font-normal text-red-500 mt-0.5">Exame & Diploma</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: FIRST SESSION FLOW */}
        {activeTab === "primeira-sessao" && (
          <div className="space-y-6" id="arq-primeiravitoria">
            <h4 className="text-sm font-bold uppercase text-neutral-400 tracking-wider">
              Fluxo Estratégico do Dia 1 (Primeiros 3 Minutos)
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-black/40 border border-white/5 p-5 rounded-xl space-y-2">
                <span className="text-sm text-red-500 font-sans font-black">⏱️ 0-1 min</span>
                <h5 className="font-extrabold text-white text-xs leading-tight">O Faturamento Ocultado</h5>
                <p className="text-[11px] text-neutral-400 leading-relaxed font-light">
                  Onboarding dinâmico foca em quanto dinheiro ele deixa na mesa mensalmente no balcão de pomadas.
                </p>
              </div>

              <div className="bg-black/40 border border-white/5 p-5 rounded-xl space-y-2">
                <span className="text-sm text-red-500 font-sans font-black">⚡ 1-2 min</span>
                <h5 className="font-extrabold text-white text-xs leading-tight">Primeira pílula</h5>
                <p className="text-[11px] text-neutral-400 leading-relaxed font-light">
                  Vídeo de 90s do tutor mostrando que a pegada de tesoura anatômica é mais simples do que parece.
                </p>
              </div>

              <div className="bg-black/40 border border-white/5 p-5 rounded-xl space-y-2">
                <span className="text-sm text-red-500 font-sans font-black">🏆 2-3 min</span>
                <h5 className="font-extrabold text-white text-xs leading-tight">Mini Vitória Instantânea</h5>
                <p className="text-[11px] text-neutral-400 leading-relaxed font-light">
                  O aluno testa a pegada correta na caneta ou tesoura em mãos e ativa o botão de feito.
                </p>
              </div>

              <div className="bg-black/40 border border-red-650/25 p-5 rounded-xl space-y-2">
                <span className="text-sm text-red-500 font-sans font-black">⭐ O Hook diário</span>
                <h5 className="font-extrabold text-white text-xs leading-tight">Dia Seguinte engajado</h5>
                <p className="text-[11px] text-neutral-450 leading-relaxed font-light">
                  Aviso de que no dia seguinte ele aprenderá o degradê rápido que economiza 15 minutos por cliente.
                </p>
              </div>
            </div>

            <div className="p-5 bg-red-600/5 rounded-xl border border-red-600/10 text-xs text-neutral-300 leading-relaxed space-y-2 font-light">
              <p className="font-bold uppercase tracking-wider text-[10px] text-red-500">Mecânica Psicológica do Alvo</p>
              <p>
                Diferente de cursos tradicionais que começam com introduções chatas e históricas de 20 minutos, aqui o aluno realiza uma ação muscular em menos de 180 segundos. Isso ativa a dopamina no cérebro do profissional, gerando um senso de competência e retenção imediata na ferramenta.
              </p>
            </div>
          </div>
        )}

        {/* TAB 5: SUCCESS METRICS */}
        {activeTab === "metricas" && (
          <div className="space-y-8" id="arq-metricas">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase text-neutral-400 tracking-wider flex items-center gap-2">
                  <BarChart4 className="w-4.5 h-4.5 text-red-500" />
                  Métricas de Conclusão e Uso
                </h4>

                <div className="bg-black/40 border border-white/5 rounded-xl p-5 space-y-4 text-xs font-light">
                  <div className="space-y-1">
                    <div className="flex justify-between font-bold text-white">
                      <span>Taxa de Conclusão Geral do Aluno:</span>
                      <span className="text-emerald-400">Alvo 85%</span>
                    </div>
                    <div className="h-2 bg-neutral-950 rounded-full overflow-hidden border border-white/5">
                      <div className="h-full bg-emerald-500 w-[85%]" />
                    </div>
                  </div>

                  <div className="space-y-1 border-t border-white/5 pt-3">
                    <div className="flex justify-between font-bold text-white">
                      <span>Módulos de Negociação e Vendas:</span>
                      <span className="text-red-500 font-semibold">Alvo 70%</span>
                    </div>
                    <div className="h-2 bg-neutral-950 rounded-full overflow-hidden border border-white/5">
                      <div className="h-full bg-red-600 w-[70%]" />
                    </div>
                  </div>

                  <p className="text-[11px] text-neutral-500 mt-2 font-light">
                    Acompanhamento granular através de analíticos de conclusão de Quiz e execução do módulo de simuladores.
                  </p>
                </div>
              </div>

              {/* Enagement indexes */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase text-neutral-400 tracking-wider flex items-center gap-2">
                  <Clock className="w-4.5 h-4.5 text-red-500" />
                  Frequência & Tempo Ótimo
                </h4>

                <div className="bg-black/40 border border-white/5 rounded-xl p-5 space-y-4 text-xs font-light">
                  <div className="flex items-start gap-3">
                    <span className="text-lg">⏰</span>
                    <div>
                      <h5 className="font-bold text-white">Consumo Microlearning Rápido:</h5>
                      <p className="text-neutral-400 text-xs mt-0.5 leading-relaxed font-light">Vídeos curtos de 5 a 8 minutos, perfeitos para serem consumidos nas lacunas entre um cliente e outro no salão.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 border-t border-white/5 pt-3">
                    <span className="text-lg text-red-500">🔥</span>
                    <div>
                      <h5 className="font-bold text-white">Streak de Utilização Recomendada:</h5>
                      <p className="text-neutral-400 text-xs mt-0.5 leading-relaxed font-light">Ideal de 15 minutos diários de login durante 30 dias na cadeira de treinamento.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-5 bg-black/40 rounded-xl border border-white/5">
              <h5 className="text-xs font-bold text-neutral-300 uppercase tracking-widest mb-3">Principais Indicadores Chave de Desempenho (KPIs)</h5>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-center font-light">
                <div className="bg-black/50 p-4 rounded border border-white/5">
                  <p className="text-neutral-500 font-bold uppercase text-[9px]">Aderência</p>
                  <p className="text-base font-bold text-white mt-1">Conclusão de Quizzes</p>
                  <span className="text-[10px] text-red-500 font-semibold">Min. 80% de acerto</span>
                </div>
                <div className="bg-black/50 p-4 rounded border border-white/5">
                  <p className="text-neutral-500 font-bold uppercase text-[9px]">Retenção</p>
                  <p className="text-base font-bold text-white mt-1">Streaks Ativos</p>
                  <span className="text-[10px] text-red-400 font-semibold">Retorno de 24h</span>
                </div>
                <div className="bg-black/50 p-4 rounded border border-white/5">
                  <p className="text-neutral-500 font-bold uppercase text-[9px]">Interação</p>
                  <p className="text-base font-bold text-white mt-1">Cliques no Simulator</p>
                  <span className="text-[10px] text-emerald-400 font-semibold">Min. 2 rodadas/cenário</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
