import type { TrainingPlan } from '../../types/models';

export const BASE_TRAINING_PLANS: TrainingPlan[] = [
  {
    id: 'fat-loss-6w',
    title: 'Perder grasa sin quemarte',
    objective: 'fat_loss',
    durationWeeks: 6,
    sessionsPerWeek: 3,
    difficulty: 'beginner',
    progression: ['Base aeróbica', 'Intervalos cortos', 'Mayor densidad', 'Descarga activa', 'Bloque fuerte', 'Test final'],
    sessions: [
      { title: 'Aerobico estable', warmup: '200m suave', main: '8x100m ritmo comodo', cooldown: '100m espalda suave' },
      { title: 'Intervalos controlados', warmup: '300m técnica', main: '12x50m vivo con 20s descanso', cooldown: '100m suave' }
    ]
  },
  {
    id: 'water-muscle-8w',
    title: 'Músculo en agua',
    objective: 'muscle_gain',
    durationWeeks: 8,
    sessionsPerWeek: 3,
    difficulty: 'intermediate',
    progression: ['Técnica con lastre', 'Volumen', 'Series potentes', 'Descarga', 'Bloque mixto', 'Potencia', 'Densidad', 'Test'],
    sessions: [
      { title: 'Fuerza técnica', warmup: '250m movilidad', main: '10x50m con pesas ligeras alternando técnica', cooldown: '150m suave' }
    ]
  },
  {
    id: 'endurance-10w',
    title: 'Resistencia seria',
    objective: 'endurance',
    durationWeeks: 10,
    sessionsPerWeek: 4,
    difficulty: 'intermediate',
    progression: ['Base', 'Volumen', 'Tempo', 'Descarga', 'Volumen+', 'Umbral', 'Bloque largo', 'Descarga', 'Afinar', 'Test'],
    sessions: [
      { title: 'Fondo progresivo', warmup: '400m suave', main: '3x500m progresivos', cooldown: '200m técnica' }
    ]
  },
  {
    id: 'technique-4w',
    title: 'Técnica limpia',
    objective: 'technique',
    durationWeeks: 4,
    sessionsPerWeek: 2,
    difficulty: 'beginner',
    progression: ['Respiración', 'Agarre', 'Rolido', 'Integración'],
    sessions: [
      { title: 'Drills de control', warmup: '200m suave', main: '12x25m drills + 12x25m nado consciente', cooldown: '100m suave' }
    ]
  },
  {
    id: 'speed-6w',
    title: 'Velocidad rankeds',
    objective: 'speed',
    durationWeeks: 6,
    sessionsPerWeek: 3,
    difficulty: 'advanced',
    progression: ['Técnica rápida', 'Sprints', 'Pace', 'Descarga', 'Bloque fuerte', 'Test 100m'],
    sessions: [
      { title: 'Sprints cortos', warmup: '500m variado', main: '16x25m rápido con recuperación completa', cooldown: '200m suave' }
    ]
  },
  {
    id: 'recovery-3w',
    title: 'Recuperacion activa',
    objective: 'recovery',
    durationWeeks: 3,
    sessionsPerWeek: 2,
    difficulty: 'beginner',
    progression: ['Soltar', 'Movilidad', 'Reentrada'],
    sessions: [
      { title: 'Soltar carga', warmup: '100m suave', main: '600m continuo fácil', cooldown: '100m espalda' }
    ]
  }
];
