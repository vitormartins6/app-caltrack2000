"use client";

import { useState } from 'react';
import { Calendar, TrendingUp, TrendingDown, Minus, ChevronRight } from 'lucide-react';
import { mockEntries } from '@/lib/data';

const mealTypeLabels = {
  breakfast: 'Café da Manhã',
  lunch: 'Almoço',
  dinner: 'Jantar',
  snack: 'Lanche'
};

const mealTypeColors = {
  breakfast: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/30',
  lunch: 'bg-orange-500/20 text-orange-500 border-orange-500/30',
  dinner: 'bg-purple-500/20 text-purple-500 border-purple-500/30',
  snack: 'bg-blue-500/20 text-blue-500 border-blue-500/30'
};

export default function HistoryPage() {
  const [selectedDate, setSelectedDate] = useState('2024-01-25');
  
  const totalCalories = mockEntries.reduce((sum, entry) => sum + entry.calories, 0);
  const totalProtein = mockEntries.reduce((sum, entry) => sum + entry.protein, 0);
  const totalCarbs = mockEntries.reduce((sum, entry) => sum + entry.carbs, 0);
  const totalFat = mockEntries.reduce((sum, entry) => sum + entry.fat, 0);

  const weekDays = [
    { date: '2024-01-22', day: 'Seg', calories: 1950 },
    { date: '2024-01-23', day: 'Ter', calories: 2100 },
    { date: '2024-01-24', day: 'Qua', calories: 1880 },
    { date: '2024-01-25', day: 'Qui', calories: 1470 },
    { date: '2024-01-26', day: 'Sex', calories: 0 },
    { date: '2024-01-27', day: 'Sáb', calories: 0 },
    { date: '2024-01-28', day: 'Dom', calories: 0 }
  ];

  return (
    <div className="min-h-screen bg-[#0D0D0D] px-4 py-8 md:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Histórico de <span className="text-[#00FF00]">Consumo</span>
          </h1>
          <p className="text-white/60 text-sm md:text-base">
            Acompanhe seu progresso ao longo do tempo
          </p>
        </div>

        {/* Week Calendar */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Semana Atual</h3>
            <Calendar className="w-5 h-5 text-[#00FF00]" />
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day) => {
              const isSelected = day.date === selectedDate;
              const hasData = day.calories > 0;
              
              return (
                <button
                  key={day.date}
                  onClick={() => setSelectedDate(day.date)}
                  className={`p-3 rounded-xl border transition-all duration-300 ${
                    isSelected
                      ? 'bg-[#00FF00]/20 border-[#00FF00] scale-105'
                      : hasData
                      ? 'bg-[#0D0D0D] border-white/10 hover:border-[#00FF00]/50'
                      : 'bg-white/5 border-white/5 opacity-50'
                  }`}
                >
                  <p className={`text-xs mb-1 ${isSelected ? 'text-[#00FF00]' : 'text-white/60'}`}>
                    {day.day}
                  </p>
                  {hasData && (
                    <p className={`text-sm font-bold ${isSelected ? 'text-[#00FF00]' : 'text-white'}`}>
                      {day.calories}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Daily Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-[#00FF00]/20 to-[#00FF00]/5 border border-[#00FF00]/30 rounded-xl p-4">
            <p className="text-white/60 text-sm mb-1">Total Calorias</p>
            <p className="text-3xl font-bold text-[#00FF00]">{totalCalories}</p>
            <p className="text-xs text-white/40 mt-1">kcal</p>
          </div>
          
          <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-4">
            <p className="text-white/60 text-sm mb-1">Proteína</p>
            <p className="text-3xl font-bold text-white">{totalProtein}</p>
            <p className="text-xs text-white/40 mt-1">gramas</p>
          </div>
          
          <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-4">
            <p className="text-white/60 text-sm mb-1">Carboidratos</p>
            <p className="text-3xl font-bold text-white">{totalCarbs}</p>
            <p className="text-xs text-white/40 mt-1">gramas</p>
          </div>
          
          <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-4">
            <p className="text-white/60 text-sm mb-1">Gordura</p>
            <p className="text-3xl font-bold text-white">{totalFat}</p>
            <p className="text-xs text-white/40 mt-1">gramas</p>
          </div>
        </div>

        {/* Meal Entries */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6">Refeições do Dia</h3>
          
          <div className="space-y-4">
            {mockEntries.map((entry) => (
              <div 
                key={entry.id}
                className="bg-[#0D0D0D] border border-white/10 rounded-xl p-4 hover:border-[#00FF00]/30 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`text-xs px-2 py-1 rounded-full border ${mealTypeColors[entry.mealType]}`}>
                        {mealTypeLabels[entry.mealType]}
                      </span>
                      <span className="text-xs text-white/40">
                        {new Date(entry.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-white group-hover:text-[#00FF00] transition-colors">
                      {entry.foodName}
                    </p>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-2xl font-bold text-[#00FF00]">{entry.calories}</p>
                    <p className="text-xs text-white/40">kcal</p>
                  </div>
                </div>
                
                <div className="flex gap-6 text-sm">
                  <div>
                    <p className="text-white/40 text-xs">Proteína</p>
                    <p className="text-white font-semibold">{entry.protein}g</p>
                  </div>
                  <div>
                    <p className="text-white/40 text-xs">Carbos</p>
                    <p className="text-white font-semibold">{entry.carbs}g</p>
                  </div>
                  <div>
                    <p className="text-white/40 text-xs">Gordura</p>
                    <p className="text-white font-semibold">{entry.fat}g</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Trends */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6">Tendências da Semana</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#0D0D0D] border border-white/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-white/60 text-sm">Média Diária</p>
                <TrendingUp className="w-5 h-5 text-[#00FF00]" />
              </div>
              <p className="text-3xl font-bold text-white">1,850</p>
              <p className="text-xs text-[#00FF00] mt-1">+5% vs semana passada</p>
            </div>
            
            <div className="bg-[#0D0D0D] border border-white/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-white/60 text-sm">Dias no Alvo</p>
                <Minus className="w-5 h-5 text-white/60" />
              </div>
              <p className="text-3xl font-bold text-white">3/7</p>
              <p className="text-xs text-white/40 mt-1">43% de sucesso</p>
            </div>
            
            <div className="bg-[#0D0D0D] border border-white/10 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-white/60 text-sm">Melhor Dia</p>
                <TrendingDown className="w-5 h-5 text-red-500" />
              </div>
              <p className="text-3xl font-bold text-white">Terça</p>
              <p className="text-xs text-white/40 mt-1">2,100 kcal</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
