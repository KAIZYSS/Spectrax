export const getRecommendations = (bodyType) => {
  switch (bodyType) {
    case 'Ectomorph':
      return {
        diet: {
          title: 'High-Calorie Surplus',
          description: 'Carb-heavy ratio (50/25/25). Focus on dense, high-calorie foods to drive weight gain and muscle development.'
        },
        metabolism: {
          title: 'Hyperactive',
          description: 'Lightning fast metabolism detected. Frequent and massive caloric intake required to prevent catabolism.'
        },
        workouts: [
          { name: 'Heavy Compound Lifts', details: '3 sets • 6-8 reps • Max weight', icon: 'dumbbell' },
          { name: 'Minimal Cardio', details: '10 mins • Warm up only', icon: 'zap' }
        ]
      };
    case 'Mesomorph':
      return {
        diet: {
          title: 'Balanced Macros',
          description: 'Balanced macro ratio (40/30/30). Focus on lean proteins and complex carbohydrates to fuel explosive training cycles.'
        },
        metabolism: {
          title: 'Highly Efficient',
          description: 'High efficiency detected. Your system processes energy rapidly with minimal subcutaneous fat storage retention.'
        },
        workouts: [
          { name: 'Power & Hypertrophy', details: '4 sets • 8-12 reps • Compound focus', icon: 'dumbbell' },
          { name: 'Explosive Agility', details: '20 mins • HIIT intervals • Core stability', icon: 'activity' }
        ]
      };
    case 'Endomorph':
      return {
        diet: {
          title: 'Fat-Loss Optimization',
          description: 'Low-carb, high-protein (25/45/30). Strict diet required to overcome slow metabolic predispositions.'
        },
        metabolism: {
          title: 'Energy Retentive',
          description: 'Slower processing detected. Your system tends to store surplus calories rapidly as subcutaneous tissue.'
        },
        workouts: [
          { name: 'Metabolic Conditioning', details: '5 sets • 15+ reps • Short rests', icon: 'flame' },
          { name: 'Steady State Cardio', details: '45 mins • LISS • Fat burning zone', icon: 'activity' }
        ]
      };
    default:
      return getRecommendations('Mesomorph');
  }
};
