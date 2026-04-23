import { useState } from 'react';
import { Share2, CheckCircle, HelpCircle, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';

export default function ProductDetail() {
  const [showEvidence, setShowEvidence] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);

  const triggerToast = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="bg-gray-50 min-h-screen relative pb-24">
      {/* Product Header */}
      <div className="bg-white p-6">
        <div className="w-full h-48 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400 mb-6">
          Product Image Placeholder
        </div>
        <p className="text-sm font-semibold text-gray-500 mb-2">Thorne Research</p>
        <h1 className="text-2xl font-bold text-gray-900 leading-tight mb-4">Niacinamide (NMN Alternative) 500mg</h1>
        
        {/* Badges Section */}
        <div className="flex flex-col gap-2 mb-6">
          <h3 className="text-sm font-bold text-gray-700">식약처 인증 등급</h3>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success/10 text-success text-sm font-bold">
              <CheckCircle className="w-4 h-4" /> 인정 (Niacinamide)
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-muted/50 text-gray-600 text-sm font-bold">
              <HelpCircle className="w-4 h-4" /> 식약처 미등재 원료 (NMN)
            </span>
          </div>
        </div>

        {/* Evidence Accordion */}
        <div className="border border-gray-200 rounded-xl overflow-hidden mb-6">
          <button 
            onClick={() => setShowEvidence(!showEvidence)}
            className="w-full bg-gray-50 px-4 py-3 flex justify-between items-center font-semibold text-gray-700"
          >
            인증 근거 확인 {showEvidence ? <ChevronUp className="w-5 h-5"/> : <ChevronDown className="w-5 h-5"/>}
          </button>
          {showEvidence && (
            <div className="p-4 text-sm text-gray-600 bg-white">
              <p className="mb-2"><strong>Niacinamide:</strong> 건강기능식품 공전 제 2023-10호 기준 영양성분으로 등재됨.</p>
              <p><strong>NMN:</strong> 현재 국내 건강기능식품 원료로 등록되지 않아 해외 직구로만 구매 가능함.</p>
              <button className="mt-3 text-primary font-semibold underline text-xs">[출처 확인]</button>
            </div>
          )}
        </div>

        {/* Ingredient Table */}
        <div className="mb-6">
          <h3 className="text-sm font-bold text-gray-700 mb-2">주요 성분표 (1캡슐 기준)</h3>
          <div className="border border-gray-200 rounded-lg overflow-hidden text-sm">
            <div className="flex border-b border-gray-200 bg-gray-50 font-semibold text-gray-700">
              <div className="flex-1 p-2 border-r border-gray-200">성분명</div>
              <div className="w-24 p-2 text-right">함량</div>
            </div>
            <div className="flex border-b border-gray-200">
              <div className="flex-1 p-2 border-r border-gray-200">Niacinamide</div>
              <div className="w-24 p-2 text-right">500mg</div>
            </div>
            <div className="flex">
              <div className="flex-1 p-2 border-r border-gray-200 text-gray-500">Other ingredients</div>
              <div className="w-24 p-2 text-right text-gray-500">-</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-200 p-4 pb-safe flex items-center justify-between z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div>
          <p className="text-xs text-gray-500 mb-0.5">1일 단가</p>
          <p className="text-2xl font-black text-primary leading-none">₩350</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => triggerToast()}
            className="w-12 h-12 flex items-center justify-center border border-gray-200 rounded-xl text-gray-600"
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button className="h-12 px-8 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/30">
            최저가 구매
          </button>
        </div>
      </div>

      {/* Action Triggers for Overlays (Demo purposes) */}
      <div className="p-4 flex flex-wrap gap-2">
        <button onClick={() => setShowRegistration(true)} className="text-xs bg-gray-200 px-3 py-2 rounded">미등록 성분 요청 모달</button>
        <button onClick={() => setShowErrorModal(true)} className="text-xs bg-gray-200 px-3 py-2 rounded">데이터 오류 신고 모달</button>
      </div>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 w-[90%] bg-gray-900 text-white px-4 py-3 rounded-lg shadow-xl flex items-center gap-3 z-50 animate-in slide-in-from-bottom-5">
          <CheckCircle className="text-success w-5 h-5" />
          <p className="text-sm font-medium">카카오톡 공유 링크가 복사되었습니다.</p>
        </div>
      )}

      {/* Registration Bottom Sheet */}
      {showRegistration && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowRegistration(false)} />
          <div className="relative bg-white w-full rounded-t-2xl p-6 pb-safe animate-in slide-in-from-bottom-full">
            <h2 className="text-xl font-bold mb-4">찾으시는 성분이 아직 등록되지 않았어요</h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1">성분명</label>
                <input type="text" value="NMN" disabled className="w-full bg-gray-100 border border-gray-200 rounded-lg p-3 text-gray-500" />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1">이메일 (선택)</label>
                <input type="email" placeholder="등록 시 알림을 받으실 이메일" className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-primary/50 outline-none" />
              </div>
              <button 
                onClick={() => { setShowRegistration(false); triggerToast(); }}
                className="w-full bg-primary text-white font-bold py-4 rounded-xl mt-2"
              >
                제출하기
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Report Modal */}
      {showErrorModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowErrorModal(false)} />
          <div className="relative bg-white w-full max-w-sm rounded-2xl p-6 animate-in zoom-in-95">
            <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-destructive" />
              정보 오류 신고
            </h2>
            <p className="text-sm text-gray-600 mb-4">어떤 정보가 잘못되었나요?</p>
            <textarea className="w-full border border-gray-300 rounded-lg p-3 h-24 resize-none focus:ring-2 focus:ring-primary/50 outline-none mb-4" placeholder="예: 가격이 다릅니다, 성분 함량이 틀립니다."></textarea>
            <div className="flex gap-2">
              <button onClick={() => setShowErrorModal(false)} className="flex-1 bg-gray-100 text-gray-700 font-bold py-3 rounded-xl">취소</button>
              <button onClick={() => { setShowErrorModal(false); triggerToast(); }} className="flex-1 bg-primary text-white font-bold py-3 rounded-xl">신고하기</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
