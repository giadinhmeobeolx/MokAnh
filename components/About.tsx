
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="absolute -top-6 -left-6 w-32 h-32 bg-amber-100 rounded-full z-0"></div>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-orange-100 rounded-full z-0"></div>
          <div className="grid grid-cols-2 gap-4 relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&q=80&w=800" 
              alt="Sản phẩm Mok Anh" 
              className="w-full rounded-2xl shadow-xl border-4 border-white"
            />
            <img 
              src="https://images.unsplash.com/photo-1589733429478-c560c24b0b92?auto=format&fit=crop&q=80&w=800" 
              alt="Mật ong rừng" 
              className="w-full rounded-2xl shadow-xl border-4 border-white mt-8"
            />
          </div>
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white px-8 py-4 rounded-xl shadow-lg z-20 flex items-center space-x-3 border border-amber-50">
            <span className="text-amber-600 font-bold text-3xl">100%</span>
            <span className="text-stone-500 text-sm font-medium leading-tight uppercase">Tự nhiên<br/>Thủ công</span>
          </div>
        </div>

        <div className="md:pl-8">
          <div className="inline-block px-4 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-bold tracking-wider mb-4 border border-amber-200 uppercase">
            Món quà từ thiên nhiên
          </div>
          <h2 className="text-4xl font-bold mb-6 text-stone-900 serif italic">Gừng Non & Mật Ong: <br/><span className="text-amber-700">Sản phẩm Mok Anh</span></h2>
          <p className="text-stone-600 mb-6 text-lg leading-relaxed">
            <span className="font-bold text-amber-800 italic serif">Mok Anh</span> là sự kết hợp tinh tế giữa gừng non tươi ngon và mật ong rừng nguyên chất. Từng miếng gừng được tuyển chọn khi còn giòn tan, ít xơ, mang vị cay nhẹ nồng ấm.
          </p>
          <p className="text-stone-600 mb-8 text-lg leading-relaxed">
            Được chế biến theo phương pháp thủ công truyền thống, sản phẩm giữ trọn vẹn hương vị tự nhiên, mang lại cảm giác dễ chịu và tốt cho sức khỏe người dùng, đặc biệt trong những ngày thời tiết giao mùa.
          </p>
          
          <ul className="space-y-4 mb-10">
            {[
              "Không chất bảo quản hóa học",
              "Mật ong rừng nguyên chất",
              "Gừng non sạch từ nhà vườn",
              "Vị ngọt thanh, cay dịu đặc trưng"
            ].map((item, idx) => (
              <li key={idx} className="flex items-center space-x-3 text-stone-700 font-medium">
                <i className="fas fa-check-circle text-amber-500"></i>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
