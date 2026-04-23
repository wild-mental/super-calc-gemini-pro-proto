import { AlertCircle as AlertIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Compare() {
  const navigate = useNavigate();
  const dummyProducts = [
    { id: 1, brand: 'Thorne', name: 'Niacinamide (NMN Alternative)', dose: '1캡슐', dailyCost: 350, finalPrice: 21000 },
    { id: 2, brand: 'Life Extension', name: 'NAD+ Cell Regenerator', dose: '1캡슐', dailyCost: 420, finalPrice: 25200 },
    { id: 3, brand: 'Now Foods', name: 'NMN 1000mg', dose: '2정', dailyCost: 280, finalPrice: 16800 },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-8">
      <div className="bg-white px-4 py-4 border-b">
        <h2 className="text-lg font-bold">"NMN" · 총 3건</h2>
      </div>

      <div className="bg-warning/20 text-warning px-4 py-3 flex items-start gap-2 text-sm border-b border-warning/30">
        <AlertIcon className="w-5 h-5 shrink-0 mt-0.5" />
        <p>
          <span className="font-semibold text-black">쿠팡 가격은 [2026-04-23 15:30] 기준입니다.</span><br/>
          실시간 가격은 구매처에서 확인해주세요.
        </p>
      </div>

      <div className="p-4 flex flex-col gap-4">
        {dummyProducts.map(product => (
          <div 
            key={product.id} 
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 cursor-pointer hover:border-primary transition-colors"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            <div className="flex gap-4">
              <div className="w-20 h-20 bg-gray-100 rounded-lg shrink-0 flex items-center justify-center text-xs text-gray-400">
                Image
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 font-medium mb-1">{product.brand}</p>
                <h3 className="text-sm font-bold text-gray-900 leading-tight mb-2">{product.name}</h3>
                <span className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">1회 용량: {product.dose}</span>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-50 flex items-end justify-between">
              <div>
                <p className="text-xs text-gray-500 mb-1">1일 단가</p>
                <p className="text-2xl font-black text-primary">₩{product.dailyCost} <span className="text-sm font-normal text-gray-500">/ 1일</span></p>
                <p className="text-sm text-gray-400 mt-1">실지불가: ₩{product.finalPrice.toLocaleString()}</p>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); alert('구매처로 이동합니다.'); }}
                className="bg-primary text-white font-bold py-2 px-4 rounded-lg text-sm"
              >
                최저가 구매
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {/* Bottom CTA for Unregistered */}
      <div className="px-4 mt-4">
        <button className="w-full bg-white border border-gray-200 text-gray-700 font-semibold py-4 rounded-xl shadow-sm flex justify-center items-center gap-2">
          찾으시는 제품이 없나요? <span className="text-primary">제품 등록 요청하기</span>
        </button>
      </div>
    </div>
  );
}
