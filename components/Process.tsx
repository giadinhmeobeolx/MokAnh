
import React from 'react';

const Process: React.FC = () => {
  const steps = [
    {
      title: 'Tuyển chọn Gừng',
      desc: 'Chỉ chọn gừng non đủ ngày tuổi, không quá già để tránh xơ, cũng không quá non để giữ vị cay đặc trưng.'
    },
    {
      title: 'Sơ chế & Thái lát',
      desc: 'Gừng được rửa sạch hoàn toàn thủ công, thái lát mỏng vừa phải để cảm nhận độ dẻo sau khi sấy.'
    },
    {
      title: 'Thẩm thấu Mật ong',
      desc: 'Từng lát gừng được ngâm ủ trong mật ong hoa nhãn nguyên chất từ 12-24 giờ để thấm sâu vị ngọt.'
    },
    {
      title: 'Sấy dẻo công nghệ thấp',
      desc: 'Sấy ở nhiệt độ ổn định để giữ trọn dưỡng chất và màu sắc hổ phách tự nhiên của gừng.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between mb-16">
        <div className="max-w-xl mb-8 md:mb-0">
          <h2 className="text-4xl font-bold mb-4 serif italic text-amber-900">Quy Trình Thủ Công</h2>
          <p className="text-stone-600 text-lg">
            Mỗi miếng gừng mang thương hiệu <span className="font-bold text-amber-800">Mok Anh</span> đều trải qua quy trình chế biến tỉ mỉ, trân trọng như làm cho chính người thân của mình.
          </p>
        </div>
        <div className="hidden md:block">
          <i className="fas fa-hand-sparkles text-amber-200 text-8xl"></i>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4 relative">
        {/* Connection Line (Desktop) */}
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-amber-100 -translate-y-1/2 hidden md:block z-0"></div>
        
        {steps.map((step, idx) => (
          <div key={idx} className="relative z-10 flex flex-col items-center text-center px-4">
            <div className="w-12 h-12 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-xl mb-6 shadow-lg shadow-amber-200 border-4 border-white">
              {idx + 1}
            </div>
            <h3 className="text-lg font-bold mb-3 text-stone-800">{step.title}</h3>
            <p className="text-sm text-stone-500 leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Process;
