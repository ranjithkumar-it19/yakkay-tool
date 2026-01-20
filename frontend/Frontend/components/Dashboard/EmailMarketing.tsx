
import React, { useState, useRef } from 'react';
import { theme } from '../../theme';
import { ConfigState, EmailRecipient, EmailLog } from '../../types';

interface Props {
  subModule: string;
  config: ConfigState;
  setConfig: React.Dispatch<React.SetStateAction<ConfigState>>;
}

const EmailMarketing: React.FC<Props> = ({ subModule, config, setConfig }) => {
  const [recipients, setRecipients] = useState<EmailRecipient[]>([
    { id: '1', name: 'John Doe', email: 'john@example.com', status: 'Sent', timestamp: '2024-05-21 14:30' },
    { id: '2', name: 'Jane Smith', email: 'jane@smith.io', status: 'Pending', timestamp: '2024-05-22 09:15' },
    { id: '3', name: 'Mike Ross', email: 'mike@pearson.com', status: 'Failed', timestamp: '2024-05-21 18:45' },
    { id: '4', name: 'Harvey Specter', email: 'harvey@specterlit.com', status: 'Audience', timestamp: '2024-05-20 12:00' },
  ]);

  const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: '', show: false });
  const [isEditingModal, setIsEditingModal] = useState(false);
  const [editingRecipient, setEditingRecipient] = useState<EmailRecipient | null>(null);
  
  // New States for requested features
  const [showBulkImportModal, setShowBulkImportModal] = useState(false);
  const [showMailPreviewModal, setShowMailPreviewModal] = useState(false);
  const [previewTarget, setPreviewTarget] = useState<EmailRecipient | null>(null);
  const [selectedRecipientIds, setSelectedRecipientIds] = useState<string[]>([]);
  const [composeSelectedIds, setComposeSelectedIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  
  const bulkFileRef = useRef<HTMLInputElement>(null);

  const showToast = (message: string) => {
    setToast({ message, show: true });
    setTimeout(() => setToast({ message: '', show: false }), 3000);
  };

  const handleSync = () => showToast("Syncing with external database...");
  
  const handleBulkImport = () => setShowBulkImportModal(true);
  
  const handleAddNew = () => {
    const newId = Date.now().toString();
    const newRec: EmailRecipient = { id: newId, name: 'New User', email: '', status: 'Audience', timestamp: new Date().toISOString().slice(0, 16).replace('T', ' ') };
    setRecipients([newRec, ...recipients]);
    showToast("Added new empty recipient");
  };

  const handleDelete = (id: string) => {
    setRecipients(recipients.filter(r => r.id !== id));
    showToast("Recipient removed");
  };

  const handleEdit = (rec: EmailRecipient) => {
    setEditingRecipient({ ...rec });
    setIsEditingModal(true);
  };

  const saveEdit = () => {
    if (editingRecipient) {
      setRecipients(recipients.map(r => r.id === editingRecipient.id ? editingRecipient : r));
      setIsEditingModal(false);
      showToast("Changes saved");
    }
  };

  const toggleSelectAll = () => {
    if (selectedRecipientIds.length === recipients.length) {
      setSelectedRecipientIds([]);
    } else {
      setSelectedRecipientIds(recipients.map(r => r.id));
    }
  };

  const toggleRecipientSelection = (id: string) => {
    setSelectedRecipientIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleComposeSelection = (id: string) => {
    setComposeSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const openMailPreview = (rec: EmailRecipient) => {
    setPreviewTarget(rec);
    setShowMailPreviewModal(true);
  };

  const sendSelectedMails = () => {
    showToast(`Sending emails to ${selectedRecipientIds.length} recipients...`);
    setSelectedRecipientIds([]);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      showToast(`Importing ${file.name}...`);
      setShowBulkImportModal(false);
    }
  };

  const renderDashboard = () => {
    const stats = [
      { label: 'Audience', value: recipients.length, icon: 'fa-users', color: 'text-indigo-600', bg: 'bg-indigo-50' },
      { label: 'Sent', value: recipients.filter(r => r.status === 'Sent').length, icon: 'fa-paper-plane', color: 'text-emerald-600', bg: 'bg-emerald-50' },
      { label: 'Failed', value: recipients.filter(r => r.status === 'Failed').length, icon: 'fa-triangle-exclamation', color: 'text-rose-600', bg: 'bg-rose-50' },
      { label: 'Pending', value: recipients.filter(r => r.status === 'Pending').length, icon: 'fa-clock', color: 'text-amber-600', bg: 'bg-amber-50' },
    ];

    const logData: EmailLog[] = [
      { day: 'Mon', count: 120 },
      { day: 'Tue', count: 450 },
      { day: 'Wed', count: 300 },
      { day: 'Thu', count: 600 },
      { day: 'Fri', count: 250 },
      { day: 'Sat', count: 100 },
      { day: 'Sun', count: 50 },
    ];

    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, idx) => (
            <div key={idx} className={theme.cards.stat}>
              <div className={`w-12 h-12 ${s.bg} ${s.color} rounded-2xl flex items-center justify-center text-xl shadow-sm`}>
                <i className={`fas ${s.icon}`}></i>
              </div>
              <div className="ml-5">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{s.label}</p>
                <p className="text-2xl font-black text-slate-900">{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
          <div className="lg:col-span-6 bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-800 mb-8 flex items-center">
              <i className="fas fa-chart-bar mr-3 text-indigo-500"></i> Activity Log
            </h4>
            <div className="flex items-end justify-between h-64 gap-2 md:gap-4 px-2">
              {logData.map((d, i) => (
                <div key={i} className="flex-1 flex flex-col items-center group">
                  <div 
                    className="w-full bg-indigo-500 rounded-t-lg transition-all group-hover:bg-indigo-600 relative"
                    style={{ height: `${(d.count / 600) * 100}%` }}
                  >
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                      {d.count} Emails
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 mt-4 uppercase tracking-tighter">{d.day}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-4 bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm flex flex-col">
            <h4 className="font-bold text-slate-800 mb-8 flex items-center">
              <i className="fas fa-chart-pie mr-3 text-indigo-500"></i> Distribution
            </h4>
            <div className="flex-1 flex flex-col justify-center space-y-6">
              {[
                { label: 'Campaign A', percent: 65, color: 'bg-indigo-500' },
                { label: 'Promotional', percent: 20, color: 'bg-emerald-500' },
                { label: 'Direct', percent: 15, color: 'bg-amber-500' },
              ].map((p, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    <span>{p.label}</span>
                    <span>{p.percent}%</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${p.color}`} style={{ width: `${p.percent}%` }}></div>
                  </div>
                </div>
              ))}
              <div className="pt-8 text-center">
                <div className="inline-block p-8 rounded-full border-8 border-indigo-50 text-indigo-600 font-black text-3xl">
                  84%
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-4">Average Delivery Rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderCompose = () => (
    <div className="w-full space-y-8 animate-in slide-in-from-bottom-6 duration-500 pb-10">
      <div className={theme.cards.container}>
        <div className="p-8 md:p-10 border-b border-slate-100 bg-slate-50/50">
          <h3 className="text-xl font-bold text-slate-800 uppercase tracking-tight">Compose Master Email</h3>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Direct communication engine</p>
        </div>
        <div className="p-8 md:p-10 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Campaign Title</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all font-bold shadow-sm" placeholder="e.g. Q2 Performance Report" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Email Subject Header</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all font-bold shadow-sm" placeholder="Subject Line Content" />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Message Content Body</label>
            <textarea rows={10} className="w-full bg-slate-50 border border-slate-100 p-6 rounded-3xl outline-none focus:ring-4 focus:ring-indigo-500/10 focus:bg-white transition-all font-medium text-slate-700 shadow-sm resize-none" placeholder="Craft your professional message here..." />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Attachments</label>
            <div 
              className="border-2 border-dashed border-slate-200 rounded-[2rem] p-12 text-center bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 transition-all cursor-pointer group"
              onClick={() => showToast("File explorer triggered")}
            >
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm text-indigo-500 group-hover:scale-110 transition-transform">
                <i className="fas fa-paperclip text-2xl"></i>
              </div>
              <p className="font-bold text-slate-700">Drag & Drop files or click to upload</p>
              <p className="text-[10px] text-slate-400 mt-2 font-black uppercase tracking-widest">Max file size: 25MB (All formats)</p>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Selection for Execution</label>
            <div className="border border-slate-100 rounded-2xl p-6 bg-white shadow-inner max-h-[400px] overflow-y-auto custom-scrollbar">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-4">
                  <span className="text-sm font-bold text-slate-700">Recipients ({recipients.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()) || r.email.toLowerCase().includes(searchTerm.toLowerCase())).length})</span>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-64 bg-slate-50 border border-slate-100 p-2 pl-8 rounded-lg outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all text-sm" 
                      placeholder="Search recipients..."
                    />
                    <i className="fas fa-search absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                  </div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    className="rounded" 
                    checked={composeSelectedIds.length === recipients.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()) || r.email.toLowerCase().includes(searchTerm.toLowerCase())).length && recipients.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()) || r.email.toLowerCase().includes(searchTerm.toLowerCase())).length > 0}
                    onChange={() => {
                      const filteredRecipients = recipients.filter(r => r.name.toLowerCase().includes(searchTerm.toLowerCase()) || r.email.toLowerCase().includes(searchTerm.toLowerCase()));
                      if (composeSelectedIds.length === filteredRecipients.length) setComposeSelectedIds([]);
                      else setComposeSelectedIds(filteredRecipients.map(r => r.id));
                    }}
                  />
                  <span className="text-xs font-medium text-slate-500">Select All</span>
                </label>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recipients.filter(rec => 
                  rec.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                  rec.email.toLowerCase().includes(searchTerm.toLowerCase())
                ).map(rec => (
                  <div key={rec.id} className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    composeSelectedIds.includes(rec.id) 
                      ? 'border-indigo-200 bg-indigo-50' 
                      : 'border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-200'
                  }`} onClick={() => toggleComposeSelection(rec.id)}>
                    <div className="flex items-center gap-3">
                      <input 
                        type="checkbox" 
                        className="rounded" 
                        checked={composeSelectedIds.includes(rec.id)}
                        onChange={() => toggleComposeSelection(rec.id)}
                        onClick={(e) => e.stopPropagation()}
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-slate-800 truncate">{rec.name}</p>
                        <p className="text-xs text-slate-500 truncate font-mono">{rec.email}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-slate-100 flex justify-end">
            <button 
              onClick={() => showToast(`Executing campaign for ${composeSelectedIds.length} users...`)}
              className="px-16 py-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-indigo-500/30 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center"
            >
              <i className="fas fa-bolt mr-3"></i> Start Execution Selection
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRecipients = () => (
    <div className="w-full space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
        <div>
          <h3 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Recipients Hub</h3>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-[0.2em] mt-1">Lifecycle Tracking & Cloud Sync</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {selectedRecipientIds.length > 0 && (
            <button onClick={sendSelectedMails} className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-emerald-500/20 transition-all flex items-center animate-in slide-in-from-right-4">
              <i className="fas fa-paper-plane mr-2"></i> Send Mail ({selectedRecipientIds.length})
            </button>
          )}
          <button onClick={handleSync} className={theme.buttons.outline + " !py-3 !px-6 text-[10px]"}><i className="fas fa-rotate mr-2"></i> Sync Cloud</button>
          <button onClick={handleBulkImport} className={theme.buttons.outline + " !py-3 !px-6 text-[10px]"}><i className="fas fa-file-excel mr-2 text-emerald-600"></i> Bulk Import</button>
          <button onClick={handleAddNew} className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-indigo-500/20 transition-all flex items-center"><i className="fas fa-plus mr-2"></i> Add New</button>
        </div>
      </div>

      <div className={theme.cards.container}>
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/80 border-b border-slate-100 backdrop-blur-sm">
              <tr>
                <th className="px-6 py-5 w-10 text-center">
                  <input 
                    type="checkbox" 
                    className="rounded" 
                    checked={selectedRecipientIds.length === recipients.length && recipients.length > 0} 
                    onChange={toggleSelectAll}
                  />
                </th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Name</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Lifecycle</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Activity Timestamp</th>
                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Settings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {recipients.map((rec) => (
                <tr key={rec.id} className={`transition-colors group ${selectedRecipientIds.includes(rec.id) ? 'bg-indigo-50/30' : 'hover:bg-slate-50/50'}`}>
                  <td className="px-6 py-4 text-center">
                    <input 
                      type="checkbox" 
                      className="rounded" 
                      checked={selectedRecipientIds.includes(rec.id)} 
                      onChange={() => toggleRecipientSelection(rec.id)}
                    />
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-800">{rec.name || 'Undefined'}</td>
                  <td className="px-6 py-4 font-medium text-slate-400 font-mono text-xs">{rec.email || 'no-email@set.com'}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-tight ${
                      rec.status === 'Sent' ? 'bg-emerald-100 text-emerald-700' :
                      rec.status === 'Failed' ? 'bg-rose-100 text-rose-700' :
                      rec.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {rec.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[10px] font-bold text-slate-400">{rec.timestamp}</td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">
                      <button onClick={() => openMailPreview(rec)} className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                        <i className="fas fa-envelope text-sm"></i>
                      </button>
                      <button onClick={() => handleEdit(rec)} className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                        <i className="fas fa-pen text-sm"></i>
                      </button>
                      <button onClick={() => handleDelete(rec.id)} className="w-10 h-10 rounded-xl bg-rose-50 text-rose-400 flex items-center justify-center hover:bg-rose-600 hover:text-white transition-all shadow-sm opacity-0 group-hover:opacity-100">
                        <i className="fas fa-trash text-sm"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderConfiguration = () => (
    <div className="w-full space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-20 h-20 bg-indigo-100 text-indigo-600 rounded-[2.5rem] flex items-center justify-center text-3xl shadow-inner shadow-indigo-500/10">
          <i className="fas fa-gears"></i>
        </div>
        <div>
          <h3 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Settings</h3>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.4em] mt-2">Email Core System Parameters</p>
        </div>
      </div>

      <div className={theme.cards.container + " p-10 md:p-16 space-y-12"}>
        <div className="space-y-8">
          <div className="flex items-center gap-5 border-b border-slate-100 pb-6">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center text-2xl">
              <i className="fab fa-google-drive"></i>
            </div>
            <div>
              <h4 className="text-xl font-bold text-slate-800">Google Sheets Integration Hub</h4>
              <p className="text-sm text-slate-400 font-medium">Global mapping for dynamic cloud recipient lists</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-3">
              <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Google Sheet ID</label>
              <input 
                type="text" 
                value={config.email.sheetId || ''}
                onChange={(e) => setConfig({...config, email: {...config.email, sheetId: e.target.value}})}
                className="w-full bg-slate-50 border border-slate-100 p-6 rounded-[2rem] outline-none focus:ring-4 focus:ring-indigo-500/10 font-bold text-slate-800 shadow-sm transition-all" 
                placeholder="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms" 
              />
              <p className="text-[9px] text-slate-400 font-medium ml-2">Extract from: docs.google.com/spreadsheets/d/<span className="font-bold text-indigo-600">SHEET_ID</span>/edit</p>
            </div>
            
            <div className="space-y-3">
              <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest ml-1">Sheet Name</label>
              <input 
                type="text" 
                value={config.email.sheetName || ''}
                onChange={(e) => setConfig({...config, email: {...config.email, sheetName: e.target.value}})}
                className="w-full bg-slate-50 border border-slate-100 p-6 rounded-[2rem] outline-none focus:ring-4 focus:ring-indigo-500/10 font-bold text-slate-800 shadow-sm transition-all" 
                placeholder="Sheet1" 
              />
              <p className="text-[9px] text-slate-400 font-medium ml-2">Name of the specific sheet tab (e.g., Sheet1, Recipients, etc.)</p>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-slate-100 flex justify-center gap-4">
          <button 
            onClick={() => {
              setConfig({...config, email: {...config.email, sheetId: '', sheetName: '', sheetPath: ''}});
              showToast("Sheet configuration cleared");
            }}
            className="px-12 py-6 bg-rose-600 hover:bg-rose-700 text-white rounded-[2rem] font-black text-base uppercase tracking-[0.2em] shadow-2xl shadow-rose-500/40 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center"
          >
            <i className="fas fa-trash mr-3"></i> Clear Config
          </button>
          <button 
            onClick={() => {
              if (config.email.sheetId && config.email.sheetName) {
                showToast("Sheet configuration updated successfully");
              } else {
                showToast("Please fill in both Sheet ID and Sheet Name");
              }
            }}
            className="px-24 py-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-[2rem] font-black text-base uppercase tracking-[0.2em] shadow-2xl shadow-indigo-500/40 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center"
          >
            <i className="fas fa-sync mr-3"></i> Update
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full relative px-0">
      {/* Toast Notification */}
      {toast.show && (
        <div className="fixed top-24 right-10 z-[100] animate-in slide-in-from-right-10 duration-500">
          <div className="bg-slate-900 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-white/10 backdrop-blur-md">
            <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-xs"><i className="fas fa-check"></i></div>
            <p className="text-sm font-bold uppercase tracking-widest">{toast.message}</p>
          </div>
        </div>
      )}

      {/* Bulk Import Modal (Excel Only) */}
      {showBulkImportModal && (
        <div className={theme.modal.overlay}>
          <div className={theme.modal.content + " !max-w-3xl"}>
            <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-emerald-50/30">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white text-emerald-600 rounded-2xl flex items-center justify-center text-2xl shadow-sm"><i className="fas fa-file-import"></i></div>
                <div>
                  <h3 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Bulk Import</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Spreadsheet Integration (Excel Only)</p>
                </div>
              </div>
              <button onClick={() => setShowBulkImportModal(false)} className="w-12 h-12 rounded-2xl hover:bg-rose-50 text-slate-300 hover:text-rose-500 transition-all flex items-center justify-center"><i className="fas fa-times text-2xl"></i></button>
            </div>
            <div className="p-10">
              <div 
                className="border-4 border-dashed border-slate-100 rounded-[3rem] p-20 text-center bg-slate-50/50 hover:bg-emerald-50 hover:border-emerald-200 transition-all cursor-pointer group"
                onClick={() => bulkFileRef.current?.click()}
              >
                <input 
                  type="file" 
                  ref={bulkFileRef} 
                  className="hidden" 
                  accept=".xlsx, .xls"
                  onChange={handleFileUpload}
                />
                <div className="w-20 h-20 bg-white rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-xl text-emerald-500 group-hover:scale-110 transition-transform">
                  <i className="fas fa-cloud-arrow-up text-3xl"></i>
                </div>
                <h4 className="text-xl font-black text-slate-800 tracking-tight uppercase">Upload Dataset</h4>
                <p className="text-slate-400 mt-2 font-bold uppercase text-[10px] tracking-widest">Only .XLSX and .XLS are supported</p>
                <button className="mt-10 px-10 py-4 bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg">Choose File</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mail Preview Modal */}
      {showMailPreviewModal && previewTarget && (
        <div className={theme.modal.overlay}>
          <div className={theme.modal.content + " !max-w-4xl"}>
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center shadow-lg"><i className="fas fa-eye"></i></div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">Dispatch Preview</h3>
                  <p className="text-xs text-slate-400 font-medium">To: {previewTarget.email}</p>
                </div>
              </div>
              <button onClick={() => setShowMailPreviewModal(false)} className="text-slate-300 hover:text-rose-500"><i className="fas fa-times text-2xl"></i></button>
            </div>
            <div className="p-10 bg-slate-50">
              <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200 min-h-[300px]">
                <div className="border-b border-slate-100 pb-4 mb-6">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Subject</p>
                  <p className="font-bold text-slate-800 text-lg">Your Performance Report - Q2 2024</p>
                </div>
                <p className="text-slate-600 leading-relaxed font-medium">
                  Hello {previewTarget.name},<br/><br/>
                  We are pleased to share the results of your recent performance review. 
                  Our analytics indicate a 24% growth in your target metrics since our last evaluation.<br/><br/>
                  Best Regards,<br/>
                  <b>YAKKAY AI System</b>
                </p>
              </div>
            </div>
            <div className="p-8 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={() => setShowMailPreviewModal(false)} className={theme.buttons.outline}>Cancel</button>
              <button onClick={() => { showToast(`Mail dispatched to ${previewTarget.email}`); setShowMailPreviewModal(false); }} className="px-12 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-sm uppercase tracking-widest shadow-xl">Confirm & Send</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Recipient Modal */}
      {isEditingModal && editingRecipient && (
        <div className={theme.modal.overlay}>
          <div className={theme.modal.content}>
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center"><i className="fas fa-pen"></i></div>
                <h3 className="text-xl font-bold text-slate-800">Edit Contact</h3>
              </div>
              <button onClick={() => setIsEditingModal(false)} className="text-slate-300 hover:text-rose-500 transition-colors"><i className="fas fa-times text-2xl"></i></button>
            </div>
            <div className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Identity Name</label>
                <input type="text" value={editingRecipient.name} onChange={(e) => setEditingRecipient({...editingRecipient, name: e.target.value})} className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 font-bold shadow-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Secure Email Address</label>
                <input type="email" value={editingRecipient.email} onChange={(e) => setEditingRecipient({...editingRecipient, email: e.target.value})} className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 font-bold shadow-sm" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Lifecycle Tracking State</label>
                <select value={editingRecipient.status} onChange={(e) => setEditingRecipient({...editingRecipient, status: e.target.value as any})} className="w-full bg-slate-50 border border-slate-100 p-4 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/10 font-bold shadow-sm">
                  <option value="Audience">Audience</option>
                  <option value="Sent">Sent</option>
                  <option value="Failed">Failed</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>
            </div>
            <div className="p-8 border-t border-slate-100 flex justify-end gap-3 bg-slate-50/30">
              <button onClick={() => setIsEditingModal(false)} className={theme.buttons.outline}>Discard</button>
              <button onClick={saveEdit} className="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-lg">Commit Changes</button>
            </div>
          </div>
        </div>
      )}

      {subModule === 'email-dashboard' && renderDashboard()}
      {subModule === 'email-compose' && renderCompose()}
      {subModule === 'email-recipients' && renderRecipients()}
      {subModule === 'email-config' && renderConfiguration()}
    </div>
  );
};

export default EmailMarketing;
