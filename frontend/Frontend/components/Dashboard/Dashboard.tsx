
import React, { useState } from 'react';
import Sidebar from './Sidebar';
import WhatsAppMarketing from './WhatsAppMarketing';
import OCRConvertor from './OCRConvertor';
import SocialMediaMarketing from './SocialMediaMarketing';
import EmailMarketing from './EmailMarketing';
import { ConfigState, ModuleType } from '../../types';

interface Props {
  onLogout: () => void;
}

const Dashboard: React.FC<Props> = ({ onLogout }) => {
  const [activeModule, setActiveModule] = useState<ModuleType>('email-marketing');
  const [activeSubModule, setActiveSubModule] = useState<string>('email-dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [config, setConfig] = useState<ConfigState>({
    googleSheets: { sheetId: '1AbC_dEfG...', sheetName: 'Contacts_2024' },
    n8n: { baseUrl: 'https://n8n.mycompany.com', webhookPath: '/v1/whatsapp-outbound' },
    whatsapp: { apiBaseUrl: 'https://api.whatsapp.com/v1/message' },
    social: {
      facebook: { pageId: '', accessToken: '' },
      instagram: { businessId: '', fbAccessToken: '' },
      twitter: { apiKey: '', apiSecret: '', accessToken: '', accessSecret: '' },
      linkedin: { accessToken: '', authorUrn: '' },
      apiKeys: { gemini: '', openai: '', charset: '', tavily: '' }
    },
    email: {
      sheetPath: ''
    }
  });

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden font-['Poppins']">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      <div className={`fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 lg:relative lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar 
          config={config} 
          setConfig={setConfig} 
          activeModule={activeModule} 
          setActiveModule={(mod) => {
            setActiveModule(mod);
            setIsSidebarOpen(false);
          }}
          activeSubModule={activeSubModule}
          setActiveSubModule={(sub) => {
            setActiveSubModule(sub);
            setIsSidebarOpen(false);
          }}
        />
      </div>

      <main className="flex-1 flex flex-col min-w-0 relative">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-10 shrink-0 z-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleSidebar}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>
            <div>
              <h2 className="text-sm md:text-xl font-bold text-slate-800 tracking-tight line-clamp-1">
                {activeModule === 'email-marketing' ? 'Email Marketing Suite' :
                 activeModule === 'social-media' ? 'Social Media Suite' : 
                 activeModule === 'whatsapp' ? 'WhatsApp Hub' : 'AI Document Conversion'}
              </h2>
              <p className="text-[8px] md:text-[10px] text-slate-400 font-bold uppercase tracking-widest line-clamp-1">
                {activeSubModule.replace('-', ' ')}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <button className="hidden sm:block p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <i className="fas fa-bell"></i>
            </button>
            <div className="hidden sm:block h-8 w-px bg-slate-200 mx-2"></div>
            <button onClick={onLogout} className="flex items-center gap-2 text-xs md:text-sm font-semibold text-slate-600 hover:text-rose-600 transition-colors">
              <span className="hidden xs:inline">Logout</span>
              <i className="fas fa-sign-out-alt"></i>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-10 custom-scrollbar bg-slate-50/50">
          {activeModule === 'email-marketing' && (
            <EmailMarketing 
              subModule={activeSubModule} 
              config={config} 
              setConfig={setConfig} 
            />
          )}
          {activeModule === 'social-media' && (
            <SocialMediaMarketing 
              subModule={activeSubModule} 
              config={config} 
              setConfig={setConfig} 
            />
          )}
          {activeModule === 'whatsapp' && (
            <WhatsAppMarketing 
              subModule={activeSubModule} 
              config={config}
              setConfig={setConfig}
            />
          )}
          {activeModule === 'ocr' && <OCRConvertor subModule={activeSubModule} />}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
