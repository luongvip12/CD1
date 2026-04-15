import { NutritionPlan } from '../types';
import { motion } from 'motion/react';
import { Brain, ShieldCheck, Zap, AlertCircle } from 'lucide-react';

interface Props {
  plan: NutritionPlan;
}

export function ExplanationPanel({ plan }: Props) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-zinc-50 border border-zinc-200 rounded-2xl overflow-hidden"
    >
      <div className="bg-zinc-100 px-6 py-4 border-b border-zinc-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-zinc-600" />
          <h3 className="font-bold text-zinc-900">Khả Năng Giải Thích</h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Logic Engine: Trực Tuyến</span>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {/* Core Reasoning */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-400">
            <Zap className="w-4 h-4" />
            <h4 className="text-xs font-bold uppercase tracking-widest">Lập Luận Suy Diễn</h4>
          </div>
          <p className="text-zinc-700 leading-relaxed italic border-l-4 border-zinc-300 pl-6 py-2">
            "{plan.explanation.reasoning}"
          </p>
        </section>

        {/* Condition Impacts */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-zinc-400">
            <ShieldCheck className="w-4 h-4" />
            <h4 className="text-xs font-bold uppercase tracking-widest">Logic Ràng Buộc Y Tế</h4>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {plan.explanation.conditionImpacts.map((impact, i) => (
              <div key={i} className="bg-white p-4 rounded-xl border border-zinc-200 flex gap-4">
                <div className="shrink-0 w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center text-red-600">
                  <AlertCircle className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-zinc-900 text-sm uppercase tracking-tight">{impact.condition === 'diabetes' ? 'Tiểu đường' : impact.condition === 'gastritis' ? 'Dạ dày' : impact.condition === 'hypertension' ? 'Cao huyết áp' : impact.condition === 'kidney_disease' ? 'Bệnh thận' : impact.condition}</h5>
                  <p className="text-sm text-zinc-600 mt-1">{impact.impact}</p>
                </div>
              </div>
            ))}
            {plan.explanation.conditionImpacts.length === 0 && (
              <div className="text-sm text-zinc-500 italic">Không phát hiện ràng buộc y tế cụ thể cho hồ sơ này.</div>
            )}
          </div>
        </section>

        {/* System Confidence */}
        <div className="pt-6 border-t border-zinc-200 flex items-center justify-between">
          <div className="space-y-1">
            <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Độ Tin Cậy Hệ Thống</div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="h-1.5 w-8 rounded-full bg-emerald-500" />
              ))}
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Thời Gian Xử Lý</div>
            <div className="text-sm font-mono font-bold text-zinc-600">1.24s</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
