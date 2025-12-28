
import React from 'react';

const Gallery: React.FC = () => {
  const images = [
    { url: 'https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&q=80&w=800', title: 'Cận cảnh gừng dẻo' },
    { url: 'https://images.unsplash.com/photo-1599940824399-b87987cb9723?auto=format&fit=crop&q=80&w=800', title: 'Nguyên liệu gừng tươi' },
    { url: 'https://images.unsplash.com/photo-1589733429478-c560c24b0b92?auto=format&fit=crop&q=80&w=800', title: 'Mật ong nguyên chất' },
    { url: 'https://images.unsplash.com/photo-1544333323-537f818ecf39?auto=format&fit=crop&q=80&w=800', title: 'Đóng gói tinh tế' },
    { url: 'https://images.unsplash.com/photo-1608039829572-7852bf5c7c00?auto=format&fit=crop&q=80&w=800', title: 'Thưởng thức cùng trà' },
    { url: 'https://images.unsplash.com/photo-1615485500704-a1a90f482c61?auto=format&fit=crop&q=80&w=800', title: 'Sản phẩm Mok Anh' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4 serif italic text-amber-900">Hình Ảnh Thực Tế</h2>
        <p className="text-stone-500">Gừng Mok Anh không chỉ ngon mà còn đẹp mắt cho mọi góc nhìn.</p>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {images.map((img, idx) => (
          <div key={idx} className="break-inside-avoid relative group overflow-hidden rounded-2xl shadow-lg">
            <img 
              src={img.url} 
              alt={img.title} 
              className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <p className="text-white font-medium italic">{img.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
