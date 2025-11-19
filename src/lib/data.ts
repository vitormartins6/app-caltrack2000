// CalTrack Mock Data

import { User, CalorieEntry, Badge, DailyStats, WeeklyProgress } from './types';

export const mockUser: User = {
  id: '1',
  name: 'Alex Silva',
  email: 'alex@caltrack.app',
  age: 28,
  weight: 75,
  height: 175,
  goal: 'lose',
  dailyCalorieGoal: 2000,
  level: 12,
  xp: 2450,
  badges: []
};

export const mockBadges: Badge[] = [
  {
    id: '1',
    name: 'Primeira Semana',
    description: 'Complete 7 dias consecutivos',
    icon: 'Trophy',
    isUnlocked: true,
    unlockedAt: '2024-01-15'
  },
  {
    id: '2',
    name: 'Meta Atingida',
    description: 'Atinja sua meta diária 10 vezes',
    icon: 'Target',
    isUnlocked: true,
    unlockedAt: '2024-01-20'
  },
  {
    id: '3',
    name: 'Consistência',
    description: 'Complete 30 dias consecutivos',
    icon: 'Flame',
    isUnlocked: false
  },
  {
    id: '4',
    name: 'Proteína Master',
    description: 'Atinja meta de proteína 20 vezes',
    icon: 'Zap',
    isUnlocked: false
  }
];

export const mockEntries: CalorieEntry[] = [
  {
    id: '1',
    userId: '1',
    date: '2024-01-25',
    mealType: 'breakfast',
    foodName: 'Aveia com Banana',
    calories: 350,
    protein: 12,
    carbs: 58,
    fat: 8,
    timestamp: '2024-01-25T08:30:00'
  },
  {
    id: '2',
    userId: '1',
    date: '2024-01-25',
    mealType: 'lunch',
    foodName: 'Frango Grelhado com Arroz',
    calories: 520,
    protein: 45,
    carbs: 62,
    fat: 12,
    timestamp: '2024-01-25T12:45:00'
  },
  {
    id: '3',
    userId: '1',
    date: '2024-01-25',
    mealType: 'snack',
    foodName: 'Whey Protein',
    calories: 120,
    protein: 24,
    carbs: 3,
    fat: 2,
    timestamp: '2024-01-25T16:00:00'
  },
  {
    id: '4',
    userId: '1',
    date: '2024-01-25',
    mealType: 'dinner',
    foodName: 'Salmão com Legumes',
    calories: 480,
    protein: 38,
    carbs: 28,
    fat: 22,
    timestamp: '2024-01-25T19:30:00'
  }
];

export const mockWeeklyProgress: WeeklyProgress = {
  week: 'Semana Atual',
  days: [
    { day: 'Seg', calories: 1950, goal: 2000 },
    { day: 'Ter', calories: 2100, goal: 2000 },
    { day: 'Qua', calories: 1880, goal: 2000 },
    { day: 'Qui', calories: 2050, goal: 2000 },
    { day: 'Sex', calories: 1920, goal: 2000 },
    { day: 'Sáb', calories: 2200, goal: 2000 },
    { day: 'Dom', calories: 1470, goal: 2000 }
  ]
};

export const getTodayStats = (): DailyStats => {
  const today = new Date().toISOString().split('T')[0];
  const todayEntries = mockEntries.filter(e => e.date === today);
  
  return {
    date: today,
    totalCalories: todayEntries.reduce((sum, e) => sum + e.calories, 0),
    totalProtein: todayEntries.reduce((sum, e) => sum + e.protein, 0),
    totalCarbs: todayEntries.reduce((sum, e) => sum + e.carbs, 0),
    totalFat: todayEntries.reduce((sum, e) => sum + e.fat, 0),
    calorieGoal: mockUser.dailyCalorieGoal,
    entries: todayEntries
  };
};
