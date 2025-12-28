
import React from 'react';

const Benefits: React.FC = () => {
  const benefits = [
    {
      icon: 'fa-fire-alt',
      title: '🔥 Giữ ấm cơ thể',
      desc: 'Gừng non có tính ấm tự nhiên, giúp làm ấm cơ thể, hỗ trợ lưu thông khí huyết, đặc biệt phù hợp khi trời lạnh, mưa nhiều hoặc khi cơ thể mệt mỏi.'
    },
    {
      icon: 'fa-wind',
      title: '🍯 Dịu cổ họng, dễ chịu',
      desc: 'Sự kết hợp giữa gừng non và mật ong giúp làm dịu cổ họng, mang lại cảm giác dễ chịu, giảm khô rát khi thời tiết thay đổi hoặc sau khi nói nhiều.'
    },
    {
      icon: 'fa-utensils',
      title: '🍽️ Hỗ trợ tiêu hóa',
      desc: 'Gừng non giúp kích thích hệ tiêu hóa hoạt động tốt hơn, giảm cảm giác đầy bụng, khó tiêu sau bữa ăn, đặc biệt khi ăn nhiều đồ dầu mỡ.'
    },
    {
      icon: 'fa-leaf',
      title: '🌱 Nguyên liệu tự nhiên',
      desc: 'Được làm từ gừng non tươi kết hợp mật ong sạch, không chất bảo quản hay hương liệu nhân tạo, mang đến sự an tâm tuyệt đối khi sử dụng.'
    },
    {
      icon: 'fa-smile-beam',
      title: '😌 Giúp cơ thể thư giãn',
      desc: 'Hương cay nhẹ tự nhiên giúp tinh thần tỉnh táo, giảm cảm giác buồn nôn, mệt mỏi, tạo cảm giác thư giãn sau ngày dài làm việc.'
    },
    {
      icon: 'fa-gift',
      title: '🎁 Phù hợp làm quà tặng',
      desc: 'Hương vị hài hòa, dễ dùng cho mọi độ tuổi, bao bì tinh tế, là món quà biếu ý nghĩa trong các dịp lễ tết hoặc thăm hỏi sức khỏe.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-4xl font-bold mb-4 serif italic text-amber-900">Món Quà Cho Sức Khỏe</h2>
        <div className="w-20 h-1 bg-amber-500 mx-auto mb-6"></div>
        <p className="text-stone-600 text-lg">
          Không chỉ ngon, gừng non sấy dẻo mật ong Mok Anh còn là "người bạn" đồng hành chăm sóc sức khỏe cho cả gia đình bạn.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {benefits.map((b, idx) => (
          <div key={idx} className="p-8 bg-white rounded-3xl border border-orange-50 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors">
              <i className={`fas ${b.icon} text-xl text-amber-700 group-hover:text-white transition-colors`}></i>
            </div>
            <h3 className="text-xl font-bold mb-4 text-stone-800">{b.title}</h3>
            <p className="text-stone-600 leading-relaxed text-sm">
              {b.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="relative overflow-hidden rounded-3xl h-64 shadow-lg group">
          <img 
            src="https://images.unsplash.com/photo-1608039829572-7852bf5c7c00?auto=format&fit=crop&q=80&w=1200" 
            alt="Thưởng thức trà" 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/20 flex items-end p-8">
            <span className="text-white font-bold text-xl italic serif">Khoảnh khắc thư giãn</span>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-3xl h-64 shadow-lg group">
          <img 
            src="https://images.unsplash.com/photo-1544333323-537f818ecf39?auto=format&fit=crop&q=80&w=1200" 
            alt="Gừng sấy mật ong" 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/20 flex items-end p-8">
            <span className="text-white font-bold text-xl italic serif">Tinh hoa quà tặng</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
