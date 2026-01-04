
import React from 'react';
import hinhbia from '@images/hinhbia.jpg';

interface HeroProps {
  onNavigate: (view: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative bg-white pt-24 pb-16 overflow-hidden">
      {/* Container chính cho Banner */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative group">
          {/* Khung ảnh chính */}
          <div className="relative overflow-hidden rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-amber-50">
            <img 
              src={hinhbia}
              alt="Mok Anh - Gừng Non Sấy Dẻo Mật Ong" 
              className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-[1.02]"
            />
            
            {/* Lớp phủ gradient trang trí nhẹ nhàng ở các cạnh */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent pointer-events-none"></div>
          </div>

          {/* Badge nổi bật đè lên ảnh (Chỉ hiện trên desktop) */}
          <div className="absolute -bottom-6 -right-6 bg-amber-600 text-white p-6 rounded-2xl shadow-xl hidden lg:block transform rotate-3 hover:rotate-0 transition-transform cursor-default z-20">
            <p className="text-xs font-bold uppercase tracking-widest mb-1">Đặc sản</p>
            <p className="text-2xl font-bold serif italic leading-none">An Giang</p>
          </div>
        </div>

        {/* Nội dung giới thiệu bên dưới ảnh */}
        <div className="mt-16 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center space-x-2 px-4 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-bold tracking-[0.2em] uppercase mb-8 border border-amber-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span>Tinh hoa quà tặng thủ công</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight serif italic text-stone-900">
            Gừng Non Sấy Dẻo <span className="text-amber-600">Mật Ong</span>
          </h1>
          
          <p className="text-lg md:text-xl text-stone-600 mb-12 leading-relaxed font-medium">
            Món quà nồng ấm từ thiên nhiên, kết hợp vị cay thanh của gừng non tuyển chọn 
            và vị ngọt dịu từ mật ong rừng nguyên chất. Sản phẩm tâm huyết từ <span className="text-amber-700 font-bold">Mok Anh</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button 
              onClick={() => onNavigate('contact')}
              className="px-12 py-5 bg-amber-600 hover:bg-amber-700 text-white rounded-2xl font-bold transition-all hover:scale-105 shadow-xl shadow-amber-100 flex items-center justify-center group"
            >
              <i className="fas fa-shopping-basket mr-3 group-hover:animate-bounce"></i>
              Đặt mua sản phẩm
            </button>
            <button 
              onClick={() => onNavigate('benefits')}
              className="px-12 py-5 bg-white border-2 border-amber-100 text-amber-800 rounded-2xl font-bold transition-all hover:bg-amber-50 flex items-center justify-center"
            >
              Xem lợi ích sức khỏe
            </button>
          </div>

          {/* Các cam kết ngắn gọn */}
          <div className="mt-16 flex flex-wrap justify-center gap-10 border-t border-amber-50 pt-10">
            <div className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center group-hover:bg-green-100 transition-colors">
                <i className="fas fa-leaf text-green-600"></i>
              </div>
              <span className="text-sm font-bold text-stone-500 uppercase tracking-wider">Tự nhiên 100%</span>
            </div>
            <div className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center group-hover:bg-orange-100 transition-colors">
                <i className="fas fa-shield-alt text-orange-600"></i>
              </div>
              <span className="text-sm font-bold text-stone-500 uppercase tracking-wider">Không đường hóa học</span>
            </div>
            <div className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                <i className="fas fa-hand-holding-heart text-amber-600"></i>
              </div>
              <span className="text-sm font-bold text-stone-500 uppercase tracking-wider">Làm tay thủ công</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trang trí nền */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-10 w-64 h-64 bg-amber-100 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-orange-100 rounded-full blur-3xl"></div>
      </div>
    </div>
  );
};

export default Hero;
