import { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [query, setQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const dummyResults = ['NMN 1000mg', 'NMN 부스터', 'NMN & Resveratrol'];
  const quickChips = ['비타민C', '오메가3', '마그네슘', 'NMN', '유산균'];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query) navigate('/compare');
  };

  return (
    <div className="p-6 flex flex-col gap-8">
      <div className="mt-8">
        <h1 className="text-3xl font-bold text-gray-900 leading-tight">
          영양제의 <span className="text-primary">진짜 가격</span>을<br />찾아보세요
        </h1>
        <p className="text-gray-500 mt-2">광고 없는 객관적인 성분 단가 비교</p>
      </div>

      <div className="relative z-20">
        <form onSubmit={handleSearch} className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            className="w-full border-2 border-primary rounded-xl py-4 pl-12 pr-4 text-lg focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-sm"
            placeholder="성분명 또는 제품명 검색"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowDropdown(e.target.value.length > 0);
            }}
            onFocus={() => setShowDropdown(query.length > 0)}
          />
        </form>

        {showDropdown && (
          <div className="absolute w-full mt-2 bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden flex flex-col">
            {dummyResults.map((item, idx) => (
              <button 
                key={idx} 
                onClick={() => navigate('/compare')}
                className="text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-50 last:border-0"
              >
                <span className="font-semibold text-primary">{query}</span>
                {item.replace('NMN', '')}
              </button>
            ))}
            <div className="bg-muted p-3 text-center text-sm text-gray-600">
              찾으시는 성분이 없나요?{' '}
              <button className="text-primary font-bold underline">제품 등록 요청하기</button>
            </div>
          </div>
        )}
      </div>

      <div>
        <h3 className="text-sm font-semibold text-gray-700 mb-3">인기 검색 성분</h3>
        <div className="flex flex-wrap gap-2">
          {quickChips.map((chip) => (
            <button 
              key={chip}
              onClick={() => { setQuery(chip); navigate('/compare'); }}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
