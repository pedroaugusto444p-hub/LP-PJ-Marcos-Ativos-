/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  description: string;
  objective: string;
  duration: string;
  action: string; // Action the student must take at the end of the lesson
  videoCover: string; // URL mock image
  quiz: QuizQuestion;
}

export interface Module {
  id: string;
  index: number;
  name: string;
  objective: string;
  category: "Fundamentos Técnicos" | "Cortes na Prática" | "A Arte de Vender" | "Atendimento Premium";
  lessons: Lesson[];
  reward: string;
  unlockCondition: string;
  badge: {
    name: string;
    icon: string;
    color: string;
  };
}

export interface StudentProfile {
  name: string;
  xp: number;
  level: number;
  rank: string;
  currentStreak: number;
  unlockedModules: string[]; // List of module IDs
  completedLessons: string[]; // List of lesson IDs
  onboarded: boolean;
  selectedGoal: string;
  xpLogs: Array<{ id: string; amount: number; reason: string; date: string }>;
}

export interface RoleplayScenario {
  id: string;
  customerName: string;
  customerAvatar: string;
  customerProfile: string;
  initialMessage: string;
  steps: Array<{
    id: number;
    prompt: string;
    options: Array<{
      text: string;
      xpEffect: number;
      feedback: string;
      isCorrect: boolean;
      nextStepId: number | null; // null ends the scenario
    }>;
  }>;
}
