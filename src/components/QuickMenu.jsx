import React from 'react';

const menuItems = [
  { id: 1, label: '오시는길', icon: '/old/docs/icon/bx_map.png', description: '박물관 위치 및 교통편 안내' },
  { id: 2, label: '쉬어가기', icon: '/old/docs/icon/lucide-lab_coffee.png', description: '카페 및 편의시설 안내' },
  { id: 3, label: '공간빌리기', icon: '/old/docs/icon/tdesign_building-2.png', description: '대관 서비스 신청' },
];

const QuickMenu = () => {
  return (
    <nav className="quick-menu" aria-label="주요 서비스 바로가기">
      {menuItems.map((item) => (
        <button
          key={item.id}
          className="menu-item"
          aria-label={`${item.label}: ${item.description}`}
          type="button"
        >
          <div className="icon-box" aria-hidden="true">
            <img src={item.icon} alt="" className="menu-icon-img" />
          </div>
          <span className="menu-label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default QuickMenu;
