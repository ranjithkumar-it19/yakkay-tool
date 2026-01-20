
import React, { useState, useRef } from 'react';
import { theme } from '../../theme';
import { ConfigState, SocialPost } from '../../types';

interface Props {
  subModule: string;
  config: ConfigState;
  setConfig: React.Dispatch<React.SetStateAction<ConfigState>>;
}

const SocialMediaMarketing: React.FC<Props> = ({ subModule, config, setConfig }) => {
  // --- Component State (Top Level) ---
  const [history, setHistory] = useState<SocialPost[]>([
    { id: '1', image: 'https://picsum.photos/400/300', platforms: ['facebook', 'instagram'], content: 'Summer vibes campaign! Get ready for the sun. We are launching our new seasonal collection today at noon. Don\'t miss out on the early bird discounts!', hashtags: '#summer #ai #vacation #lifestyle', time: '2024-05-21 08:00', source: 'Manual', status: 'Published' },
    { id: '2', image: 'https://picsum.photos/400/301', platforms: ['twitter'], content: 'Big news coming tomorrow... stay tuned! We have been working on something revolutionary for the last 6 months.', hashtags: '#hype #tech #innovation #future', time: '2024-05-22 10:00', source: 'AI', status: 'Scheduled' },
  ]);

  const [isScheduling, setIsScheduling] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: '', show: false });
  
  // Modal Editing States
  const [previewPost, setPreviewPost] = useState<SocialPost | null>(null);
  const [isEditingModal, setIsEditingModal] = useState(false);
  const [editedPost, setEditedPost] = useState<SocialPost | null>(null);

  const [configView, setConfigView] = useState('facebook');
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Functions ---
  const showToast = (message: string) => {
    setToast({ message, show: true });
    setTimeout(() => setToast({ message: '', show: false }), 3000);
  };

  const togglePlatform = (p: string) => {
    setSelectedPlatforms(prev => prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p]);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const handlePostNow = () => {
    showToast("Posted successfully!");
    setImagePreview(null);
    setSelectedPlatforms([]);
  };

  const handlePostNowFromPreview = () => {
    showToast("Published from history!");
    setPreviewPost(null);
    setIsEditingModal(false);
  };

  const handleSchedulePost = () => {
    showToast("Scheduled successfully!");
    setIsScheduling(false);
    setImagePreview(null);
    setSelectedPlatforms([]);
  };

  const handleSaveChanges = () => {
    if (!editedPost) return;
    setHistory(prev => prev.map(item => item.id === editedPost.id ? editedPost : item));
    setPreviewPost(editedPost);
    setIsEditingModal(false);
    showToast("Post updated successfully!");
  };

  const togglePlatformInModal = (p: string) => {
    if (!editedPost) return;
    const newPlatforms = editedPost.platforms.includes(p) 
      ? editedPost.platforms.filter(x => x !== p) 
      : [...editedPost.platforms, p];
    setEditedPost({ ...editedPost, platforms: newPlatforms });
  };

  const exportToExcel = () => {
    const headers = ["ID", "Image", "Platforms", "Content", "Hashtags", "Time", "Source", "Status"];
    const rows = history.map(item => [
      item.id,
      item.image,
      item.platforms.join(", "),
      `"${item.content.replace(/"/g, '""')}"`,
      item.hashtags,
      item.time,
      item.source,
      item.status
    ]);
    
    let csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "social_media_history.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // --- Sub-render Functions ---
  const renderManualPost = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className={theme.cards.container}>
        <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/30">
          <h4 className="font-bold text-slate-800">Media preview</h4>
          <p className="text-xs text-slate-400 mt-1">Real-time asset visualization</p>
        </div>
        <div className="p-6 md:p-10 flex flex-col items-center justify-center min-h-[300px] md:min-h-[400px]">
          {imagePreview ? (
            <div className="relative group w-full">
              <img src={imagePreview} className="w-full rounded-[1.5rem] md:rounded-[2rem] shadow-2xl object-cover max-h-[400px] md:max-h-[500px]" alt="Preview" />
              <button 
                onClick={() => setImagePreview(null)}
                className="absolute top-4 right-4 w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur rounded-full shadow-lg flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all"
              >
                <i className="fas fa-times text-lg md:text-xl"></i>
              </button>
            </div>
          ) : (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="w-full border-2 border-dashed border-slate-200 rounded-[1.5rem] md:rounded-[2rem] p-10 md:p-20 text-center hover:border-blue-500 hover:bg-blue-50/30 transition-all cursor-pointer group"
            >
              <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageChange} />
              <div className="w-16 h-16 md:w-20 md:h-20 bg-blue-50 text-blue-600 rounded-2xl md:rounded-3xl flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform">
                <i className="fas fa-cloud-arrow-up text-2xl md:text-3xl"></i>
              </div>
              <p className="font-bold text-slate-800 text-sm md:text-base">Click to upload image</p>
              <p className="text-[10px] md:text-xs text-slate-400 mt-2">Support: PNG, JPG, GIF (Max 10MB)</p>
            </div>
          )}
        </div>
      </div>

      <div className={theme.cards.container}>
        <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/30">
          <h4 className="font-bold text-slate-800">Post configuration</h4>
        </div>
        <div className="p-6 md:p-10 space-y-6 md:space-y-8">
          <div className="space-y-2 md:space-y-3">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Caption content</label>
            <textarea rows={4} className="w-full bg-slate-50 border border-slate-100 p-4 md:p-5 rounded-xl md:rounded-2xl text-[12px] md:text-sm focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none transition-all resize-none shadow-sm" placeholder="Write your content..." />
          </div>
          <div className="space-y-2 md:space-y-3">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Hashtags</label>
            <input type="text" className="w-full bg-slate-50 border border-slate-100 p-3 md:p-4 rounded-xl text-[12px] md:text-sm focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none shadow-sm" placeholder="#marketing #social" />
          </div>
          <div className="space-y-3 md:space-y-4">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Target platforms</label>
            <div className="flex flex-wrap gap-2 md:gap-4">
              {['facebook', 'instagram', 'twitter', 'linkedin'].map(p => (
                <button 
                  key={p} 
                  onClick={() => togglePlatform(p)}
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-lg md:rounded-xl flex items-center justify-center text-lg md:text-xl transition-all border ${selectedPlatforms.includes(p) ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-slate-50 border-slate-100 text-slate-400 hover:text-blue-500'}`}
                >
                  <i className={`fab fa-${p}`}></i>
                </button>
              ))}
            </div>
          </div>
          
          <div className="pt-4 md:pt-6 border-t border-slate-100 space-y-4 md:space-y-6">
            {!isScheduling ? (
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <button onClick={() => setIsScheduling(true)} className={theme.buttons.outline + " flex-1 text-xs md:text-sm py-2 md:py-3"}>
                  <i className="fas fa-calendar-alt mr-2"></i> Schedule
                </button>
                <button onClick={handlePostNow} className={theme.buttons.primary + " flex-1 text-xs md:text-sm py-2 md:py-3"}>
                  <i className="fas fa-paper-plane mr-2"></i> Post now
                </button>
              </div>
            ) : (
              <div className="space-y-4 md:space-y-6 animate-in slide-in-from-top-4 duration-300">
                <div className="p-4 md:p-6 bg-slate-50 rounded-xl md:rounded-2xl space-y-3 md:space-y-4 border border-slate-100">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest">Select date & time</label>
                    <button onClick={() => setIsScheduling(false)} className="text-[10px] md:text-xs text-rose-500 font-bold underline">Cancel</button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
                    <input type="date" className="p-2 md:p-3 rounded-lg md:rounded-xl border border-slate-200 outline-none text-[12px] md:text-sm focus:border-blue-500 transition-colors" />
                    <input type="time" className="p-2 md:p-3 rounded-lg md:rounded-xl border border-slate-200 outline-none text-[12px] md:text-sm focus:border-blue-500 transition-colors" />
                  </div>
                </div>
                <button onClick={handleSchedulePost} className={theme.buttons.secondary + " w-full text-xs md:text-sm py-2 md:py-3"}>
                  <i className="fas fa-clock mr-2"></i> Schedule post
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderCalendar = (title: string) => {
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const years = [2024, 2025, 2026];

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-10 animate-in fade-in duration-500">
        <div className="lg:col-span-8 bg-white p-4 md:p-8 rounded-[1.2rem] md:rounded-[1.5rem] border border-slate-200 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-8 gap-4">
            <h4 className="font-bold text-slate-800 text-sm md:text-base">{title}</h4>
            <div className="flex gap-2">
              <select 
                value={selectedMonth} 
                onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                className="bg-slate-50 border border-slate-200 rounded-lg px-2 md:px-3 py-1 md:py-1.5 text-[10px] md:text-xs font-bold focus:outline-none focus:border-blue-500"
              >
                {months.map((m, i) => <option key={m} value={i}>{m}</option>)}
              </select>
              <select 
                value={selectedYear} 
                onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                className="bg-slate-50 border border-slate-200 rounded-lg px-2 md:px-3 py-1 md:py-1.5 text-[10px] md:text-xs font-bold focus:outline-none focus:border-blue-500"
              >
                {years.map(y => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 md:gap-4 text-center">
            {['S','M','T','W','T','F','S'].map(d => <div key={d} className="text-[8px] md:text-[10px] font-black text-slate-400 uppercase">{d}</div>)}
            {Array.from({length: 31}).map((_, i) => (
              <div key={i} className={`p-2 md:p-4 rounded-lg md:rounded-xl text-[10px] md:text-sm font-bold border transition-all cursor-pointer ${i === 20 ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'hover:bg-slate-50 border-transparent'}`}>
                {i + 1}
                {(i === 21 || i === 25) && <div className="w-1 md:w-1.5 h-1 md:h-1.5 bg-blue-400 rounded-full mx-auto mt-0.5 md:mt-1"></div>}
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-4 space-y-4 md:space-y-6">
          <h4 className="font-bold text-slate-800 px-2 uppercase text-[8px] md:text-[10px] tracking-widest text-slate-400">Queue for selected date</h4>
          {history.filter(h => h.status === 'Scheduled').map(post => (
            <div 
              key={post.id} 
              onClick={() => { setPreviewPost(post); setIsEditingModal(false); }}
              className="bg-white p-4 md:p-5 rounded-xl md:rounded-2xl border border-slate-200 flex items-center gap-3 md:gap-4 group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer relative"
            >
              <img src={post.image} className="w-12 h-12 md:w-16 md:h-16 rounded-lg md:rounded-xl object-cover shadow-sm shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs md:text-sm font-bold text-slate-800 truncate">{post.content}</p>
                <div className="flex gap-1 md:gap-2 mt-1 md:mt-2">
                  {post.platforms.map(p => <i key={p} className={`fab fa-${p} text-[8px] md:text-xs text-slate-400`}></i>)}
                </div>
                <p className="text-[8px] md:text-[10px] text-slate-400 mt-0.5 md:mt-1 font-bold">{post.time}</p>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); setHistory(history.filter(h => h.id !== post.id)); }}
                className="w-8 h-8 md:w-10 md:h-10 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg md:rounded-xl transition-all shrink-0"
              >
                <i className="fas fa-trash-can text-xs md:text-base"></i>
              </button>
            </div>
          ))}
          {history.filter(h => h.status === 'Scheduled').length === 0 && (
            <div className="p-8 text-center bg-slate-50 border border-slate-100 border-dashed rounded-3xl">
              <i className="fas fa-calendar-xmark text-slate-200 text-3xl mb-3"></i>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No scheduled posts</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderAIGenerator = () => (
    <div className="max-w-4xl mx-auto space-y-6 md:space-y-10">
      <div className={theme.cards.container + " p-6 md:p-12"}>
        <div className="text-center mb-6 md:mb-10">
          <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-600 text-white rounded-xl md:rounded-2xl flex items-center justify-center mx-auto mb-4 md:mb-6 text-xl md:text-2xl shadow-xl shadow-blue-500/20"><i className="fas fa-wand-magic-sparkles"></i></div>
          <h3 className="text-xl md:text-2xl font-black text-slate-800 uppercase tracking-tight">AI Content suite</h3>
          <p className="text-slate-400 text-[10px] md:text-sm mt-2">Automate your visual & textual storytelling</p>
        </div>
        <div className="space-y-6 md:space-y-8">
          <div className="space-y-2 md:space-y-3">
            <label className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest ml-2">Creative prompt</label>
            <textarea rows={3} className="w-full bg-slate-50 border border-slate-100 p-4 md:p-6 rounded-[1.5rem] md:rounded-[2rem] text-[12px] md:text-sm focus:ring-4 focus:ring-blue-500/10 focus:bg-white outline-none transition-all resize-none shadow-sm" placeholder="Describe the scene..." />
          </div>
          <div className="space-y-2 md:space-y-3">
            <label className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-widest ml-2">Target platforms</label>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 md:gap-4">
              {['facebook', 'instagram', 'twitter', 'linkedin'].map(p => (
                <button key={p} onClick={() => togglePlatform(p)} className={`flex-1 py-2 md:py-4 rounded-lg md:rounded-xl border transition-all flex items-center justify-center gap-2 md:gap-3 font-bold text-[9px] md:text-xs uppercase ${selectedPlatforms.includes(p) ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>
                  <i className={`fab fa-${p}`}></i> <span className="hidden sm:inline">{p}</span>
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => showToast("AI generation initiated...")} className={theme.buttons.secondary + " w-full py-4 md:py-6 text-sm md:text-base"}>Generate asset</button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 animate-in zoom-in-95 duration-700">
        <div className="rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl border-4 md:border-8 border-white group relative">
          <img src="https://picsum.photos/600/600" className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-110" alt="Generated" />
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="bg-white/90 px-4 md:px-6 py-1.5 md:py-2 rounded-full text-[10px] md:text-xs font-bold shadow-xl">AI output preview</span>
          </div>
        </div>
        <div className="flex flex-col justify-center space-y-4 md:space-y-6">
          <div className="bg-white p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-slate-200 shadow-sm">
            <h5 className="font-black text-[9px] md:text-[10px] text-slate-400 uppercase tracking-[0.2em] mb-3 md:mb-4">AI optimized caption</h5>
            <p className="text-[12px] md:text-sm text-slate-700 leading-relaxed font-medium">Transforming business logic into digital art. Experience the power of AI-driven marketing with our latest platform update. 🚀✨</p>
            <p className="text-blue-500 text-[10px] md:text-xs mt-3 md:mt-4 font-bold">#innovation #aiMarketing #digitalFuture</p>
          </div>
          <button onClick={() => { showToast("Synced to AI calendar!"); }} className={theme.buttons.primary + " py-4 md:py-6 text-sm md:text-base"}>Add to content calendar</button>
        </div>
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className={theme.cards.container}>
      <div className="p-6 md:p-8 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <h4 className="font-bold text-slate-800 text-sm md:text-base">Publishing archive</h4>
        <button onClick={exportToExcel} className={theme.buttons.outline + " !py-2 !px-4 text-xs w-full sm:w-auto"}>
          <i className="fas fa-file-excel mr-2 text-emerald-600"></i> Export
        </button>
      </div>
      <div className="overflow-x-auto scrollbar-hide">
        <table className="w-full text-[11px] md:text-sm text-left">
          <thead className="bg-slate-50 text-[9px] md:text-[10px] font-black uppercase text-slate-400 tracking-widest">
            <tr>
              <th className="px-6 md:px-8 py-4 md:py-5">Asset</th>
              <th className="px-6 md:px-8 py-4 md:py-5">Target</th>
              <th className="px-6 md:px-8 py-4 md:py-5">Summary (Snippet)</th>
              <th className="px-6 md:px-8 py-4 md:py-5">Tags</th>
              <th className="px-6 md:px-8 py-4 md:py-5 text-center">Origin</th>
              <th className="px-6 md:px-8 py-4 md:py-5 text-center">Lifecycle</th>
              <th className="px-6 md:px-8 py-4 md:py-5 text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {history.map(item => (
              <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 md:px-8 py-3 md:py-4"><img src={item.image} className="w-8 h-8 md:w-10 md:h-10 rounded-lg object-cover border border-slate-200 shadow-sm" /></td>
                <td className="px-6 md:px-8 py-3 md:py-4">
                  <div className="flex gap-1 md:gap-2">
                    {item.platforms.map(p => <i key={p} className={`fab fa-${p} text-slate-400 text-[10px] md:text-xs`}></i>)}
                  </div>
                </td>
                <td className="px-6 md:px-8 py-3 md:py-4 font-medium text-slate-700 max-w-[200px]">
                  <p className="truncate text-[11px] leading-tight" title={item.content}>{item.content}</p>
                </td>
                <td className="px-6 md:px-8 py-3 md:py-4 text-[9px] md:text-[11px] text-blue-500 font-bold whitespace-nowrap">{item.hashtags.split(' ')[0]}...</td>
                <td className="px-6 md:px-8 py-3 md:py-4 text-center"><span className="px-1.5 md:px-2 py-0.5 md:py-1 bg-slate-100 rounded text-[8px] md:text-[10px] font-bold uppercase">{item.source}</span></td>
                <td className="px-6 md:px-8 py-3 md:py-4 text-center">
                  <span className={`px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[8px] md:text-[10px] font-black uppercase whitespace-nowrap ${item.status === 'Published' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'}`}>
                    {item.status}
                  </span>
                </td>
                <td className="px-6 md:px-8 py-3 md:py-4 text-center">
                  <button onClick={() => { setPreviewPost(item); setIsEditingModal(false); }} className="w-7 h-7 md:w-8 md:h-8 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors">
                    <i className="fas fa-expand-alt text-xs md:text-sm"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderConfiguration = () => (
    <div className="space-y-6 md:space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-12 h-12 md:w-16 md:h-16 bg-blue-100 text-blue-600 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center text-xl md:text-2xl shadow-inner shadow-blue-500/10">
          <i className="fas fa-sliders"></i>
        </div>
        <div>
          <h3 className="text-xl md:text-3xl font-black text-slate-900 tracking-tight">Social Connectivity Hub</h3>
          <p className="text-slate-400 font-bold uppercase text-[8px] md:text-[10px] tracking-[0.3em] mt-2">Manage Platform APIs & Master Keys</p>
        </div>
      </div>
      
      <div className={theme.cards.container + " !border-0 !shadow-2xl overflow-visible"}>
        {/* Horizontal Tab Navigation */}
        <div className="p-2 md:p-3 bg-slate-100/50 backdrop-blur-sm border-b border-slate-100 flex justify-center gap-1 md:gap-2 overflow-x-auto scrollbar-hide">
          {[
            { id: 'facebook', label: 'FB', icon: 'fa-facebook', color: 'blue' },
            { id: 'instagram', label: 'IG', icon: 'fa-instagram', color: 'rose' },
            { id: 'twitter', label: 'X', icon: 'fa-x-twitter', color: 'slate' },
            { id: 'linkedin', label: 'IN', icon: 'fa-linkedin', color: 'indigo' },
            { id: 'api-keys', label: 'Keys', icon: 'fa-microchip', color: 'amber' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setConfigView(tab.id)}
              className={`flex items-center gap-2 md:gap-3 px-4 md:px-6 py-3 md:py-4 rounded-xl md:rounded-2xl font-bold text-[9px] md:text-[11px] uppercase tracking-widest transition-all duration-300 relative group shrink-0 ${
                configView === tab.id 
                ? 'bg-white text-slate-900 shadow-lg shadow-slate-200/50 translate-y-[-2px]' 
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-200/40'
              }`}
            >
              <i className={`fab ${tab.icon} ${configView === tab.id ? 'text-blue-600' : 'text-slate-300 group-hover:text-slate-500'}`}></i>
              <span className="hidden sm:inline">{tab.label === 'FB' ? 'Facebook' : tab.label === 'IG' ? 'Instagram' : tab.label === 'X' ? 'Twitter' : tab.label === 'IN' ? 'LinkedIn' : 'API Keys'}</span>
              <span className="sm:hidden">{tab.label}</span>
              {configView === tab.id && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-blue-600 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.5)]"></span>
              )}
            </button>
          ))}
        </div>

        <div className="p-6 md:p-10 lg:p-14">
          {configView === 'facebook' && (
            <div className="space-y-6 md:space-y-10 animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6 bg-blue-50/40 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-blue-100/50">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white text-blue-600 rounded-xl md:rounded-2xl flex items-center justify-center text-2xl md:text-3xl shadow-sm shrink-0 border border-blue-100">
                  <i className="fab fa-facebook"></i>
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg md:text-xl font-bold text-slate-800">Facebook Meta Setup Instructions</h4>
                  <ul className="text-xs md:text-sm text-slate-500 leading-relaxed font-medium list-decimal ml-4 space-y-1">
                    <li>Create a 'Business' App on <a href="https://developers.facebook.com" target="_blank" className="text-blue-600 underline">Meta for Developers</a>.</li>
                    <li>Add 'Facebook Login for Business' product to your app.</li>
                    <li>Obtain your <b>Page ID</b> from your Facebook Page's 'About' or 'Page Settings' section.</li>
                    <li>Generate a <b>Permanent Page Access Token</b> using the Graph API Explorer.</li>
                    <li>Ensure you have <code>pages_manage_posts</code> and <code>pages_read_engagement</code> permissions.</li>
                  </ul>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Page ID</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-100 px-4 md:px-6 py-4 md:py-5 rounded-xl md:rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-slate-800 shadow-sm" value={config.social.facebook.pageId} onChange={(e) => setConfig({...config, social: {...config.social, facebook: {...config.social.facebook, pageId: e.target.value}}})} />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Page Access Token</label>
                  <input type="password" placeholder="EAA..." className="w-full bg-slate-50 border border-slate-100 px-4 md:px-6 py-4 md:py-5 rounded-xl md:rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-slate-800 shadow-sm" value={config.social.facebook.accessToken} onChange={(e) => setConfig({...config, social: {...config.social, facebook: {...config.social.facebook, accessToken: e.target.value}}})} />
                </div>
              </div>
            </div>
          )}

          {configView === 'instagram' && (
            <div className="space-y-6 md:space-y-10 animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6 bg-rose-50/40 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-rose-100/50">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white text-rose-500 rounded-xl md:rounded-2xl flex items-center justify-center text-2xl md:text-3xl shadow-sm shrink-0 border border-rose-100">
                  <i className="fab fa-instagram"></i>
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg md:text-xl font-bold text-slate-800">Instagram Professional Setup Instructions</h4>
                  <ul className="text-xs md:text-sm text-slate-500 leading-relaxed font-medium list-decimal ml-4 space-y-1">
                    <li>Convert your Instagram to a <b>Business</b> or <b>Creator</b> account.</li>
                    <li>Link your Instagram Professional account to a <b>Facebook Page</b> you manage.</li>
                    <li>Use the Meta Developer App to find your <b>Instagram Business Account ID</b>.</li>
                    <li>Generate a User Access Token with <code>instagram_basic</code> and <code>instagram_content_publish</code> permissions.</li>
                  </ul>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Business Account ID</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-100 px-4 md:px-6 py-4 md:py-5 rounded-xl md:rounded-2xl outline-none focus:ring-4 focus:ring-rose-500/10 font-bold" value={config.social.instagram.businessId} onChange={(e) => setConfig({...config, social: {...config.social, instagram: {...config.social.instagram, businessId: e.target.value}}})} />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">FB Access Token</label>
                  <input type="password" placeholder="EAA..." className="w-full bg-slate-50 border border-slate-100 px-4 md:px-6 py-4 md:py-5 rounded-xl md:rounded-2xl outline-none focus:ring-4 focus:ring-rose-500/10 font-bold" value={config.social.instagram.fbAccessToken} onChange={(e) => setConfig({...config, social: {...config.social, instagram: {...config.social.instagram, fbAccessToken: e.target.value}}})} />
                </div>
              </div>
            </div>
          )}

          {configView === 'twitter' && (
            <div className="space-y-6 md:space-y-10 animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6 bg-slate-900 text-white p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem]">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white/10 text-white rounded-xl md:rounded-2xl flex items-center justify-center text-2xl md:text-3xl shadow-sm shrink-0 border border-white/10">
                  <i className="fab fa-x-twitter"></i>
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg md:text-xl font-bold">X (Twitter) API Setup Instructions</h4>
                  <ul className="text-xs md:text-sm text-slate-400 leading-relaxed font-medium list-decimal ml-4 space-y-1">
                    <li>Go to the <a href="https://developer.twitter.com" target="_blank" className="text-blue-400 underline">X Developer Portal</a> and create a Project.</li>
                    <li>In your App Settings, enable <b>OAuth 1.0a</b> authentication.</li>
                    <li>Set your App permissions to <b>'Read and write'</b>.</li>
                    <li>Generate your <b>Consumer Keys</b> (API Key & Secret) and <b>Authentication Tokens</b> (Access Token & Secret).</li>
                  </ul>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                <div className="space-y-1"><label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">API Key</label><input type="password" value={config.social.twitter.apiKey} onChange={(e) => setConfig({...config, social: {...config.social, twitter: {...config.social.twitter, apiKey: e.target.value}}})} className="w-full bg-slate-50 border border-slate-100 p-4 md:p-5 rounded-xl md:rounded-2xl outline-none font-bold" /></div>
                <div className="space-y-1"><label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">API Secret</label><input type="password" value={config.social.twitter.apiSecret} onChange={(e) => setConfig({...config, social: {...config.social, twitter: {...config.social.twitter, apiSecret: e.target.value}}})} className="w-full bg-slate-50 border border-slate-100 p-4 md:p-5 rounded-xl md:rounded-2xl outline-none font-bold" /></div>
                <div className="space-y-1"><label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Token</label><input type="password" value={config.social.twitter.accessToken} onChange={(e) => setConfig({...config, social: {...config.social, twitter: {...config.social.twitter, accessToken: e.target.value}}})} className="w-full bg-slate-50 border border-slate-100 p-4 md:p-5 rounded-xl md:rounded-2xl outline-none font-bold" /></div>
                <div className="space-y-1"><label className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Token Secret</label><input type="password" value={config.social.twitter.accessSecret} onChange={(e) => setConfig({...config, social: {...config.social, twitter: {...config.social.twitter, accessSecret: e.target.value}}})} className="w-full bg-slate-50 border border-slate-100 p-4 md:p-5 rounded-xl md:rounded-2xl outline-none font-bold" /></div>
              </div>
            </div>
          )}

          {configView === 'linkedin' && (
            <div className="space-y-6 md:space-y-10 animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6 bg-indigo-50/40 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-indigo-100/50">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white text-indigo-700 rounded-xl md:rounded-2xl flex items-center justify-center text-2xl md:text-3xl shadow-sm shrink-0 border border-indigo-100">
                  <i className="fab fa-linkedin-in"></i>
                </div>
                <div className="space-y-2">
                  <h4 className="text-lg md:text-xl font-bold text-slate-800">LinkedIn Developer Instructions</h4>
                  <ul className="text-xs md:text-sm text-slate-500 leading-relaxed font-medium list-decimal ml-4 space-y-1">
                    <li>Create an App on <a href="https://www.linkedin.com/developers/" target="_blank" className="text-indigo-600 underline">LinkedIn Developers</a>.</li>
                    <li>Add the <b>'Share on LinkedIn'</b> product to your app.</li>
                    <li>Complete the OAuth 2.0 flow to obtain your <b>Access Token</b>.</li>
                    <li>Your <b>Author URN</b> is your unique identifier (e.g., <code>urn:li:person:XyZ123</code>).</li>
                  </ul>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Access Token</label>
                  <input type="password" value={config.social.linkedin.accessToken} onChange={(e) => setConfig({...config, social: {...config.social, linkedin: {...config.social.linkedin, accessToken: e.target.value}}})} className="w-full bg-slate-50 border border-slate-100 p-4 md:p-5 rounded-xl md:rounded-2xl outline-none font-bold" />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Author URN</label>
                  <input type="text" value={config.social.linkedin.authorUrn} onChange={(e) => setConfig({...config, social: {...config.social, linkedin: {...config.social.linkedin, authorUrn: e.target.value}}})} className="w-full bg-slate-50 border border-slate-100 p-4 md:p-5 rounded-xl md:rounded-2xl outline-none font-bold" placeholder="urn:li:person:..." />
                </div>
              </div>
            </div>
          )}

          {configView === 'api-keys' && (
            <div className="space-y-6 md:space-y-10 animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center gap-4 md:gap-5">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-indigo-600/10 text-indigo-600 rounded-xl md:rounded-2xl flex items-center justify-center text-2xl md:text-3xl shadow-inner"><i className="fas fa-microchip"></i></div>
                <div>
                  <h4 className="text-lg md:text-xl font-bold text-slate-900">Intelligence Engine Instructions</h4>
                  <p className="text-xs text-slate-500 font-medium">Configure your AI model keys for content generation and automated research.</p>
                </div>
              </div>
              <div className="space-y-4 md:space-y-6">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                   <p className="text-xs text-slate-500 font-medium">
                    <b>Gemini:</b> Obtain from Google AI Studio. Used for text captions and logic.<br/>
                    <b>OpenAI:</b> Obtain from OpenAI Platform. Used for high-quality image generation.<br/>
                    <b>Tavily:</b> Obtain from Tavily AI. Used for real-time web research.
                   </p>
                </div>
                {['Gemini', 'OpenAI', 'Tavily'].map((key) => (
                  <div key={key} className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-8 group">
                    <div className="w-10 h-10 md:w-14 md:h-14 bg-white border border-slate-100 text-blue-600 rounded-xl md:rounded-2xl flex items-center justify-center text-lg md:text-xl shadow-sm transition-all group-hover:scale-110 shrink-0">
                      <i className={`fas ${key === 'Gemini' ? 'fa-brain' : key === 'OpenAI' ? 'fa-image' : 'fa-search'}`}></i>
                    </div>
                    <div className="flex-1 w-full space-y-1 md:space-y-2">
                      <label className="text-[9px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest">{key} API Key</label>
                      <input 
                        type="password" 
                        value={key === 'Gemini' ? config.social.apiKeys.gemini : key === 'OpenAI' ? config.social.apiKeys.openai : config.social.apiKeys.tavily} 
                        onChange={(e) => {
                          const val = e.target.value;
                          const apiKeys = { ...config.social.apiKeys };
                          if (key === 'Gemini') apiKeys.gemini = val;
                          else if (key === 'OpenAI') apiKeys.openai = val;
                          else apiKeys.tavily = val;
                          setConfig({ ...config, social: { ...config.social, apiKeys } });
                        }} 
                        className="w-full bg-slate-50 border border-slate-200 p-3 md:p-5 rounded-xl md:rounded-2xl outline-none font-bold text-xs md:text-sm" 
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 md:mt-16 pt-8 md:pt-12 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6 md:gap-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-50 border border-slate-100 text-blue-500 rounded-xl flex items-center justify-center text-lg md:text-xl">
                <i className="fas fa-key"></i>
              </div>
              <div>
                <p className="text-xs md:text-sm font-bold text-slate-800 uppercase tracking-tight">Active Encryption</p>
                <p className="text-[8px] md:text-[10px] text-slate-400 font-bold tracking-widest uppercase">Params are safely committed</p>
              </div>
            </div>
            <button onClick={() => showToast("Hub updated")} className={theme.buttons.primary + " w-full sm:w-auto !py-4 md:!py-5 !px-8 md:!px-16 text-sm md:text-base shadow-2xl"}>
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-[1600px] mx-auto relative pb-6 md:pb-10 px-0">
      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed top-24 right-4 md:right-10 z-[100] animate-in slide-in-from-right-10 duration-500 max-w-[calc(100vw-32px)]">
          <div className="bg-slate-900 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl shadow-2xl flex items-center gap-3 md:gap-4 border border-white/10 backdrop-blur-md">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-emerald-500 rounded-full flex items-center justify-center text-[10px] md:text-xs"><i className="fas fa-check"></i></div>
            <p className="text-[10px] md:text-sm font-bold uppercase tracking-widest truncate">{toast.message}</p>
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {previewPost && (
        <div className={theme.modal.overlay}>
          <div className={theme.modal.content + " !max-w-4xl mx-4"}>
            <div className="p-6 md:p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-lg md:text-xl shadow-lg shadow-blue-500/20"><i className="fas fa-search"></i></div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold uppercase tracking-tight">{isEditingModal ? 'Edit Asset Data' : 'Post Inspection'}</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Archive ID: {previewPost.id}</p>
                </div>
              </div>
              <button onClick={() => { setPreviewPost(null); setIsEditingModal(false); }} className="w-10 h-10 rounded-xl hover:bg-rose-50 text-slate-300 hover:text-rose-500 transition-all flex items-center justify-center"><i className="fas fa-times text-xl"></i></button>
            </div>
            
            <div className="p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 overflow-y-auto max-h-[80vh] custom-scrollbar">
              <div className="space-y-4">
                <div className="rounded-2xl md:rounded-[2rem] overflow-hidden border-4 border-slate-50 shadow-xl group relative">
                  <img src={previewPost.image} className="w-full aspect-square object-cover" alt="Post content" />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-lg ${previewPost.status === 'Published' ? 'bg-emerald-500 text-white' : 'bg-blue-500 text-white'}`}>
                      {previewPost.status}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {isEditingModal ? (
                    ['facebook', 'instagram', 'twitter', 'linkedin'].map(p => (
                      <button 
                        key={p} 
                        onClick={() => togglePlatformInModal(p)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase border transition-all ${editedPost?.platforms.includes(p) ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-slate-50 border-slate-200 text-slate-400'}`}
                      >
                        <i className={`fab fa-${p}`}></i>
                        <span>{p}</span>
                      </button>
                    ))
                  ) : (
                    previewPost.platforms.map(p => (
                      <div key={p} className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg text-[10px] font-bold text-slate-600 uppercase border border-slate-200">
                        <i className={`fab fa-${p}`}></i>
                        <span>{p}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="space-y-6 md:space-y-8 flex flex-col">
                <div className="space-y-4">
                  <div>
                    <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Content Caption</p>
                    {isEditingModal && editedPost ? (
                      <textarea 
                        rows={6}
                        value={editedPost.content}
                        onChange={(e) => setEditedPost({...editedPost, content: e.target.value})}
                        className="w-full bg-slate-50 border border-blue-200 p-4 rounded-2xl text-xs md:text-sm focus:ring-4 focus:ring-blue-500/10 outline-none resize-none"
                      />
                    ) : (
                      <div className="p-5 bg-slate-50 border border-slate-100 rounded-2xl italic text-slate-700 text-xs md:text-sm leading-relaxed max-h-[200px] overflow-y-auto custom-scrollbar">
                        "{previewPost.content}"
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-[9px] md:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Social Tags</p>
                    {isEditingModal && editedPost ? (
                      <input 
                        type="text"
                        value={editedPost.hashtags}
                        onChange={(e) => setEditedPost({...editedPost, hashtags: e.target.value})}
                        className="w-full bg-slate-50 border border-blue-200 p-3 rounded-xl text-[10px] md:text-xs font-bold outline-none"
                      />
                    ) : (
                      <p className="text-[10px] md:text-xs text-blue-600 font-black tracking-tight">{previewPost.hashtags}</p>
                    )}
                  </div>
                </div>

                <div className="mt-auto pt-6 border-t border-slate-100 grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Source Origin</p>
                    <div className="flex items-center gap-2 text-slate-600">
                      <i className={`fas ${previewPost.source === 'AI' ? 'fa-robot text-blue-500' : 'fa-user text-emerald-500'} text-xs`}></i>
                      <span className="text-[10px] font-bold uppercase">{previewPost.source} Dispatch</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Process Time</p>
                    {isEditingModal && editedPost ? (
                      <input 
                        type="text"
                        value={editedPost.time}
                        onChange={(e) => setEditedPost({...editedPost, time: e.target.value})}
                        className="w-full bg-transparent border-none p-0 text-[10px] font-bold text-slate-600 outline-none"
                      />
                    ) : (
                      <div className="flex items-center gap-2 text-slate-600">
                        <i className="fas fa-calendar-check text-xs text-slate-400"></i>
                        <span className="text-[10px] font-bold">{previewPost.time}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 md:gap-4 mt-6">
                  {isEditingModal ? (
                    <>
                      <button onClick={() => setIsEditingModal(false)} className={theme.buttons.outline + " flex-1 py-3 text-xs md:text-sm"}>Discard</button>
                      <button onClick={handleSaveChanges} className={theme.buttons.secondary + " flex-[2] py-3 text-xs md:text-sm"}>
                        <i className="fas fa-save mr-2"></i> Save Changes
                      </button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => setPreviewPost(null)} className={theme.buttons.outline + " flex-1 py-3 text-xs md:text-sm"}>Close</button>
                      <button onClick={() => { setIsEditingModal(true); setEditedPost(previewPost); }} className={theme.buttons.secondary + " flex-1 py-3 text-xs md:text-sm"}>
                        <i className="fas fa-edit mr-2"></i> Edit Post
                      </button>
                      <button onClick={handlePostNowFromPreview} className={theme.buttons.primary + " flex-1 py-3 text-xs md:text-sm"}>
                        <i className="fas fa-redo mr-2"></i> Repost Now
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {subModule === 'manual-post' && renderManualPost()}
      {subModule === 'scheduled-post' && renderCalendar("Scheduled dispatches")}
      {subModule === 'ai-generator' && renderAIGenerator()}
      {subModule === 'ai-calendar' && renderCalendar("AI content calendar")}
      {subModule === 'history' && renderHistory()}
      {subModule === 'config' && renderConfiguration()}
    </div>
  );
};

export default SocialMediaMarketing;
