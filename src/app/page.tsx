"use client";

import { useState } from 'react';
import { Flame, Target, TrendingUp, Award, Zap, Trophy } from 'lucide-react';
import { mockUser, mockBadges, mockWeeklyProgress, getTodayStats } from '@/lib/data';

export default function Dashboard() {
  const [stats] = useState(getTodayStats());
  const caloriesRemaining = stats.calorieGoal - stats.totalCalories;
  const progressPercentage = Math.min((stats.totalCalories / stats.calorieGoal) * 100, 100);

  return (
    <div className="min-h-screen bg-[#0D0D0D] px-4 py-8 md:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-white font-inter">
            Olá, <span className="text-[#00FF00]">{mockUser.name}</span>
          </h1>
          <p className="text-white/60 text-sm md:text-base">
            Acompanhe seu progresso diário
          </p>
        </div>

        {/* Main Stats Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#1A1A1A] to-[#0D0D0D] border border-[#00FF00]/30 rounded-2xl p-6 md:p-8 shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00FF00]/5 rounded-full blur-3xl"></div>
          
          <div className="relative space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/60 text-sm mb-1">Calorias Hoje</p>
                <h2 className="text-4xl md:text-5xl font-bold text-white">
                  {stats.totalCalories}
                  <span className="text-xl text-white/40 ml-2">/ {stats.calorieGoal}</span>
                </h2>
              </div>
              <div className="bg-[#00FF00]/10 p-4 rounded-xl">
                <Flame className="w-8 h-8 text-[#00FF00]" />
              </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-white/60">Progresso</span>
                <span className="text-[#00FF00] font-semibold">{progressPercentage.toFixed(0)}%</span>
              </div>
              <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-[#00FF00] to-[#00FF00]/60 rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div>
                <p className="text-white/60 text-sm">Restante</p>
                <p className={`text-2xl font-bold ${caloriesRemaining >= 0 ? 'text-[#00FF00]' : 'text-red-500'}`}>
                  {Math.abs(caloriesRemaining)} kcal
                </p>
              </div>
              <div className="text-right">
                <p className="text-white/60 text-sm">Status</p>
                <p className="text-lg font-semibold text-white">
                  {caloriesRemaining >= 0 ? '✓ No Alvo' : '⚠ Acima'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Macros Grid */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-4 hover:border-[#00FF00]/30 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-[#00FF00]" />
              <p className="text-white/60 text-xs">Proteína</p>
            </div>
            <p className="text-2xl font-bold text-white">{stats.totalProtein}g</p>
          </div>
          
          <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-4 hover:border-[#00FF00]/30 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-[#00FF00]" />
              <p className="text-white/60 text-xs">Carbos</p>
            </div>
            <p className="text-2xl font-bold text-white">{stats.totalCarbs}g</p>
          </div>
          
          <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-4 hover:border-[#00FF00]/30 transition-all duration-300">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-[#00FF00]" />
              <p className="text-white/60 text-xs">Gordura</p>
            </div>
            <p className="text-2xl font-bold text-white">{stats.totalFat}g</p>
          </div>
        </div>

        {/* Weekly Progress Chart */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6">Progresso Semanal</h3>
          <div className="flex items-end justify-between gap-2 h-48">
            {mockWeeklyProgress.days.map((day, index) => {
              const percentage = (day.calories / day.goal) * 100;
              const isToday = index === mockWeeklyProgress.days.length - 1;
              
              return (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-white/5 rounded-t-lg overflow-hidden relative h-full">
                    <div 
                      className={`absolute bottom-0 w-full rounded-t-lg transition-all duration-500 ${
                        percentage >= 100 ? 'bg-[#00FF00]' : 'bg-[#00FF00]/60'
                      } ${isToday ? 'animate-pulse' : ''}`}
                      style={{ height: `${Math.min(percentage, 100)}%` }}
                    ></div>
                  </div>
                  <p className={`text-xs ${isToday ? 'text-[#00FF00] font-bold' : 'text-white/60'}`}>
                    {day.day}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Badges Section */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Conquistas</h3>
            <div className="flex items-center gap-2 bg-[#00FF00]/10 px-3 py-1 rounded-full">
              <Award className="w-4 h-4 text-[#00FF00]" />
              <span className="text-sm font-semibold text-[#00FF00]">Level {mockUser.level}</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mockBadges.map((badge) => (
              <div 
                key={badge.id}
                className={`relative p-4 rounded-xl border transition-all duration-300 ${
                  badge.isUnlocked
                    ? 'bg-gradient-to-br from-[#00FF00]/20 to-[#00FF00]/5 border-[#00FF00]/50 hover:scale-105'
                    : 'bg-white/5 border-white/10 opacity-50'
                }`}
              >
                {badge.isUnlocked && (
                  <div className="absolute top-2 right-2">
                    <Trophy className="w-4 h-4 text-[#00FF00]" />
                  </div>
                )}
                <div className="text-center space-y-2">
                  <div className="text-3xl">{badge.isUnlocked ? '🏆' : '🔒'}</div>
                  <p className="text-sm font-semibold text-white">{badge.name}</p>
                  <p className="text-xs text-white/60">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* XP Progress */}
        <div className="bg-gradient-to-r from-[#00FF00]/10 to-transparent border border-[#00FF00]/30 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-white/60">XP até próximo nível</p>
            <p className="text-sm font-semibold text-[#00FF00]">{mockUser.xp} / 3000 XP</p>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#00FF00] rounded-full transition-all duration-500"
              style={{ width: `${(mockUser.xp / 3000) * 100}%` }}
            ></div>
          </div>
        </div>

      </div>
    </div>
  );
}
