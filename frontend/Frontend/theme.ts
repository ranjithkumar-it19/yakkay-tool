
export const theme = {
  colors: {
    blue: {
      primary: 'bg-blue-600',
      hover: 'hover:bg-blue-700',
      light: 'bg-blue-50',
      text: 'text-blue-600',
      shadow: 'shadow-blue-200',
    },
    green: {
      primary: 'bg-emerald-600',
      hover: 'hover:bg-emerald-700',
      light: 'bg-emerald-50',
      text: 'text-emerald-600',
      shadow: 'shadow-emerald-200',
    },
    slate: {
      dark: 'bg-[#0f172a]',
      border: 'border-slate-200',
      textMuted: 'text-slate-400',
      textHeading: 'text-slate-800',
    }
  },
  buttons: {
    primary: "px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 active:scale-95 flex items-center justify-center",
    secondary: "px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 active:scale-95 flex items-center justify-center",
    outline: "px-5 py-2.5 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-semibold transition-all flex items-center justify-center",
    danger: "w-10 h-10 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-all flex items-center justify-center"
  },
  cards: {
    container: "bg-white rounded-[1.5rem] border border-slate-200 shadow-[0_10px_40px_rgba(0,0,0,0.04)] overflow-hidden",
    stat: "bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center group transition-all hover:shadow-md",
  },
  modal: {
    overlay: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300",
    content: "bg-white rounded-[2rem] shadow-2xl w-full max-w-xl overflow-hidden border border-white/20 scale-100 animate-in zoom-in-95 duration-300",
  }
};
