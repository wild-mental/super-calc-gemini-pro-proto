import { useState } from 'react';

export default function Admin() {
  const [tab, setTab] = useState<'requests' | 'reports'>('requests');

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-primary text-white p-4">
        <h1 className="text-lg font-bold">Admin Dashboard</h1>
        <p className="text-primary-foreground/80 text-xs">Role: Super Admin</p>
      </div>

      <div className="flex border-b border-gray-200 bg-white">
        <button 
          onClick={() => setTab('requests')}
          className={`flex-1 py-3 text-sm font-bold ${tab === 'requests' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}
        >
          제품 등록 요청
        </button>
        <button 
          onClick={() => setTab('reports')}
          className={`flex-1 py-3 text-sm font-bold ${tab === 'reports' ? 'text-primary border-b-2 border-primary' : 'text-gray-500'}`}
        >
          오류 신고 관리
        </button>
      </div>

      <div className="p-4">
        {tab === 'requests' ? (
          <div className="flex flex-col gap-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-warning/20 text-warning text-xs px-2 py-1 rounded font-bold">대기중</span>
                  <span className="text-xs text-gray-400">2026-04-23</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1">NMN 부스터</h3>
                <p className="text-sm text-gray-600 mb-3">요청자: user{i}@example.com</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-gray-100 text-gray-700 text-sm font-semibold py-2 rounded">거절</button>
                  <button className="flex-1 bg-primary text-white text-sm font-semibold py-2 rounded">처리완료</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {[1, 2].map((i) => (
              <div key={i} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-destructive/10 text-destructive text-xs px-2 py-1 rounded font-bold">미확인</span>
                  <span className="text-xs text-gray-400">2026-04-23</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-1">성분 함량 오류</h3>
                <p className="text-sm text-gray-600 mb-3 border bg-gray-50 p-2 rounded">"Niacinamide 함량이 500mg가 아니라 250mg입니다. 수정해주세요."</p>
                <div className="flex gap-2">
                  <button className="flex-1 bg-gray-100 text-gray-700 text-sm font-semibold py-2 rounded">반려</button>
                  <button className="flex-1 bg-primary text-white text-sm font-semibold py-2 rounded">수정하기</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
