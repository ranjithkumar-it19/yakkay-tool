
import React, { useState, useRef } from 'react';
import { OCRHistoryItem } from '../../types';
import { theme } from '../../theme';

interface Props {
  subModule: string;
}

const OCRConvertor: React.FC<Props> = ({ subModule }) => {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [ocrResultData, setOcrResultData] = useState<any[] | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [ocrHistory, setOcrHistory] = useState<OCRHistoryItem[]>([
    { id: '1', fileName: 'Invoice_001.png', date: '2024-05-21 10:30', data: [{ "ID": "1", "Product": "Sample A", "Amount": "$50" }] },
    { id: '2', fileName: 'Receipt_Test.jpg', date: '2024-05-20 15:45', data: [{ "Item": "Milk", "Price": "$2.50" }] },
  ]);
  const [previewHistoryItem, setPreviewHistoryItem] = useState<OCRHistoryItem | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => setUploadedImage(event.target?.result as string);
      reader.readAsDataURL(file);
    } else {
      alert("Please upload an image file.");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      const dummyData = [
        { "ID": "101", "Item": "Office Supplies", "Cost": "$120.00", "Dept": "Admin" },
        { "ID": "102", "Item": "Hardware Support", "Cost": "$450.00", "Dept": "IT" },
      ];
      setOcrResultData(dummyData);
      setOcrHistory([{ id: Date.now().toString(), fileName: 'Scan_' + Date.now() + '.png', date: new Date().toLocaleString(), data: dummyData }, ...ocrHistory]);
    }, 1500);
  };

  const resetUpload = () => {
    setUploadedImage(null);
    setOcrResultData(null);
  };

  const renderUpload = () => (
    <div className="w-full space-y-10 animate-in fade-in duration-300">
      {/* Module Heading */}
      <div className="flex flex-col items-center text-center space-y-4 pt-4">
        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-[2rem] flex items-center justify-center text-2xl shadow-inner shadow-blue-500/10">
          <i className="fas fa-file-excel"></i>
        </div>
        <div>
          <h3 className="text-3xl font-black text-slate-900 tracking-tight">Image to Excel</h3>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em] mt-2">AI-Powered Data Extraction Engine</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto w-full space-y-8 pb-10">
        {!uploadedImage && !ocrResultData && (
          <div 
            className={`text-center py-24 md:py-32 space-y-6 border-2 border-dashed rounded-[3rem] transition-all cursor-pointer group ${isDragging ? 'border-blue-500 bg-blue-50 shadow-inner' : 'border-slate-200 bg-slate-50'}`}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className={`w-24 h-24 rounded-[2rem] flex items-center justify-center text-4xl mx-auto transition-all ${isDragging ? 'bg-blue-600 text-white' : 'bg-white text-blue-600 shadow-xl shadow-blue-500/5 group-hover:scale-110'}`}>
              <i className={`fas ${isDragging ? 'fa-arrow-down' : 'fa-cloud-arrow-up'}`}></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight">Analyze document data</h3>
              <p className="text-slate-500 mt-2 font-medium">Drag & drop your invoice, receipt or list here</p>
            </div>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
            <button className={theme.buttons.primary + " mx-auto px-12 py-4"}>Upload File</button>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest pt-4">Supports: PNG, JPG, JPEG (Max 15MB)</p>
          </div>
        )}

        {uploadedImage && !ocrResultData && (
          <div className="space-y-8 text-center animate-in zoom-in-95 duration-300">
            <div className="relative inline-block max-w-full rounded-[2.5rem] overflow-hidden border-8 border-white shadow-2xl">
              <img src={uploadedImage} alt="Preview" className="max-h-[500px] object-contain" />
              <div className="absolute top-4 right-4 flex gap-2">
                <button onClick={resetUpload} className="w-12 h-12 bg-white/90 backdrop-blur rounded-2xl shadow-xl flex items-center justify-center text-rose-500 hover:bg-rose-500 hover:text-white transition-all">
                  <i className="fas fa-trash-alt"></i>
                </button>
              </div>
            </div>
            <div className="flex justify-center gap-4">
              <button onClick={handleGenerate} disabled={isGenerating} className={theme.buttons.secondary + " px-12 py-5 text-base shadow-2xl"}>
                {isGenerating ? <i className="fas fa-spinner fa-spin mr-3"></i> : <i className="fas fa-magic mr-3"></i>}
                {isGenerating ? 'Extracting Data...' : 'Start Intelligence Extraction'}
              </button>
            </div>
          </div>
        )}

        {ocrResultData && (
          <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center text-xl">
                  <i className="fas fa-check-double"></i>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-800">Extraction Complete</h4>
                  <p className="text-xs text-slate-400 font-medium">{ocrResultData.length} records identified and formatted</p>
                </div>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <button onClick={resetUpload} className={theme.buttons.outline + " flex-1 sm:flex-none"}>Upload New</button>
                <button onClick={() => alert('Download triggered')} className={theme.buttons.primary + " flex-1 sm:flex-none"}>
                  <i className="fas fa-file-excel mr-2"></i> Download Excel
                </button>
              </div>
            </div>
            <div className="border border-slate-100 rounded-[2rem] overflow-hidden bg-white shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                      {Object.keys(ocrResultData[0]).map(key => <th key={key} className="px-8 py-6 font-black text-[10px] text-slate-400 uppercase tracking-widest">{key}</th>)}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {ocrResultData.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                        {Object.values(row).map((val: any, vIdx) => <td key={vIdx} className="px-8 py-5 font-bold text-slate-700">{val}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-10 animate-in fade-in duration-300">
       <div className="flex flex-col items-center text-center space-y-4 pt-4">
        <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-[2rem] flex items-center justify-center text-2xl shadow-inner shadow-blue-500/10">
          <i className="fas fa-clock-rotate-left"></i>
        </div>
        <div>
          <h3 className="text-3xl font-black text-slate-900 tracking-tight">Conversion History</h3>
          <p className="text-slate-400 font-bold uppercase text-[10px] tracking-[0.3em] mt-2">Archive of Cloud Extractions</p>
        </div>
      </div>

      <div className="border border-slate-100 rounded-[2rem] overflow-hidden bg-white shadow-2xl max-w-5xl mx-auto w-full">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-8 py-6 font-bold text-[10px] text-slate-400 uppercase tracking-widest">File Name</th>
              <th className="px-8 py-6 font-bold text-[10px] text-slate-400 uppercase tracking-widest">Process Date</th>
              <th className="px-8 py-6 text-center font-bold text-[10px] text-slate-400 uppercase tracking-widest">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {ocrHistory.map(item => (
              <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-5 font-black text-slate-700">{item.fileName}</td>
                <td className="px-8 py-5 text-slate-400 font-bold text-xs">{item.date}</td>
                <td className="px-8 py-5">
                  <div className="flex justify-center gap-3">
                    <button onClick={() => setPreviewHistoryItem(item)} className="px-5 py-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-600 transition-all flex items-center gap-2">
                      <i className="fas fa-eye"></i> Preview
                    </button>
                    <button onClick={() => alert('Download triggered')} className="px-5 py-2.5 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2">
                      <i className="fas fa-download"></i> Download
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className={theme.cards.container + " !border-0 !shadow-none !bg-transparent animate-in fade-in slide-in-from-bottom-4 duration-500 min-h-[600px] flex flex-col"}>
      <div className="flex-1 flex flex-col overflow-y-auto custom-scrollbar">
        {subModule === 'conversion-history' ? renderHistory() : renderUpload()}
      </div>

      {previewHistoryItem && (
        <div className={theme.modal.overlay}>
          <div className={theme.modal.content + " !max-w-4xl mx-4"}>
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-xl shadow-lg"><i className="fas fa-eye"></i></div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 tracking-tight">Data Snapshot</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{previewHistoryItem.fileName}</p>
                </div>
              </div>
              <button onClick={() => setPreviewHistoryItem(null)} className="w-10 h-10 rounded-xl hover:bg-red-50 hover:text-red-500 text-slate-300 transition-all flex items-center justify-center"><i className="fas fa-times"></i></button>
            </div>
            <div className="p-8 max-h-[60vh] overflow-y-auto custom-scrollbar">
              <div className="border border-slate-100 rounded-2xl overflow-hidden bg-white shadow-inner">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 border-b-2 border-slate-100 font-bold text-[10px] text-slate-400 uppercase tracking-widest">
                    <tr>
                      {Object.keys(previewHistoryItem.data[0]).map(key => <th key={key} className="px-6 py-4">{key}</th>)}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {previewHistoryItem.data.map((row, idx) => (
                      <tr key={idx}>
                        {Object.values(row).map((val: any, vIdx) => <td key={vIdx} className="px-6 py-4 text-slate-600 font-medium">{val}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="p-8 border-t border-slate-100 flex justify-end gap-3 bg-slate-50/50">
              <button onClick={() => setPreviewHistoryItem(null)} className={theme.buttons.outline}>Close Preview</button>
              <button onClick={() => alert('Download triggered')} className={theme.buttons.primary}>
                <i className="fas fa-file-excel mr-2"></i> Export Excel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OCRConvertor;
