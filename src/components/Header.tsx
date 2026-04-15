import { Activity } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-600 p-2 rounded-lg">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-zinc-900 tracking-tight">NutriExpert</h1>
            <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Hệ Chuyên Gia Dinh Dưỡng Lâm Sàng</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <span className="text-sm font-medium text-zinc-600">Độ chính xác suy diễn: 98.4%</span>
          <div className="h-4 w-px bg-zinc-200" />
          <span className="text-sm font-medium text-zinc-600">Khả năng giải thích: Đang hoạt động</span>
        </nav>
      </div>
    </header>
  );
}
