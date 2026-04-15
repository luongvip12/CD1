import { NutritionPlan } from '../types';
import { motion } from 'motion/react';
import { Flame, Scale, PieChart, Utensils, Info } from 'lucide-react';

interface Props {
  plan: NutritionPlan;
}

export function ResultDashboard({ plan }: Props) {
  return (
    <div className="space-y-8">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
              <Scale className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-zinc-900">Phân tích BMI</h4>
          </div>
          <div className="text-3xl font-black text-zinc-900">{plan.bmi.toFixed(1)}</div>
          <div className="text-sm font-bold text-blue-600 uppercase tracking-wider mt-1">{plan.bmiCategory}</div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-orange-50 rounded-lg text-orange-600">
              <Flame className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-zinc-900">Calo Mục Tiêu</h4>
          </div>
          <div className="text-3xl font-black text-zinc-900">{plan.calories} <span className="text-sm font-normal text-zinc-400">kcal/ngày</span></div>
          <div className="text-sm text-zinc-500 mt-1">Duy trì: {Math.round(plan.tdee)} kcal</div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-purple-50 rounded-lg text-purple-600">
              <PieChart className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-zinc-900">Dinh Dưỡng (g)</h4>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="text-center">
              <div className="text-lg font-bold text-zinc-900">{plan.macros.protein}</div>
              <div className="text-[10px] font-bold text-zinc-400 uppercase">Đạm</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-zinc-900">{plan.macros.carbs}</div>
              <div className="text-[10px] font-bold text-zinc-400 uppercase">Đường</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-zinc-900">{plan.macros.fats}</div>
              <div className="text-[10px] font-bold text-zinc-400 uppercase">Béo</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Meal Plan */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-zinc-900 text-white p-8 rounded-3xl overflow-hidden relative"
      >
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Utensils className="w-32 h-32" />
        </div>
        
        <h3 className="text-xl font-black mb-8 flex items-center gap-3">
          <Utensils className="w-6 h-6 text-emerald-400" />
          Thực Đơn Hàng Ngày Cá Nhân Hóa
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Bữa Sáng</h4>
            <p className="text-zinc-300 leading-relaxed">{plan.mealPlan.breakfast}</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Bữa Trưa</h4>
            <p className="text-zinc-300 leading-relaxed">{plan.mealPlan.lunch}</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Bữa Tối</h4>
            <p className="text-zinc-300 leading-relaxed">{plan.mealPlan.dinner}</p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-zinc-800">
          <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-4">Bữa Phụ Khuyên Dùng</h4>
          <div className="flex flex-wrap gap-2">
            {plan.mealPlan.snacks.map((snack, i) => (
              <span key={i} className="px-3 py-1 bg-zinc-800 rounded-full text-sm text-zinc-300">
                {snack}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Key Recommendations */}
      <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
        <h4 className="text-sm font-bold text-emerald-800 uppercase tracking-widest mb-4 flex items-center gap-2">
          <Info className="w-4 h-4" /> Khuyến Nghị Chuyên Gia
        </h4>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {plan.recommendations.map((rec, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-emerald-900">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
              {rec}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
