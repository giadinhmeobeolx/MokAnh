
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', phone: '', note: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormState({ name: '', phone: '', note: '' });
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
        {/* Info Side - Pumpkin Orange (orange-600) */}
        <div className="lg:w-1/3 bg-orange-600 p-12 text-white">
          <h2 className="text-3xl font-bold mb-8 serif italic">Thưởng Thức Ngay</h2>
          <p className="text-orange-50 mb-10 leading-relaxed">
            Hãy để sản phẩm gừng sấy Mok Anh mang hơi ấm đến gia đình bạn. Chúng tôi nhận giao hàng tận nơi trên toàn quốc.
          </p>

          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <i className="fas fa-phone-alt mt-1 text-orange-200"></i>
              <div>
                <p className="font-bold text-sm uppercase tracking-wider text-orange-100">Hotline / Zalo</p>
                <p className="text-xl">0932900200</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <i className="fas fa-map-marker-alt mt-1 text-orange-200"></i>
              <div>
                <p className="font-bold text-sm uppercase tracking-wider text-orange-100">Địa chỉ</p>
                <p>Tp. Long Xuyên, Tỉnh An Giang</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <i className="fas fa-envelope mt-1 text-orange-200"></i>
              <div>
                <p className="font-bold text-sm uppercase tracking-wider text-orange-100">Email</p>
                <p>giadinhmeobeolx@gmail.com</p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-12 border-t border-orange-500/50">
            <p className="text-orange-100 text-sm italic font-light">"Gói trọn chân tình trong từng lát gừng."</p>
          </div>
        </div>

        {/* Form Side */}
        <div className="lg:w-2/3 p-12 bg-yellow-50/30">
          {isSent ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-4xl">
                <i className="fas fa-check"></i>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-stone-900 mb-2">Gửi thông tin thành công!</h3>
                <p className="text-stone-500">Chúng tôi sẽ gọi lại cho bạn sớm nhất để xác nhận đơn hàng.</p>
              </div>
              <button 
                onClick={() => setIsSent(false)}
                className="text-orange-700 font-bold hover:underline"
              >
                Gửi thêm yêu cầu khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 uppercase tracking-wide">Họ và tên</label>
                  <input 
                    required
                    type="text" 
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                    placeholder="Nguyễn Văn A" 
                    className="w-full px-4 py-3 rounded-xl border border-amber-200 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all bg-white"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-stone-700 uppercase tracking-wide">Số điện thoại</label>
                  <input 
                    required
                    type="tel" 
                    value={formState.phone}
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                    placeholder="0932 xxx xxx" 
                    className="w-full px-4 py-3 rounded-xl border border-amber-200 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all bg-white"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-stone-700 uppercase tracking-wide">Số lượng / Yêu cầu</label>
                <textarea 
                  rows={4}
                  value={formState.note}
                  onChange={(e) => setFormState({...formState, note: e.target.value})}
                  placeholder="VD: 3 hộp gừng sấy dẻo, gửi về địa chỉ..." 
                  className="w-full px-4 py-3 rounded-xl border border-amber-200 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all bg-white"
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full md:w-auto px-10 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-orange-200 disabled:opacity-50 flex items-center justify-center"
              >
                {isSubmitting ? (
                  <><i className="fas fa-spinner fa-spin mr-2"></i> Đang xử lý...</>
                ) : (
                  'Xác nhận đặt hàng'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
