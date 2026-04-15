import React, { useState } from 'react';
import { UserProfile, HealthCondition, Goal, ActivityLevel } from '../types';
import { cn } from '../lib/utils';
import { User, Ruler, Weight, Target, Activity, HeartPulse } from 'lucide-react';

interface Props {
  onSubmit: (profile: UserProfile) => void;
  isLoading: boolean;
}

export function UserProfileForm({ onSubmit, isLoading }: Props) {
  const [profile, setProfile] = useState<UserProfile>({
    age: 30,
    gender: 'male',
    height: 170,
    weight: 70,
    activityLevel: 'moderate',
    conditions: [],
    goal: 'maintenance'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(profile);
  };

  const toggleCondition = (condition: HealthCondition) => {
    setProfile(prev => ({
      ...prev,
      conditions: prev.conditions.includes(condition)
        ? prev.conditions.filter(c => c !== condition)
        : [...prev.conditions, condition]
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Basic Info */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
            <User className="w-4 h-4" /> Thông Tin Cơ Bản
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">Tuổi</label>
              <input
                type="number"
                value={profile.age}
                onChange={e => setProfile({ ...profile, age: parseInt(e.target.value) })}
                className="w-full px-4 py-2 rounded-lg border border-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700">Giới tính</label>
              <select
                value={profile.gender}
                onChange={e => setProfile({ ...profile, gender: e.target.value as 'male' | 'female' })}
                className="w-full px-4 py-2 rounded-lg border border-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              >
                <option value="male">Nam</option>
                <option value="female">Nữ</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 flex items-center gap-2">
                <Ruler className="w-4 h-4" /> Chiều cao (cm)
              </label>
              <input
                type="number"
                value={profile.height}
                onChange={e => setProfile({ ...profile, height: parseInt(e.target.value) })}
                className="w-full px-4 py-2 rounded-lg border border-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-700 flex items-center gap-2">
                <Weight className="w-4 h-4" /> Cân nặng (kg)
              </label>
              <input
                type="number"
                value={profile.weight}
                onChange={e => setProfile({ ...profile, weight: parseInt(e.target.value) })}
                className="w-full px-4 py-2 rounded-lg border border-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              />
            </div>
          </div>
        </div>

        {/* Lifestyle & Goal */}
        <div className="space-y-6">
          <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
            <Target className="w-4 h-4" /> Lối Sống & Mục Tiêu
          </h3>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700">Mức độ hoạt động</label>
            <select
              value={profile.activityLevel}
              onChange={e => setProfile({ ...profile, activityLevel: e.target.value as ActivityLevel })}
              className="w-full px-4 py-2 rounded-lg border border-zinc-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            >
              <option value="sedentary">Ít vận động (Làm việc văn phòng)</option>
              <option value="light">Nhẹ nhàng (Tập thể dục 1-3 ngày/tuần)</option>
              <option value="moderate">Vừa phải (Tập thể dục 3-5 ngày/tuần)</option>
              <option value="active">Năng động (Tập thể dục 6-7 ngày/tuần)</option>
              <option value="very_active">Rất năng động (Lao động nặng + tập luyện)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-700">Mục tiêu chính</label>
            <div className="grid grid-cols-3 gap-2">
              {(['weight_loss', 'maintenance', 'muscle_gain'] as Goal[]).map(goal => (
                <button
                  key={goal}
                  type="button"
                  onClick={() => setProfile({ ...profile, goal })}
                  className={cn(
                    "px-3 py-2 text-xs font-semibold rounded-lg border transition-all",
                    profile.goal === goal
                      ? "bg-emerald-50 border-emerald-500 text-emerald-700"
                      : "border-zinc-200 text-zinc-600 hover:border-zinc-300"
                  )}
                >
                  {goal === 'weight_loss' ? 'GIẢM CÂN' : goal === 'maintenance' ? 'DUY TRÌ' : 'TĂNG CƠ'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Health Conditions */}
      <div className="space-y-4 pt-6 border-t border-zinc-100">
        <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
          <HeartPulse className="w-4 h-4" /> Bệnh Lý Nền
        </h3>
        <div className="flex flex-wrap gap-3">
          {(['diabetes', 'gastritis', 'hypertension', 'kidney_disease'] as HealthCondition[]).map(condition => (
            <button
              key={condition}
              type="button"
              onClick={() => toggleCondition(condition)}
              className={cn(
                "px-4 py-2 rounded-full border text-sm font-medium transition-all flex items-center gap-2",
                profile.conditions.includes(condition)
                  ? "bg-red-50 border-red-200 text-red-700 shadow-sm"
                  : "bg-zinc-50 border-zinc-200 text-zinc-600 hover:bg-zinc-100"
              )}
            >
              {condition === 'diabetes' ? 'TIỂU ĐƯỜNG' : condition === 'gastritis' ? 'DẠ DÀY' : condition === 'hypertension' ? 'CAO HUYẾT ÁP' : 'BỆNH THẬN'}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={cn(
          "w-full py-4 rounded-xl font-bold text-white transition-all shadow-lg shadow-emerald-200",
          isLoading 
            ? "bg-zinc-400 cursor-not-allowed" 
            : "bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98]"
        )}
      >
        {isLoading ? "ĐANG PHÂN TÍCH..." : "TẠO TƯ VẤN CHUYÊN GIA"}
      </button>
    </form>
  );
}
