import { Link } from 'react-router-dom';
import mapIcon from '../../public/docs/icon/bx_map.png';
import coffeeIcon from '../../public/docs/icon/lucide-lab_coffee.png';
import buildingIcon from '../../public/docs/icon/tdesign_building-2.png';

const menuItems = [
  { id: 1, label: '오시는길', icon: mapIcon, description: '박물관 위치 및 교통편 안내', path: '/directions' },
  { id: 2, label: '쉬어가기', icon: coffeeIcon, description: '카페 및 편의시설 안내', path: '/rest' },
  { id: 3, label: '공간빌리기', icon: buildingIcon, description: '대관 서비스 신청', path: '/rental' },
];

const QuickMenu = () => {
  return (
    <nav className="quick-menu" aria-label="주요 서비스 바로가기">
      {menuItems.map((item) => (
        <Link
          key={item.id}
          to={item.path}
          className="menu-item"
          aria-label={`${item.label}: ${item.description}`}
          style={{ textDecoration: 'none' }}
        >
          <div className="icon-box" aria-hidden="true">
            <img src={item.icon} alt="" className="menu-icon-img" />
          </div>
          <span className="menu-label">{item.label}</span>
        </Link>
      ))}
    </nav>
  );
};

export default QuickMenu;
