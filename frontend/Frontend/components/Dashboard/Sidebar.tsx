
import React, { useState } from 'react';
import { ConfigState, ModuleType } from '../../types';

interface Props {
  config: ConfigState;
  setConfig: React.Dispatch<React.SetStateAction<ConfigState>>;
  activeModule: ModuleType;
  setActiveModule: (module: ModuleType) => void;
  activeSubModule?: string;
  setActiveSubModule?: (sub: string) => void;
}

const Sidebar: React.FC<Props> = ({ config, setConfig, activeModule, setActiveModule, activeSubModule, setActiveSubModule }) => {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  const handleModuleClick = (mod: ModuleType) => {
    setActiveModule(mod);
    if (mod === 'social-media' && setActiveSubModule) {
      setActiveSubModule('manual-post');
      setOpenSection('social-post');
    } else if (mod === 'whatsapp' && setActiveSubModule) {
      setActiveSubModule('database-view');
      setOpenSection(null); 
    } else if (mod === 'ocr' && setActiveSubModule) {
      setActiveSubModule('image-to-excel');
      setOpenSection(null);
    } else if (mod === 'email-marketing' && setActiveSubModule) {
      setActiveSubModule('email-dashboard');
      setOpenSection('email-mgmt');
    } else {
      setOpenSection(null);
    }
  };

  return (
    <div className="w-80 bg-[#0f172a] h-screen text-white flex flex-col shrink-0 overflow-y-auto shadow-2xl border-r border-white/5 relative z-30 scrollbar-hide">
      <div className="p-6 md:p-8 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <i className="fas fa-rocket text-white text-sm md:text-base"></i>
          </div>
          <h1 className="text-lg md:text-xl font-bold tracking-tight">
            YAKKAY <span className="text-blue-500">AI</span>
          </h1>
        </div>
        <p className="text-[8px] md:text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-3 md:mt-4">Enterprise Marketing</p>
      </div>

      <div className="flex-1 p-4 md:p-6 space-y-2 md:space-y-3">
        {/* Email Marketing Section */}
        <div className="space-y-1">
          <button 
            onClick={() => handleModuleClick('email-marketing')}
            className={`w-full flex items-center px-4 py-2.5 md:py-3 rounded-xl transition-all border ${activeModule === 'email-marketing' ? 'bg-indigo-600/10 border-indigo-500/50 text-white' : 'text-slate-400 bg-transparent border-transparent hover:bg-white/5 hover:text-slate-100'}`}
          >
            <i className="fas fa-envelope mr-3 text-base md:text-lg"></i>
            <span className="font-semibold text-xs md:text-sm">Email Marketing</span>
          </button>
          
          {activeModule === 'email-marketing' && (
            <div className="ml-3 md:ml-4 space-y-1 border-l border-white/10 pl-3 md:pl-4 py-1 md:py-2 animate-in fade-in slide-in-from-top-2">
              <button onClick={() => setActiveSubModule?.('email-dashboard')} className={`w-full text-left p-2 text-[10px] md:text-xs rounded-lg ${activeSubModule === 'email-dashboard' ? 'bg-white/10 text-indigo-400' : 'text-slate-400 hover:text-white'}`}>Dashboard</button>
              <button onClick={() => setActiveSubModule?.('email-compose')} className={`w-full text-left p-2 text-[10px] md:text-xs rounded-lg ${activeSubModule === 'email-compose' ? 'bg-white/10 text-indigo-400' : 'text-slate-400 hover:text-white'}`}>Compose</button>
              <button onClick={() => setActiveSubModule?.('email-recipients')} className={`w-full text-left p-2 text-[10px] md:text-xs rounded-lg ${activeSubModule === 'email-recipients' ? 'bg-white/10 text-indigo-400' : 'text-slate-400 hover:text-white'}`}>Recipients</button>
              <button onClick={() => setActiveSubModule?.('email-config')} className={`w-full text-left p-2 text-[10px] md:text-xs rounded-lg ${activeSubModule === 'email-config' ? 'bg-white/10 text-indigo-400' : 'text-slate-400 hover:text-white'}`}>Configuration</button>
            </div>
          )}
        </div>

        {/* Social Media Marketing Section */}
        <div className="space-y-1">
          <button 
            onClick={() => handleModuleClick('social-media')}
            className={`w-full flex items-center px-4 py-2.5 md:py-3 rounded-xl transition-all border ${activeModule === 'social-media' ? 'bg-blue-600/10 border-blue-500/50 text-white' : 'text-slate-400 bg-transparent border-transparent hover:bg-white/5 hover:text-slate-100'}`}
          >
            <i className="fas fa-share-nodes mr-3 text-base md:text-lg"></i>
            <span className="font-semibold text-xs md:text-sm">Social Marketing</span>
          </button>
          
          {activeModule === 'social-media' && (
            <div className="ml-3 md:ml-4 space-y-1 border-l border-white/10 pl-3 md:pl-4 py-1 md:py-2 animate-in fade-in slide-in-from-top-2">
              <div>
                <button onClick={() => toggleSection('social-post')} className="w-full flex items-center justify-between p-2 text-[10px] md:text-xs text-slate-400 hover:text-white transition-colors">
                  <span>Post Management</span>
                  <i className={`fas fa-chevron-down text-[8px] md:text-[10px] transition-transform ${openSection === 'social-post' ? 'rotate-180' : ''}`}></i>
                </button>
                {openSection === 'social-post' && (
                  <div className="ml-2 space-y-1 mt-1">
                    <button onClick={() => setActiveSubModule?.('manual-post')} className={`w-full text-left p-2 text-[10px] md:text-[11px] rounded-lg ${activeSubModule === 'manual-post' ? 'bg-white/10 text-blue-400' : 'text-slate-500 hover:text-white'}`}>Manual Post</button>
                    <button onClick={() => setActiveSubModule?.('scheduled-post')} className={`w-full text-left p-2 text-[10px] md:text-[11px] rounded-lg ${activeSubModule === 'scheduled-post' ? 'bg-white/10 text-blue-400' : 'text-slate-500 hover:text-white'}`}>Scheduled Post</button>
                  </div>
                )}
              </div>
              <div>
                <button onClick={() => toggleSection('social-ai')} className="w-full flex items-center justify-between p-2 text-[10px] md:text-xs text-slate-400 hover:text-white transition-colors">
                  <span>AI Image</span>
                  <i className={`fas fa-chevron-down text-[8px] md:text-[10px] transition-transform ${openSection === 'social-ai' ? 'rotate-180' : ''}`}></i>
                </button>
                {openSection === 'social-ai' && (
                  <div className="ml-2 space-y-1 mt-1">
                    <button onClick={() => setActiveSubModule?.('ai-generator')} className={`w-full text-left p-2 text-[10px] md:text-[11px] rounded-lg ${activeSubModule === 'ai-generator' ? 'bg-white/10 text-blue-400' : 'text-slate-500 hover:text-white'}`}>Generator</button>
                    <button onClick={() => setActiveSubModule?.('ai-calendar')} className={`w-full text-left p-2 text-[10px] md:text-[11px] rounded-lg ${activeSubModule === 'ai-calendar' ? 'bg-white/10 text-blue-400' : 'text-slate-500 hover:text-white'}`}>Calendar</button>
                  </div>
                )}
              </div>
              <button onClick={() => setActiveSubModule?.('history')} className={`w-full text-left p-2 text-[10px] md:text-xs rounded-lg ${activeSubModule === 'history' ? 'bg-white/10 text-blue-400' : 'text-slate-400 hover:text-white'}`}>History</button>
              <button onClick={() => setActiveSubModule?.('config')} className={`w-full text-left p-2 text-[10px] md:text-xs rounded-lg ${activeSubModule === 'config' ? 'bg-white/10 text-blue-400' : 'text-slate-400 hover:text-white'}`}>Configuration</button>
            </div>
          )}
        </div>

        {/* WhatsApp Marketing Section */}
        <div className="space-y-1">
          <button 
            onClick={() => handleModuleClick('whatsapp')}
            className={`w-full flex items-center px-4 py-2.5 md:py-3 rounded-xl transition-all border ${activeModule === 'whatsapp' ? 'bg-emerald-600/10 border-emerald-500/50 text-white' : 'text-slate-400 bg-transparent border-transparent hover:bg-white/5 hover:text-slate-100'}`}
          >
            <i className="fab fa-whatsapp mr-3 text-base md:text-lg"></i>
            <span className="font-semibold text-xs md:text-sm">WhatsApp</span>
          </button>
          
          {activeModule === 'whatsapp' && (
            <div className="ml-3 md:ml-4 space-y-1 border-l border-white/10 pl-3 md:pl-4 py-1 md:py-2 animate-in fade-in slide-in-from-top-2">
              <button onClick={() => setActiveSubModule?.('database-view')} className={`w-full text-left p-2 text-[10px] md:text-xs rounded-lg ${activeSubModule === 'database-view' ? 'bg-white/10 text-emerald-400' : 'text-slate-400 hover:text-white'}`}>Database View</button>
              <button onClick={() => setActiveSubModule?.('integrations')} className={`w-full text-left p-2 text-[10px] md:text-xs rounded-lg ${activeSubModule === 'integrations' ? 'bg-white/10 text-emerald-400' : 'text-slate-400 hover:text-white'}`}>System Hub</button>
            </div>
          )}
        </div>

        {/* OCR Convertor Section */}
        <div className="space-y-1">
          <button 
            onClick={() => handleModuleClick('ocr')}
            className={`w-full flex items-center px-4 py-2.5 md:py-3 rounded-xl transition-all border ${activeModule === 'ocr' ? 'bg-blue-600/10 border-blue-500/50 text-white' : 'text-slate-400 bg-transparent border-transparent hover:bg-white/5 hover:text-slate-100'}`}
          >
            <i className="fas fa-file-invoice mr-3 text-base md:text-lg"></i>
            <span className="font-semibold text-xs md:text-sm">OCR Convertor</span>
          </button>
          
          {activeModule === 'ocr' && (
            <div className="ml-3 md:ml-4 space-y-1 border-l border-white/10 pl-3 md:pl-4 py-1 md:py-2 animate-in fade-in slide-in-from-top-2">
              <button onClick={() => setActiveSubModule?.('image-to-excel')} className={`w-full text-left p-2 text-[10px] md:text-xs rounded-lg ${activeSubModule === 'image-to-excel' ? 'bg-white/10 text-blue-400' : 'text-slate-400 hover:text-white'}`}>Image to Excel</button>
              <button onClick={() => setActiveSubModule?.('conversion-history')} className={`w-full text-left p-2 text-[10px] md:text-xs rounded-lg ${activeSubModule === 'conversion-history' ? 'bg-white/10 text-blue-400' : 'text-slate-400 hover:text-white'}`}>History</button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-auto p-6 md:p-8 border-t border-white/5">
        <p className="text-[8px] md:text-[10px] text-slate-500 font-bold uppercase tracking-widest text-center">YAKKAY v4.0 Pro</p>
      </div>
    </div>
  );
};

export default Sidebar;
