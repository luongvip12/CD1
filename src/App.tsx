/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { UserProfileForm } from './components/UserProfileForm';
import { ResultDashboard } from './components/ResultDashboard';
import { ExplanationPanel } from './components/ExplanationPanel';
import { UserProfile, NutritionPlan } from './types';
import { generateNutritionPlan } from './lib/nutritionEngine';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2, Sparkles } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<NutritionPlan | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (profile: UserProfile) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateNutritionPlan(profile);
      setPlan(result);
    } catch (err) {
      console.error(err);
      setError("Không thể tạo kế hoạch dinh dưỡng. Vui lòng kiểm tra kết nối và thử lại.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      <Header />
      
      <main className="max-w-5xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        {/* Intro Section */}
        <section className="text-center space-y-4 max-w-2xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest"
          >
            <Sparkles className="w-3 h-3" /> Hệ Chuyên Gia AI
          </motion.div>
          <h2 className="text-4xl font-black text-zinc-900 tracking-tight sm:text-5xl">
            Dinh Dưỡng Chính Xác <span className="text-emerald-600">Dành Riêng Cho Bạn.</span>
          </h2>
          <p className="text-lg text-zinc-600 leading-relaxed">
            Hệ chuyên gia lâm sàng của chúng tôi phân tích các chỉ số sinh học, tiền sử sức khỏe và mục tiêu của bạn để thiết lập lộ trình dinh dưỡng hoàn hảo.
          </p>
        </section>

        {/* Input Section */}
        <section>
          <UserProfileForm onSubmit={handleFormSubmit} isLoading={isLoading} />
        </section>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 space-y-4"
            >
              <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
              <div className="text-center">
                <p className="font-bold text-zinc-900">Hệ chuyên gia đang suy luận...</p>
                <p className="text-sm text-zinc-500">Đang phân tích các ràng buộc y tế và tối ưu hóa dinh dưỡng</p>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div 
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-center font-medium"
            >
              {error}
            </motion.div>
          )}

          {plan && !isLoading && (
            <motion.div 
              key="results"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              <div className="h-px bg-zinc-200 w-full" />
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2">
                  <ResultDashboard plan={plan} />
                </div>
                <div className="lg:col-span-1">
                  <ExplanationPanel plan={plan} />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="py-12 border-t border-zinc-200 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <p className="text-sm text-zinc-400 font-medium uppercase tracking-widest">
            Hệ Thống NutriExpert v2.4.0
          </p>
          <p className="text-xs text-zinc-400 max-w-md mx-auto leading-relaxed">
            Tuyên bố miễn trừ trách nhiệm: Hệ thống này cung cấp hướng dẫn dinh dưỡng dựa trên dữ liệu lâm sàng chung. Luôn tham khảo ý kiến chuyên gia y tế trước khi bắt đầu chế độ ăn mới, đặc biệt nếu bạn có bệnh lý nền.
          </p>
        </div>
      </footer>
    </div>
  );
}

