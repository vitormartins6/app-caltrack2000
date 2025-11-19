"use client";

import { useState } from 'react';
import { Plus, Search, Coffee, Sun, Moon, Apple } from 'lucide-react';

const mealTypes = [
  { id: 'breakfast', label: 'Café da Manhã', icon: Coffee },
  { id: 'lunch', label: 'Almoço', icon: Sun },
  { id: 'dinner', label: 'Jantar', icon: Moon },
  { id: 'snack', label: 'Lanche', icon: Apple }
];

const quickFoods = [
  { name: 'Banana', calories: 105, protein: 1, carbs: 27, fat: 0 },
  { name: 'Peito de Frango (100g)', calories: 165, protein: 31, carbs: 0, fat: 4 },
  { name: 'Arroz Branco (100g)', calories: 130, protein: 3, carbs: 28, fat: 0 },
  { name: 'Ovo Cozido', calories: 78, protein: 6, carbs: 1, fat: 5 },
  { name: 'Whey Protein (30g)', calories: 120, protein: 24, carbs: 3, fat: 2 },
  { name: 'Batata Doce (100g)', calories: 86, protein: 2, carbs: 20, fat: 0 }
];

export default function RegisterPage() {
  const [selectedMeal, setSelectedMeal] = useState('breakfast');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleQuickAdd = (food: typeof quickFoods[0]) => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] px-4 py-8 md:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Registrar <span className="text-[#00FF00]">Refeição</span>
          </h1>
          <p className="text-white/60 text-sm md:text-base">
            Adicione suas calorias do dia
          </p>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="bg-[#00FF00]/20 border border-[#00FF00] rounded-xl p-4 animate-pulse">
            <p className="text-[#00FF00] font-semibold text-center">✓ Alimento adicionado com sucesso!</p>
          </div>
        )}

        {/* Meal Type Selection */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {mealTypes.map((meal) => {
            const Icon = meal.icon;
            const isSelected = selectedMeal === meal.id;
            
            return (
              <button
                key={meal.id}
                onClick={() => setSelectedMeal(meal.id)}
                className={`p-4 rounded-xl border transition-all duration-300 ${
                  isSelected
                    ? 'bg-[#00FF00]/20 border-[#00FF00] scale-105'
                    : 'bg-[#1A1A1A] border-white/10 hover:border-[#00FF00]/50'
                }`}
              >
                <Icon className={`w-6 h-6 mx-auto mb-2 ${isSelected ? 'text-[#00FF00]' : 'text-white/60'}`} />
                <p className={`text-sm font-semibold ${isSelected ? 'text-[#00FF00]' : 'text-white'}`}>
                  {meal.label}
                </p>
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder="Buscar alimento..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder:text-white/40 focus:outline-none focus:border-[#00FF00] transition-all duration-300"
          />
        </div>

        {/* Manual Entry Form */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-6">
          <h3 className="text-xl font-bold text-white">Entrada Manual</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm text-white/60 mb-2 block">Nome do Alimento</label>
              <input
                type="text"
                placeholder="Ex: Frango Grelhado"
                className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#00FF00] transition-all duration-300"
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm text-white/60 mb-2 block">Calorias</label>
                <input
                  type="number"
                  placeholder="0"
                  className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#00FF00] transition-all duration-300"
                />
              </div>
              
              <div>
                <label className="text-sm text-white/60 mb-2 block">Proteína (g)</label>
                <input
                  type="number"
                  placeholder="0"
                  className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#00FF00] transition-all duration-300"
                />
              </div>
              
              <div>
                <label className="text-sm text-white/60 mb-2 block">Carbos (g)</label>
                <input
                  type="number"
                  placeholder="0"
                  className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#00FF00] transition-all duration-300"
                />
              </div>
              
              <div>
                <label className="text-sm text-white/60 mb-2 block">Gordura (g)</label>
                <input
                  type="number"
                  placeholder="0"
                  className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[#00FF00] transition-all duration-300"
                />
              </div>
            </div>

            <button className="w-full bg-[#00FF00] hover:bg-[#00FF00]/90 text-[#0D0D0D] font-bold py-4 rounded-xl transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
              <Plus className="w-5 h-5" />
              Adicionar Refeição
            </button>
          </div>
        </div>

        {/* Quick Add Section */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6">Adição Rápida</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickFoods.map((food, index) => (
              <button
                key={index}
                onClick={() => handleQuickAdd(food)}
                className="bg-[#0D0D0D] border border-white/10 rounded-xl p-4 hover:border-[#00FF00]/50 transition-all duration-300 hover:scale-105 text-left group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-white group-hover:text-[#00FF00] transition-colors">
                      {food.name}
                    </p>
                    <p className="text-2xl font-bold text-[#00FF00] mt-1">{food.calories} kcal</p>
                  </div>
                  <Plus className="w-5 h-5 text-white/40 group-hover:text-[#00FF00] transition-colors" />
                </div>
                
                <div className="flex gap-4 text-xs text-white/60">
                  <span>P: {food.protein}g</span>
                  <span>C: {food.carbs}g</span>
                  <span>G: {food.fat}g</span>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
