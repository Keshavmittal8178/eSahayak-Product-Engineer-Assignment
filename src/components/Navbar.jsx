import { FileCheck2, LayoutDashboard, BarChart3, PlusCircle, RotateCcw } from 'lucide-react';

export default function Navbar({ activeView, setActiveView, onResetDemo }) {
  const navItems = [
    { id: 'landing', label: 'Service Overview', icon: FileCheck2 },
    { id: 'order', label: 'New Order', icon: PlusCircle },
    { id: 'tracking', label: 'Track Application', icon: LayoutDashboard },
    { id: 'metrics', label: '4-Week Metrics', icon: BarChart3 },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          onClick={() => setActiveView('landing')}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white font-bold text-sm shadow-sm">
            eS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 tracking-tight">eSahayak</span>
              <span className="hidden sm:inline-block rounded-full bg-blue-50 px-2 py-0.5 text-[11px] font-medium text-blue-700 border border-blue-100">
                GST Portal Prototype
              </span>
            </div>
            <p className="text-[11px] text-slate-500">Customer Journey & Tracking</p>
          </div>
        </button>

        <nav className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="hidden md:inline">{item.label}</span>
              </button>
            );
          })}

          <button
            onClick={onResetDemo}
            title="Reset demo data to initial state"
            className="ml-1 flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
