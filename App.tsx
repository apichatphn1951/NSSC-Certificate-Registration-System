
import React, { useState, useMemo } from 'react';
import { CERTIFICATE_DATA } from './data';
import { CertificateCard } from './components/CertificateCard';
import { AIAssistant } from './components/AIAssistant';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredData = useMemo(() => {
    return CERTIFICATE_DATA.filter(item => {
      const matchSearch = (
        item.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.activityName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.certNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
      
      const matchFilter = activeFilter === 'All' || item.activityName === activeFilter;
      
      return matchSearch && matchFilter;
    });
  }, [searchTerm, activeFilter]);

  const activityOptions = useMemo(() => {
    const activities = new Set(CERTIFICATE_DATA.map(item => item.activityName));
    return ['All', ...Array.from(activities)];
  }, []);

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40 backdrop-blur-md bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 p-2 rounded-xl">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 leading-tight">Certificate Verify</h1>
              <p className="text-xs text-slate-500 font-medium">ระบบสืบค้นข้อมูลเกียรติบัตร</p>
            </div>
          </div>
          
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="ค้นหาชื่อ, กิจกรรม หรือเลขที่..."
              className="w-full bg-slate-100 border-none rounded-xl py-3 pl-12 pr-4 text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Statistics Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-100">
            <p className="text-indigo-100 text-sm font-medium mb-1">รวมจำนวนเกียรติบัตร</p>
            <h2 className="text-3xl font-bold">{CERTIFICATE_DATA.reduce((acc, curr) => acc + curr.quantity, 0).toLocaleString()}</h2>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <p className="text-slate-500 text-sm font-medium mb-1">รายการที่พบ</p>
            <h2 className="text-3xl font-bold text-slate-800">{filteredData.length}</h2>
          </div>
          <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
            <p className="text-slate-500 text-sm font-medium mb-1">จำนวนกิจกรรม</p>
            <h2 className="text-3xl font-bold text-slate-800">{activityOptions.length - 1}</h2>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-8 items-center">
          <span className="text-sm font-semibold text-slate-400 mr-2 uppercase tracking-wider">ตัวกรองกิจกรรม:</span>
          {activityOptions.map(activity => (
            <button
              key={activity}
              onClick={() => setActiveFilter(activity)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === activity
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-100'
              }`}
            >
              {activity}
            </button>
          ))}
        </div>

        {/* Results Grid */}
        {filteredData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredData.map(record => (
              <CertificateCard key={record.id} record={record} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-block p-4 bg-slate-50 rounded-full mb-4">
              <svg className="w-12 h-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900">ไม่พบข้อมูลที่ค้นหา</h3>
            <p className="text-slate-500">กรุณาลองค้นหาด้วยคำสำคัญอื่นๆ หรือเปลี่ยนตัวกรอง</p>
          </div>
        )}
      </main>

      {/* AI Assistant FAB */}
      <AIAssistant data={CERTIFICATE_DATA} />

      {/* Footer Info */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 border-t border-slate-100">
        <div className="flex flex-col md:flex-row justify-between items-center text-slate-400 text-sm gap-4">
          <p>© 2026 Certificate Management System. ข้อมูลอัปเดตล่าสุด: {CERTIFICATE_DATA[0].timestamp}</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Contact Admin</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
