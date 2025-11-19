"use client";

import { useState } from 'react';
import { User, Mail, Ruler, Weight, Target, Award, TrendingUp, Edit2 } from 'lucide-react';
import { mockUser, mockBadges } from '@/lib/data';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);

  const stats = [
    { label: 'Dias Ativos', value: '45', icon: TrendingUp, color: 'text-[#00FF00]' },
    { label: 'Meta Atingida', value: '32x', icon: Target, color: 'text-[#00FF00]' },
    { label: 'Badges', value: mockBadges.filter(b => b.isUnlocked).length.toString(), icon: Award, color: 'text-[#00FF00]' }
  ];

  return (
    <div className="min-h-screen bg-[#0D0D0D] px-4 py-8 md:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-4xl font-bold text-white">
              Meu <span className="text-[#00FF00]">Perfil</span>
            </h1>
            <p className="text-white/60 text-sm md:text-base">
              Gerencie suas informações
            </p>
          </div>
          
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-[#00FF00]/10 hover:bg-[#00FF00]/20 border border-[#00FF00]/30 text-[#00FF00] px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-2"
          >
            <Edit2 className="w-4 h-4" />
            <span className="hidden md:inline">{isEditing ? 'Cancelar' : 'Editar'}</span>
          </button>
        </div>

        {/* Profile Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#1A1A1A] to-[#0D0D0D] border border-[#00FF00]/30 rounded-2xl p-6 md:p-8">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00FF00]/5 rounded-full blur-3xl"></div>
          
          <div className="relative flex flex-col md:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 md:w-32 md:h-32 bg-gradient-to-br from-[#00FF00] to-[#00FF00]/60 rounded-full flex items-center justify-center">
                <User className="w-12 h-12 md:w-16 md:h-16 text-[#0D0D0D]" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-[#00FF00] text-[#0D0D0D] font-bold text-sm px-3 py-1 rounded-full">
                Lvl {mockUser.level}
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center md:text-left space-y-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white">{mockUser.name}</h2>
                <p className="text-white/60 flex items-center justify-center md:justify-start gap-2 mt-1">
                  <Mail className="w-4 h-4" />
                  {mockUser.email}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <div className="bg-[#00FF00]/10 px-4 py-2 rounded-lg">
                  <p className="text-xs text-white/60">Idade</p>
                  <p className="text-lg font-bold text-white">{mockUser.age} anos</p>
                </div>
                <div className="bg-[#00FF00]/10 px-4 py-2 rounded-lg">
                  <p className="text-xs text-white/60">Peso</p>
                  <p className="text-lg font-bold text-white">{mockUser.weight} kg</p>
                </div>
                <div className="bg-[#00FF00]/10 px-4 py-2 rounded-lg">
                  <p className="text-xs text-white/60">Altura</p>
                  <p className="text-lg font-bold text-white">{mockUser.height} cm</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-[#1A1A1A] border border-white/10 rounded-xl p-4 hover:border-[#00FF00]/30 transition-all duration-300">
                <Icon className={`w-6 h-6 ${stat.color} mb-2`} />
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-white/60 mt-1">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Personal Info Form */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6 space-y-6">
          <h3 className="text-xl font-bold text-white">Informações Pessoais</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-white/60 mb-2 block flex items-center gap-2">
                <User className="w-4 h-4" />
                Nome Completo
              </label>
              <input
                type="text"
                value={mockUser.name}
                disabled={!isEditing}
                className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-3 text-white disabled:opacity-50 focus:outline-none focus:border-[#00FF00] transition-all duration-300"
              />
            </div>

            <div>
              <label className="text-sm text-white/60 mb-2 block flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email
              </label>
              <input
                type="email"
                value={mockUser.email}
                disabled={!isEditing}
                className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-3 text-white disabled:opacity-50 focus:outline-none focus:border-[#00FF00] transition-all duration-300"
              />
            </div>

            <div>
              <label className="text-sm text-white/60 mb-2 block flex items-center gap-2">
                <Weight className="w-4 h-4" />
                Peso (kg)
              </label>
              <input
                type="number"
                value={mockUser.weight}
                disabled={!isEditing}
                className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-3 text-white disabled:opacity-50 focus:outline-none focus:border-[#00FF00] transition-all duration-300"
              />
            </div>

            <div>
              <label className="text-sm text-white/60 mb-2 block flex items-center gap-2">
                <Ruler className="w-4 h-4" />
                Altura (cm)
              </label>
              <input
                type="number"
                value={mockUser.height}
                disabled={!isEditing}
                className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-3 text-white disabled:opacity-50 focus:outline-none focus:border-[#00FF00] transition-all duration-300"
              />
            </div>

            <div>
              <label className="text-sm text-white/60 mb-2 block flex items-center gap-2">
                <Target className="w-4 h-4" />
                Meta Diária (kcal)
              </label>
              <input
                type="number"
                value={mockUser.dailyCalorieGoal}
                disabled={!isEditing}
                className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-3 text-white disabled:opacity-50 focus:outline-none focus:border-[#00FF00] transition-all duration-300"
              />
            </div>

            <div>
              <label className="text-sm text-white/60 mb-2 block">Objetivo</label>
              <select
                value={mockUser.goal}
                disabled={!isEditing}
                className="w-full bg-[#0D0D0D] border border-white/10 rounded-lg px-4 py-3 text-white disabled:opacity-50 focus:outline-none focus:border-[#00FF00] transition-all duration-300"
              >
                <option value="lose">Perder Peso</option>
                <option value="maintain">Manter Peso</option>
                <option value="gain">Ganhar Peso</option>
              </select>
            </div>
          </div>

          {isEditing && (
            <button className="w-full bg-[#00FF00] hover:bg-[#00FF00]/90 text-[#0D0D0D] font-bold py-4 rounded-xl transition-all duration-300 hover:scale-105">
              Salvar Alterações
            </button>
          )}
        </div>

        {/* Badges Showcase */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-6">Minhas Conquistas</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mockBadges.map((badge) => (
              <div 
                key={badge.id}
                className={`p-4 rounded-xl border transition-all duration-300 ${
                  badge.isUnlocked
                    ? 'bg-gradient-to-br from-[#00FF00]/20 to-[#00FF00]/5 border-[#00FF00]/50'
                    : 'bg-white/5 border-white/10 opacity-50'
                }`}
              >
                <div className="text-center space-y-2">
                  <div className="text-3xl">{badge.isUnlocked ? '🏆' : '🔒'}</div>
                  <p className="text-sm font-semibold text-white">{badge.name}</p>
                  <p className="text-xs text-white/60">{badge.description}</p>
                  {badge.isUnlocked && badge.unlockedAt && (
                    <p className="text-xs text-[#00FF00]">
                      {new Date(badge.unlockedAt).toLocaleDateString('pt-BR')}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
