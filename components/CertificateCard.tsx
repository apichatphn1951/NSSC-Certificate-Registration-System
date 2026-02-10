
import React from 'react';
import { CertificateRecord } from '../types';

interface CertificateCardProps {
  record: CertificateRecord;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({ record }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 hover:shadow-md transition-all duration-300 group">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-indigo-50 rounded-lg group-hover:bg-indigo-100 transition-colors">
          <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <span className="text-sm font-bold px-3 py-1.5 bg-slate-100 text-slate-700 rounded-full border border-slate-200">
          เลขที่ {record.certNumber}
        </span>
      </div>
      
      <h3 className="text-lg font-bold text-slate-800 mb-1">
        {record.title}{record.firstName} {record.lastName}
      </h3>
      <p className="text-sm text-indigo-600 font-medium mb-4">{record.activityName}</p>
      
      <div className="space-y-2 border-t border-slate-50 pt-4">
        <div className="flex items-center text-sm text-slate-600">
          <svg className="w-4 h-4 mr-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
          <span>จำนวน: {record.quantity} ใบ</span>
        </div>
        <div className="flex items-center text-sm text-slate-600">
          <svg className="w-4 h-4 mr-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span>{record.phone}</span>
        </div>
        <div className="flex items-center text-sm text-slate-500">
          <svg className="w-4 h-4 mr-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="text-xs">บันทึกเมื่อ: {record.timestamp}</span>
        </div>
      </div>
    </div>
  );
};
