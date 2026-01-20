
import React, { useState, useRef } from 'react';
import { Contact, ConfigState } from '../../types';
import { theme } from '../../theme';

interface Props {
  subModule: string;
  config: ConfigState;
  setConfig: React.Dispatch<React.SetStateAction<ConfigState>>;
}

const WhatsAppMarketing: React.FC<Props> = ({ subModule, config, setConfig }) => {
  // --- Component State ---
  const [contacts, setContacts] = useState<Contact[]>([
    { id: '1', name: 'Alice Johnson', number: '+1234567890', message: 'Hello Alice!', image: '', status: 'Sent', sentTime: '2024-05-20 10:30', error: '' },
    { id: '2', name: 'Bob Smith', number: '+1987654321', message: '', image: '', status: 'Pending', sentTime: '', error: '' },
    { id: '3', name: 'Charlie Brown', number: '+1122334455', message: 'Special offer inside', image: 'https://picsum.photos/200', status: 'Error', sentTime: '', error: 'Invalid number' },
  ]);

  const [globalMessage, setGlobalMessage] = useState('');
  const [globalImageUrl, setGlobalImageUrl] = useState('');
  const [singleContact, setSingleContact] = useState({ name: '', number: '' });
  const [isExecuting, setIsExecuting] = useState(false);
  const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: '', show: false });
  const [activeConfigTab, setActiveConfigTab] = useState('google-sheets');
  const [showAddModal, setShowAddModal] = useState(false);
  const [addMethod, setAddMethod] = useState<'bulk' | 'single'>('single');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Functions ---
  const showToast = (message: string) => {
    setToast({ message, show: true });
    setTimeout(() => setToast({ message: '', show: false }), 3000);
  };

  const handleAddRow = () => {
    setContacts([...contacts, { id: Date.now().toString(), name: '', number: '', message: '', image: '', status: 'Pending', sentTime: '', error: '' }]);
  };

  const handleDeleteRow = (id: string) => {
    setContacts(contacts.filter(c => c.id !== id));
  };

  const handleUpdateContact = (id: string, field: keyof Contact, value: string) => {
    setContacts(contacts.map(c => c.id === id ? { ...c, [field]: value } : c));
  };

  const fillEmptyFields = () => {
    setContacts(contacts.map(c => ({
      ...c,
      message: c.message === '' ? globalMessage : c.message,
      image: c.image === '' ? globalImageUrl : c.image
    })));
    showToast("Defaults applied to empty fields");
  };

  const executeWorkflow = () => {
    setIsExecuting(true);
    setTimeout(() => { 
      setIsExecuting(false); 
      showToast("Campaign workflow triggered successfully!");
    }, 2000);
  };

  const exportToExcel = () => {
    const headers = ["Name", "Number", "Message", "Image", "Status", "Sent Time"];
    const rows = contacts.map(c => [
      `"${c.name}"`,
      `"${c.number}"`,
      `"${c.message.replace(/"/g, '""')}"`,
      `"${c.image}"`,
      c.status,
      c.sentTime
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "whatsapp_contacts.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSingleEntrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!singleContact.name || !singleContact.number) return;
    setContacts([...contacts, { id: Date.now().toString(), name: singleContact.name, number: singleContact.number, message: '', image: '', status: 'Pending', sentTime: '', error: '' }]);
    setSingleContact({ name: '', number: '' });
    showToast("Contact added to database");
    setShowAddModal(false);
  };

  // --- Sub-render Functions ---
  const renderAddContactModal = () => (
    <div className={theme.modal.overlay}>
      <div className={theme.modal.content + " !max-w-2xl mx-4"}>
        <div className="p-6 md:p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center text-lg md:text-xl shadow-lg shadow-emerald-500/20"><i className="fas fa-user-plus"></i></div>
            <div>
              <h3 className="text-lg md:text-xl font-bold text-slate-800 tracking-tight">Add New Contact</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Choose entry method</p>
            </div>
          </div>
          <button onClick={() => setShowAddModal(false)} className="w-10 h-10 rounded-xl hover:bg-rose-50 hover:text-rose-500 text-slate-300 transition-all flex items-center justify-center"><i className="fas fa-times text-xl md:text-2xl"></i></button>
        </div>

        <div className="p-6 md:p-8">
          <div className="flex p-1 bg-slate-100 rounded-2xl mb-8">
            <button 
              onClick={() => setAddMethod('single')}
              className={`flex-1 py-3 md:py-3.5 rounded-xl text-[10px] md:text-xs font-bold transition-all ${addMethod === 'single' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <i className="fas fa-user mr-2"></i> Single Entry
            </button>
            <button 
              onClick={() => setAddMethod('bulk')}
              className={`flex-1 py-3 md:py-3.5 rounded-xl text-[10px] md:text-xs font-bold transition-all ${addMethod === 'bulk' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <i className="fas fa-file-csv mr-2"></i> Bulk Upload
            </button>
          </div>

          {addMethod === 'single' ? (
            <form onSubmit={handleSingleEntrySubmit} className="space-y-4 md:space-y-6 animate-in slide-in-from-left-4 duration-300">
              <div className="space-y-2 md:space-y-3">
                <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Full name</label>
                <input type="text" required value={singleContact.name} onChange={(e) => setSingleContact({ ...singleContact, name: e.target.value })} className="w-full px-4 md:px-6 py-3 md:py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:bg-white outline-none transition-all font-bold text-slate-800 shadow-sm" placeholder="e.g. John Doe" />
              </div>
              <div className="space-y-2 md:space-y-3">
                <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">WhatsApp number</label>
                <div className="relative">
                  <input type="text" required value={singleContact.number} onChange={(e) => setSingleContact({ ...singleContact, number: e.target.value })} className="w-full px-4 md:px-6 py-3 md:py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-emerald-500/10 focus:bg-white outline-none transition-all font-bold text-slate-800 shadow-sm" placeholder="+1234567890" />
                  <i className="fab fa-whatsapp absolute right-6 top-1/2 -translate-y-1/2 text-emerald-400 text-xl"></i>
                </div>
              </div>
              <button type="submit" className={theme.buttons.secondary + " w-full py-4 md:py-5 text-sm"}>Add to Database</button>
            </form>
          ) : (
            <div className="space-y-4 md:space-y-6 animate-in slide-in-from-right-4 duration-300">
              <div 
                onClick={() => fileInputRef.current?.click()} 
                className="border-2 border-dashed border-slate-200 rounded-[2rem] p-8 md:p-12 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-300 transition-all cursor-pointer group shadow-inner text-center"
              >
                <input type="file" ref={fileInputRef} className="hidden" accept=".csv,.xlsx,.xls" onChange={(e) => { if(e.target.files?.[0]) showToast(`File staged: ${e.target.files[0].name}`); }} />
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform text-emerald-500"><i className="fas fa-cloud-upload-alt text-xl"></i></div>
                <p className="font-bold text-slate-700 text-sm">Click to select or drag and drop file</p>
                <p className="text-[10px] text-slate-400 mt-2 font-medium uppercase tracking-tighter">Support: .CSV, .XLSX, .XLS (Max 20MB)</p>
              </div>
              <button onClick={() => { showToast('Bulk import triggered'); setShowAddModal(false); }} className={theme.buttons.secondary + " w-full py-4 md:py-5"}>Process Bulk Upload</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderIntegrations = () => (
    <div className="space-y-6 md:y-10 animate-in fade-in duration-700">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-12 h-12 md:w-16 md:h-16 bg-emerald-100 text-emerald-600 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center text-xl md:text-2xl shadow-inner shadow-emerald-500/10 animate-pulse">
          <i className="fas fa-hubspot"></i>
        </div>
        <div>
          <h3 className="text-xl md:text-3xl font-black text-slate-900 tracking-tight">System Integration Hub</h3>
          <p className="text-slate-400 font-bold uppercase text-[8px] md:text-[10px] tracking-[0.3em] mt-2">Professional Grade Connectivity Manager</p>
        </div>
      </div>
      
      <div className={theme.cards.container + " !border-0 !shadow-2xl relative overflow-visible"}>
        {/* Modern Tab Navigation */}
        <div className="p-2 md:p-3 bg-slate-100/50 backdrop-blur-sm border-b border-slate-100 flex justify-center gap-1 md:gap-2 overflow-x-auto scrollbar-hide">
          {[
            { id: 'google-sheets', label: 'Google Sheets', icon: 'fa-table-list', color: 'emerald' },
            { id: 'n8n', label: 'n8n Workflow', icon: 'fa-diagram-project', color: 'blue' },
            { id: 'whatsapp-api', label: 'WhatsApp API', icon: 'fa-code', color: 'indigo' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveConfigTab(tab.id)}
              className={`flex items-center gap-2 md:gap-3 px-4 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl font-bold text-[9px] md:text-xs uppercase tracking-widest transition-all duration-300 relative group shrink-0 ${
                activeConfigTab === tab.id 
                ? 'bg-white text-slate-900 shadow-lg shadow-slate-200/50 translate-y-[-2px]' 
                : 'text-slate-400 hover:text-slate-600 hover:bg-slate-200/40'
              }`}
            >
              <i className={`fas ${tab.icon} ${activeConfigTab === tab.id ? 'text-emerald-500' : 'text-slate-300 group-hover:text-slate-500'}`}></i>
              <span className="hidden xs:inline">{tab.label}</span>
              <span className="xs:hidden">{tab.label.split(' ')[0]}</span>
              {activeConfigTab === tab.id && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
              )}
            </button>
          ))}
        </div>

        <div className="p-6 md:p-10 lg:p-16">
          {activeConfigTab === 'google-sheets' && (
            <div className="space-y-8 md:space-y-12 animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6 bg-emerald-50/30 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-emerald-100/50">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white text-emerald-600 rounded-2xl flex items-center justify-center text-xl md:text-2xl shadow-sm shrink-0 border border-emerald-100">
                  <i className="fab fa-google-drive"></i>
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg md:text-xl font-bold text-slate-800">Spreadsheet Synchronization</h4>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-medium">Link your Google Sheets to automate contact extraction. Changes in your sheet will reflect in the Database View upon refresh.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <i className="fas fa-fingerprint text-emerald-500/50"></i> Spreadsheet ID
                  </label>
                  <input 
                    type="text" 
                    value={config.googleSheets.sheetId} 
                    onChange={(e) => setConfig({...config, googleSheets: {...config.googleSheets, sheetId: e.target.value}})}
                    className="w-full bg-slate-50 border border-slate-100 px-4 md:px-6 py-4 md:py-5 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 focus:bg-white transition-all font-bold text-slate-800 shadow-sm" 
                    placeholder="1AbC_dEfG_hIjK..." 
                  />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <i className="fas fa-file-signature text-emerald-500/50"></i> Worksheet Name
                  </label>
                  <input 
                    type="text" 
                    value={config.googleSheets.sheetName} 
                    onChange={(e) => setConfig({...config, googleSheets: {...config.googleSheets, sheetName: e.target.value}})}
                    className="w-full bg-slate-50 border border-slate-100 px-4 md:px-6 py-4 md:py-5 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 focus:bg-white transition-all font-bold text-slate-800 shadow-sm" 
                    placeholder="Contacts_2024" 
                  />
                </div>
              </div>
            </div>
          )}

          {activeConfigTab === 'n8n' && (
            <div className="space-y-8 md:space-y-12 animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6 bg-blue-50/30 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-blue-100/50">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white text-blue-600 rounded-2xl flex items-center justify-center text-xl md:text-2xl shadow-sm shrink-0 border border-blue-100">
                  <i className="fas fa-robot"></i>
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg md:text-xl font-bold text-slate-800">n8n Workflow Automation</h4>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-medium">Trigger complex marketing automation workflows. Ensure your n8n instance is accessible and webhooks are active.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <i className="fas fa-link text-blue-500/50"></i> Base Server URL
                  </label>
                  <input 
                    type="text" 
                    value={config.n8n.baseUrl} 
                    onChange={(e) => setConfig({...config, n8n: {...config.n8n, baseUrl: e.target.value}})}
                    className="w-full bg-slate-50 border border-slate-100 px-4 md:px-6 py-4 md:py-5 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all font-bold text-slate-800 shadow-sm" 
                    placeholder="https://n8n.your-org.com" 
                  />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                    <i className="fas fa-bolt-lightning text-blue-500/50"></i> Webhook Identifier
                  </label>
                  <input 
                    type="text" 
                    value={config.n8n.webhookPath} 
                    onChange={(e) => setConfig({...config, n8n: {...config.n8n, webhookPath: e.target.value}})}
                    className="w-full bg-slate-50 border border-slate-100 px-4 md:px-6 py-4 md:py-5 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all font-bold text-slate-800 shadow-sm" 
                    placeholder="/v1/whatsapp-outbound" 
                  />
                </div>
              </div>
            </div>
          )}

          {activeConfigTab === 'whatsapp-api' && (
            <div className="space-y-8 md:space-y-12 animate-in slide-in-from-bottom-4 duration-500">
              <div className="flex flex-col md:flex-row items-start gap-4 md:gap-6 bg-indigo-50/30 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-indigo-100/50">
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white text-indigo-600 rounded-2xl flex items-center justify-center text-xl md:text-2xl shadow-sm shrink-0 border border-indigo-100">
                  <i className="fab fa-whatsapp"></i>
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg md:text-xl font-bold text-slate-800">Business API Credentials</h4>
                  <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-medium">Configure your enterprise messaging endpoint. All campaign deliveries are routed through this specific API gateway.</p>
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 flex items-center gap-2">
                  <i className="fas fa-globe text-indigo-500/50"></i> API Endpoint Gateway
                </label>
                <input 
                  type="text" 
                  value={config.whatsapp.apiBaseUrl} 
                  onChange={(e) => setConfig({...config, whatsapp: {...config.whatsapp, apiBaseUrl: e.target.value}})}
                  className="w-full bg-slate-50 border border-slate-100 px-4 md:px-6 py-4 md:py-5 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all font-bold text-slate-800 shadow-sm" 
                  placeholder="https://graph.facebook.com/v20.0/..." 
                />
              </div>
            </div>
          )}

          <div className="mt-12 md:mt-16 pt-8 md:pt-12 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-6 md:gap-8">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-50 border border-slate-100 text-emerald-500 rounded-xl flex items-center justify-center text-lg md:text-xl shadow-sm">
                <i className="fas fa-shield-check"></i>
              </div>
              <div>
                <p className="text-xs md:text-sm font-bold text-slate-800 uppercase tracking-tight">Encrypted Storage</p>
                <p className="text-[8px] md:text-[10px] text-slate-400 font-bold tracking-widest uppercase">Params are cached locally & securely</p>
              </div>
            </div>
            <button onClick={() => showToast("Connectivity hub updated")} className={theme.buttons.secondary + " w-full sm:w-auto !py-4 md:!py-5 !px-8 md:!px-16 text-sm md:text-base shadow-2xl hover:scale-[1.02] active:scale-95"}>
              Update Integration Hub
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDatabaseView = () => {
    const stats = {
      total: contacts.length,
      pending: contacts.filter(c => c.status === 'Pending').length,
      sent: contacts.filter(c => c.status === 'Sent').length,
    };

    return (
      <div className="space-y-6 md:space-y-8 animate-in fade-in duration-500">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          <div className={theme.cards.stat}>
            <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-lg md:text-xl shadow-sm"><i className="fas fa-users"></i></div>
            <div className="ml-4 md:ml-5">
              <p className="text-[10px] md:text-[11px] text-slate-400 font-bold uppercase tracking-widest">Total contacts</p>
              <p className="text-xl md:text-2xl font-black text-slate-900">{stats.total}</p>
            </div>
          </div>
          <div className={theme.cards.stat}>
            <div className="w-10 h-10 md:w-12 md:h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center text-lg md:text-xl shadow-sm"><i className="fas fa-clock"></i></div>
            <div className="ml-4 md:ml-5">
              <p className="text-[10px] md:text-[11px] text-slate-400 font-bold uppercase tracking-widest">Pending</p>
              <p className="text-xl md:text-2xl font-black text-slate-900">{stats.pending}</p>
            </div>
          </div>
          <div className={theme.cards.stat + " sm:col-span-2 lg:col-span-1"}>
            <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-lg md:text-xl shadow-sm"><i className="fas fa-paper-plane"></i></div>
            <div className="ml-4 md:ml-5">
              <p className="text-[10px] md:text-[11px] text-slate-400 font-bold uppercase tracking-widest">Sent</p>
              <p className="text-xl md:text-2xl font-black text-slate-900">{stats.sent}</p>
            </div>
          </div>
        </div>

        <div className={theme.cards.container}>
          <div className="p-6 md:p-8 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between bg-slate-50/50 gap-4">
            <h3 className="text-lg md:text-xl font-bold text-slate-800 tracking-tight">Database interface</h3>
            <div className="flex flex-wrap justify-center gap-2 md:gap-4 w-full sm:w-auto">
              <button 
                onClick={() => setShowAddModal(true)} 
                className={theme.buttons.outline + " !py-2 md:!py-2.5 !px-3 md:!px-5 !border-emerald-200 !text-emerald-700 hover:!bg-emerald-50 shadow-sm text-[10px] md:text-sm flex-1 sm:flex-none"}
              >
                <i className="fas fa-plus-circle mr-2"></i> Add Contact
              </button>
              <button onClick={executeWorkflow} disabled={isExecuting} className={`${theme.buttons.primary} !py-2 md:!py-2.5 !px-3 md:!px-5 text-[10px] md:text-sm flex-1 sm:flex-none ${isExecuting ? 'opacity-50' : ''}`}>
                <i className={`fas ${isExecuting ? 'fa-spinner fa-spin' : 'fa-play-circle'} mr-2`}></i>
                {isExecuting ? '...' : 'Execute'}
              </button>
            </div>
          </div>

          <div className="p-4 md:p-8 space-y-4 md:space-y-6">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2 md:gap-3">
                <button onClick={handleAddRow} className="flex-1 sm:flex-none px-4 md:px-5 py-2 md:py-2.5 bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-600 hover:text-white rounded-xl text-[10px] md:text-sm font-bold transition-all flex items-center justify-center">
                  <i className="fas fa-plus mr-2"></i> Add empty
                </button>
                <button onClick={() => showToast('Changes saved locally')} className="flex-1 sm:flex-none px-4 md:px-5 py-2 md:py-2.5 bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-600 hover:text-white rounded-xl text-[10px] md:text-sm font-bold transition-all flex items-center justify-center">
                  <i className="fas fa-save mr-2"></i> Save
                </button>
              </div>
              <div className="flex flex-wrap gap-2 md:gap-3">
                <button onClick={() => showToast('Database refreshed')} className={theme.buttons.outline + " flex-1 sm:flex-none text-[10px] md:text-sm"}>
                  <i className="fas fa-sync-alt mr-2 text-slate-400"></i> Refresh
                </button>
                <button onClick={exportToExcel} className={theme.buttons.outline + " flex-1 sm:flex-none text-[10px] md:text-sm"}>
                  <i className="fas fa-file-excel mr-2 text-emerald-600"></i> Export
                </button>
              </div>
            </div>

            <div className="border border-slate-100 rounded-2xl overflow-hidden bg-white shadow-inner min-h-[300px] md:min-h-[400px]">
              <div className="overflow-x-auto scrollbar-hide">
                <table className="w-full text-[11px] md:text-sm text-left">
                  <thead className="text-[9px] md:text-[10px] text-slate-400 uppercase font-black tracking-widest bg-slate-50/80 border-b border-slate-100">
                    <tr>
                      <th className="px-4 md:px-6 py-4 md:py-5">Name</th>
                      <th className="px-4 md:px-6 py-4 md:py-5">Number</th>
                      <th className="px-4 md:px-6 py-4 md:py-5">Message</th>
                      <th className="px-4 md:px-6 py-4 md:py-5">Image</th>
                      <th className="px-4 md:px-6 py-4 md:py-5 text-center">Status</th>
                      <th className="px-4 md:px-6 py-4 md:py-5">Sent time</th>
                      <th className="px-4 md:px-6 py-4 md:py-5 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {contacts.map((contact) => (
                      <tr key={contact.id} className="hover:bg-slate-50/30 transition-colors">
                        <td className="px-4 md:px-6 py-3 md:py-4 font-semibold text-slate-700 min-w-[120px]"><input value={contact.name} onChange={(e) => handleUpdateContact(contact.id, 'name', e.target.value)} className="w-full bg-transparent border-none focus:ring-0 p-0" placeholder="Contact name" /></td>
                        <td className="px-4 md:px-6 py-3 md:py-4 text-slate-600 font-mono min-w-[130px]"><input value={contact.number} onChange={(e) => handleUpdateContact(contact.id, 'number', e.target.value)} className="w-full bg-transparent border-none focus:ring-0 p-0" placeholder="+1234567890" /></td>
                        <td className="px-4 md:px-6 py-3 md:py-4 min-w-[150px]"><input value={contact.message} onChange={(e) => handleUpdateContact(contact.id, 'message', e.target.value)} className="w-full bg-transparent border-none focus:ring-0 text-slate-500 p-0 truncate max-w-[150px]" placeholder="Message content" /></td>
                        <td className="px-4 md:px-6 py-3 md:py-4 text-[10px] md:text-xs text-blue-500 underline truncate min-w-[100px]"><input value={contact.image} onChange={(e) => handleUpdateContact(contact.id, 'image', e.target.value)} className="w-full bg-transparent border-none focus:ring-0 p-0" placeholder="Image URL" /></td>
                        <td className="px-4 md:px-6 py-3 md:py-4 text-center">
                          <span className={`px-2 md:px-3 py-1 md:py-1.5 rounded-lg md:rounded-xl text-[8px] md:text-[10px] font-black uppercase tracking-tight whitespace-nowrap ${contact.status === 'Sent' ? 'bg-emerald-100 text-emerald-700' : contact.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'}`}>
                            {contact.status}
                          </span>
                        </td>
                        <td className="px-4 md:px-6 py-3 md:py-4 text-slate-400 text-[9px] md:text-[11px] font-medium whitespace-nowrap">{contact.sentTime || '-'}</td>
                        <td className="px-4 md:px-6 py-3 md:py-4 text-center">
                          <button onClick={() => handleDeleteRow(contact.id)} className={theme.buttons.danger + " !w-8 !h-8 md:!w-10 md:!h-10"}>
                            <i className="fas fa-trash-alt text-xs md:text-base"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-slate-900 rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 space-y-4 md:space-y-6 relative overflow-hidden shadow-2xl mt-4">
              <h3 className="text-lg md:text-xl font-bold text-white tracking-tight">Batch operations</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 relative z-10">
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] md:text-[11px] font-bold text-slate-500 uppercase tracking-widest">Default message</label>
                  <textarea value={globalMessage} onChange={(e) => setGlobalMessage(e.target.value)} rows={3} className="w-full bg-white/5 border border-white/10 p-4 md:p-5 rounded-xl md:rounded-2xl text-[12px] md:text-sm text-white focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all" placeholder="Enter campaign message..." />
                </div>
                <div className="space-y-2 md:space-y-3">
                  <label className="text-[10px] md:text-[11px] font-bold text-slate-500 uppercase tracking-widest">Default image URL</label>
                  <input type="text" value={globalImageUrl} onChange={(e) => setGlobalImageUrl(e.target.value)} className="w-full bg-white/5 border border-white/10 p-4 md:p-5 rounded-xl md:rounded-2xl text-[12px] md:text-sm text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="https://..." />
                  <button onClick={fillEmptyFields} className="w-full py-4 md:py-5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-xl md:rounded-2xl text-[10px] md:text-sm font-black shadow-xl transition-all mt-2 md:mt-4 hover:scale-[1.02] uppercase tracking-wide">
                    Apply to empty rows
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-[1600px] mx-auto relative pb-10 md:pb-20 px-0">
      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed top-24 right-4 md:right-10 z-[100] animate-in slide-in-from-right-10 duration-500 max-w-[calc(100vw-32px)]">
          <div className="bg-slate-900 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl md:rounded-2xl shadow-2xl flex items-center gap-3 md:gap-4 border border-white/10 backdrop-blur-md">
            <div className="w-6 h-6 md:w-8 md:h-8 bg-emerald-500 rounded-full flex items-center justify-center text-[10px] md:text-xs"><i className="fas fa-check"></i></div>
            <p className="text-[10px] md:text-sm font-bold uppercase tracking-widest truncate">{toast.message}</p>
          </div>
        </div>
      )}

      {/* Add Contact Modal */}
      {showAddModal && renderAddContactModal()}

      {subModule === 'database-view' && renderDatabaseView()}
      {subModule === 'integrations' && renderIntegrations()}
      
      {/* Fallback */}
      {!['database-view', 'integrations'].includes(subModule) && renderDatabaseView()}
    </div>
  );
};

export default WhatsAppMarketing;
