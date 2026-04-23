import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="p-6 bg-white min-h-screen">
      <div className="mt-8 mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">회원가입</h1>
        <p className="text-gray-500 text-sm">Super-Calc는 마케팅 정보 수신 동의를 강요하지 않습니다.</p>
      </div>

      <form onSubmit={handleSignup} className="flex flex-col gap-6">
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">이메일</label>
          <input 
            type="email" 
            required 
            placeholder="example@email.com" 
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-primary/50 outline-none" 
          />
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">비밀번호</label>
          <input 
            type="password" 
            required 
            placeholder="8자리 이상" 
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-primary/50 outline-none" 
          />
        </div>

        {/* Zero Marketing Verification */}
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 mt-4">
          <h3 className="font-bold text-gray-900 text-sm mb-3">약관 동의</h3>
          <div className="flex flex-col gap-3 text-sm text-gray-700">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" required className="w-4 h-4 text-primary accent-primary" />
              <span>[필수] 서비스 이용약관 동의</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" required className="w-4 h-4 text-primary accent-primary" />
              <span>[필수] 개인정보 수집 및 이용 동의</span>
            </label>
            <div className="flex items-center gap-2 mt-2 pt-3 border-t border-gray-200">
              <span className="bg-success text-white text-[10px] px-1.5 py-0.5 rounded font-bold">ZERO</span>
              <span className="text-gray-500 text-xs">본 서비스는 광고성 정보 수신 동의 항목이 없습니다.</span>
            </div>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-primary text-white font-bold py-4 rounded-xl mt-4 shadow-lg shadow-primary/20"
        >
          가입 완료하기
        </button>
      </form>
    </div>
  );
}
