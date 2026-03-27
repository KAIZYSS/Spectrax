// aiService.js simulates the AI body scanning logic
import { getRecommendations } from './recommendationService';

const MOCK_BODY_TYPES = ['Ectomorph', 'Mesomorph', 'Endomorph'];

export const analyzeBodyImage = async (imageUri) => {
  // Simulate network/processing delay (3 seconds)
  return new Promise((resolve) => {
    setTimeout(() => {
      // Pick a body type with some deterministic or random logic, here random mock
      const randomType = MOCK_BODY_TYPES[Math.floor(Math.random() * MOCK_BODY_TYPES.length)];
      const confidence = Math.floor(Math.random() * 10) + 90; // 90 to 99%

      const recommendations = getRecommendations(randomType);

      resolve({
        bodyType: randomType,
        confidenceScore: confidence,
        recommendations,
      });
    }, 3000);
  });
};
