import { GoogleGenAI, Type } from "@google/genai";
import { UserProfile, NutritionPlan, HealthCondition } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateNutritionPlan(profile: UserProfile): Promise<NutritionPlan> {
  // 1. Basic Calculations (The "Hard" Rules of the Expert System)
  const heightInMeters = profile.height / 100;
  const bmi = profile.weight / (heightInMeters * heightInMeters);
  
  let bmiCategory = "";
  if (bmi < 18.5) bmiCategory = "Thiếu cân";
  else if (bmi < 25) bmiCategory = "Cân nặng bình thường";
  else if (bmi < 30) bmiCategory = "Thừa cân";
  else bmiCategory = "Béo phì";

  // BMR (Mifflin-St Jeor Equation)
  let bmr = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age;
  bmr = profile.gender === 'male' ? bmr + 5 : bmr - 161;

  // TDEE
  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9
  };
  const tdee = bmr * activityMultipliers[profile.activityLevel];

  // 2. Call Gemini for Expert Reasoning and Explanation Facility
  const prompt = `
    Với tư cách là một Hệ chuyên gia Tư vấn Dinh dưỡng Lâm sàng, hãy phân tích hồ sơ người dùng này và cung cấp một kế hoạch dinh dưỡng cá nhân hóa bằng TIẾNG VIỆT.
    
    Hồ sơ người dùng:
    - Tuổi: ${profile.age}
    - Giới tính: ${profile.gender === 'male' ? 'Nam' : 'Nữ'}
    - BMI: ${bmi.toFixed(1)} (${bmiCategory})
    - Mức độ hoạt động: ${profile.activityLevel}
    - Bệnh lý nền: ${profile.conditions.join(', ') || 'Không có'}
    - Mục tiêu: ${profile.goal}
    - TDEE: ${Math.round(tdee)} kcal
    
    Yêu cầu:
    1. Tính toán lượng calo mục tiêu hàng ngày dựa trên mục tiêu.
    2. Xác định phân bổ chất dinh dưỡng đa lượng (Protein, Carbs, Fats tính bằng gram).
    3. Cung cấp thực đơn mẫu hàng ngày.
    4. QUAN TRỌNG: Cung cấp phần "Khả năng giải thích" (Explanation Facility) chi tiết. Giải thích lý do cho MỖI khuyến nghị, đặc biệt là cách các bệnh lý nền ảnh hưởng đến các lựa chọn.
    5. TẤT CẢ PHẢI BẰNG TIẾNG VIỆT.
  `;


  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          calories: { type: Type.NUMBER },
          macros: {
            type: Type.OBJECT,
            properties: {
              protein: { type: Type.NUMBER },
              carbs: { type: Type.NUMBER },
              fats: { type: Type.NUMBER }
            },
            required: ["protein", "carbs", "fats"]
          },
          recommendations: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          explanation: {
            type: Type.OBJECT,
            properties: {
              reasoning: { type: Type.STRING },
              conditionImpacts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    condition: { type: Type.STRING },
                    impact: { type: Type.STRING }
                  },
                  required: ["condition", "impact"]
                }
              }
            },
            required: ["reasoning", "conditionImpacts"]
          },
          mealPlan: {
            type: Type.OBJECT,
            properties: {
              breakfast: { type: Type.STRING },
              lunch: { type: Type.STRING },
              dinner: { type: Type.STRING },
              snacks: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["breakfast", "lunch", "dinner", "snacks"]
          }
        },
        required: ["calories", "macros", "recommendations", "explanation", "mealPlan"]
      }
    }
  });

  const result = JSON.parse(response.text);

  return {
    ...result,
    bmi,
    bmiCategory,
    tdee
  };
}
