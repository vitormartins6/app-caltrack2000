"use client";

import { useState } from 'react';
import { Bell, Moon, Globe, Lock, Trash2, Download, Share2, HelpCircle, ChevronRight } from 'lucide-react';

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  const settingsSections = [
    {
      title: 'Preferências',
      items: [
        {
          icon: Bell,
          label: 'Notificações',
          description: 'Receber lembretes e alertas',
          type: 'toggle',
          value: notifications,
          onChange: setNotifications
        },
        {
          icon: Moon,
          label: 'Modo Escuro',
          description: 'Tema dark ativado',
          type: 'toggle',
          value: darkMode,
          onChange: setDarkMode
        },
        {
          icon: Globe,
          label: 'Idioma',
          description: 'Português (Brasil)',
          type: 'link'
        }
      ]
    },
    {
      title: 'Segurança',
      items: [
        {
          icon: Lock,
          label: 'Alterar Senha',
          description: 'Atualize sua senha',
          type: 'link'
        },
        {
          icon: Lock,
          label: 'Autenticação em 2 Fatores',
          description: 'Adicione uma camada extra de segurança',
          type: 'link'
        }
      ]
    },
    {
      title: 'Dados',
      items: [
        {
          icon: Download,
          label: 'Exportar Dados',
          description: 'Baixe todos os seus dados',
          type: 'link'
        },
        {
          icon: Share2,
          label: 'Compartilhar Progresso',
          description: 'Compartilhe suas conquistas',
          type: 'link'
        },
        {
          icon: Trash2,
          label: 'Limpar Histórico',
          description: 'Remover todos os registros',
          type: 'link',
          danger: true
        }
      ]
    },
    {
      title: 'Suporte',
      items: [
        {
          icon: HelpCircle,
          label: 'Central de Ajuda',
          description: 'FAQs e tutoriais',
          type: 'link'
        },
        {
          icon: Share2,
          label: 'Enviar Feedback',
          description: 'Ajude-nos a melhorar',
          type: 'link'
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#0D0D0D] px-4 py-8 md:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            Configurações
          </h1>
          <p className="text-white/60 text-sm md:text-base">
            Personalize sua experiência
          </p>
        </div>

        {/* App Info Card */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#1A1A1A] to-[#0D0D0D] border border-[#00FF00]/30 rounded-2xl p-6">
          <div className="absolute top-0 right-0 w-48 h-48 bg-[#00FF00]/5 rounded-full blur-3xl"></div>
          
          <div className="relative flex items-center gap-4">
            <div className="w-16 h-16 bg-[#00FF00] rounded-2xl flex items-center justify-center">
              <span className="text-2xl font-bold text-[#0D0D0D]">CT</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">CalTrack</h2>
              <p className="text-white/60 text-sm">Versão 1.0.0</p>
            </div>
          </div>
        </div>

        {/* Settings Sections */}
        {settingsSections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="bg-[#1A1A1A] border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">{section.title}</h3>
            
            <div className="space-y-2">
              {section.items.map((item, itemIndex) => {
                const Icon = item.icon;
                
                return (
                  <div
                    key={itemIndex}
                    className={`bg-[#0D0D0D] border border-white/10 rounded-xl p-4 transition-all duration-300 ${
                      item.type === 'link' ? 'hover:border-[#00FF00]/30 cursor-pointer' : ''
                    } ${item.danger ? 'hover:border-red-500/30' : ''}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <div className={`p-2 rounded-lg ${
                          item.danger ? 'bg-red-500/10' : 'bg-[#00FF00]/10'
                        }`}>
                          <Icon className={`w-5 h-5 ${
                            item.danger ? 'text-red-500' : 'text-[#00FF00]'
                          }`} />
                        </div>
                        
                        <div className="flex-1">
                          <p className={`font-semibold ${
                            item.danger ? 'text-red-500' : 'text-white'
                          }`}>
                            {item.label}
                          </p>
                          <p className="text-sm text-white/60">{item.description}</p>
                        </div>
                      </div>

                      {item.type === 'toggle' && (
                        <button
                          onClick={() => item.onChange && item.onChange(!item.value)}
                          className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
                            item.value ? 'bg-[#00FF00]' : 'bg-white/20'
                          }`}
                        >
                          <div
                            className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${
                              item.value ? 'left-7' : 'left-1'
                            }`}
                          ></div>
                        </button>
                      )}

                      {item.type === 'link' && (
                        <ChevronRight className={`w-5 h-5 ${
                          item.danger ? 'text-red-500/60' : 'text-white/40'
                        }`} />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Danger Zone */}
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-red-500 mb-4">Zona de Perigo</h3>
          
          <div className="space-y-4">
            <p className="text-sm text-white/60">
              Ações irreversíveis que afetam permanentemente sua conta.
            </p>
            
            <button className="w-full bg-red-500/20 hover:bg-red-500/30 border border-red-500/50 text-red-500 font-semibold py-3 rounded-xl transition-all duration-300">
              Excluir Conta Permanentemente
            </button>
          </div>
        </div>

        {/* Footer Info */}
        <div className="text-center space-y-2 py-8">
          <p className="text-white/40 text-sm">
            Desenvolvido com 💚 por CalTrack Team
          </p>
          <div className="flex items-center justify-center gap-4 text-xs text-white/40">
            <a href="#" className="hover:text-[#00FF00] transition-colors">Termos de Uso</a>
            <span>•</span>
            <a href="#" className="hover:text-[#00FF00] transition-colors">Política de Privacidade</a>
            <span>•</span>
            <a href="#" className="hover:text-[#00FF00] transition-colors">Contato</a>
          </div>
        </div>

      </div>
    </div>
  );
}
