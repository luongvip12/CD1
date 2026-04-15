export type HealthCondition = 'diabetes' | 'gastritis' | 'hypertension' | 'kidney_disease' | 'none';

export type Goal = 'weight_loss' | 'muscle_gain' | 'maintenance';

export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active';

export interface UserProfile {
  age: number;
  gender: 'male' | 'female';
  height: number; // in cm
  weight: number; // in kg
  activityLevel: ActivityLevel;
  conditions: HealthCondition[];
  goal: Goal;
}

export interface NutritionPlan {
  bmi: number;
  bmiCategory: string;
  tdee: number;
  macros: {
    protein: number;
    carbs: number;
    fats: number;
  };
  calories: number;
  recommendations: string[];
  explanation: {
    reasoning: string;
    conditionImpacts: { condition: string; impact: string }[];
  };
  mealPlan: {
    breakfast: string;
    lunch: string;
    dinner: string;
    snacks: string[];
  };
}
