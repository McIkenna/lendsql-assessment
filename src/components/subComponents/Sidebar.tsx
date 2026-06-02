import React from 'react';
import { useNavigate } from 'react-router';

import { FiUserCheck,FiChevronDown,
  FiUserX
} from 'react-icons/fi';
import { IoHome } from "react-icons/io5";
import { TbMoneybag } from "react-icons/tb";
import { FaRegHandshake, FaCoins } from "react-icons/fa6";
import { GiReceiveMoney, GiGalaxy, GiCartwheel } from "react-icons/gi";

import { PiUsersThreeFill, 
    PiUsersFill, 
    PiBankDuotone, 
    PiBriefcaseDuotone,
    PiClipboardTextDuotone,
PiSignOutBold } from "react-icons/pi";
import { MdOutlineSendToMobile } from "react-icons/md";
import { FaUserCog, FaChartBar, FaSlidersH } from "react-icons/fa";
import { TbPigMoney } from "react-icons/tb";

import { HiPercentBadge } from "react-icons/hi2";

import { LuScroll } from "react-icons/lu";
import styles from "../../css/Sidebar.module.scss";
import data from '../../assets/navItems.json';

const iconMap: Record<string, React.ReactNode> = {
  'Users': <PiUsersFill />,
  'Guarantors': <PiUsersThreeFill />,
  'Loans': <TbMoneybag />,
  'Decision Models': <FaRegHandshake />,
  'Savings': <TbPigMoney />,
  'Loan Requests': <GiReceiveMoney />,
  'Whitelist': <FiUserCheck />,
  'Karma': <FiUserX />,
  'Organization': <PiBriefcaseDuotone />,
  'Loan Products': <GiReceiveMoney />,
  'Savings Products': <PiBankDuotone />,
  'Fees and Charges': <FaCoins />,
  'Transactions': <MdOutlineSendToMobile />,
  'Services': <GiGalaxy />,
  'Service Account': <FaUserCog />,
  'Settlements': <LuScroll />,
  'Reports': <FaChartBar />,
  'Preferences': <FaSlidersH />,
  'Fees and Pricing': <HiPercentBadge />,
  'Audit Logs': <PiClipboardTextDuotone />,
  'System Messages': <GiCartwheel />,
  'System Users': <FaUserCog />

};

interface SidebarProps {
  activeItem: string;
  onItemClick: (item: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeItem, onItemClick }) => {
    const navigate = useNavigate();

    const logoutHandler = () => {
        navigate('/');
    }
    const handleDashboardClick = () => {
        onItemClick('Dashboard');
        navigate('/dashboard');
    }
  return (
    <aside className={styles.sidebar}>
      <div className={styles['sidebar__switch-org']}>
        <PiBriefcaseDuotone className={styles.icon} />
        Switch Organization
        <FiChevronDown style={{ marginLeft: 'auto' }} />
      </div>

      <div
        className={`${styles['sidebar__dashboard']} ${activeItem === 'Dashboard' ? styles['sidebar__item--active'] : ''}`}
        onClick={handleDashboardClick}
      >
        <IoHome className={styles.icon} />
        Dashboard
      </div>

      <div className={styles.sidebar__section}>
        <p className={styles['sidebar__section-title']}>Customers</p>
        {data.navItems.customers.map(item => (
          <div
            key={item}
            className={`${styles['sidebar__item']} ${activeItem === item ? styles['sidebar__item--active'] : ''}`}
            onClick={() => onItemClick(item)}
          >
            <span className={styles.icon}>{iconMap[item]}</span>
            {item}
          </div>
        ))}
      </div>

      <div className={styles.sidebar__section}>
        <p className={styles['sidebar__section-title']}>Businesses</p>
        {data.navItems.businesses.map(item => (
          <div
            key={item}
            className={`${styles['sidebar__item']} ${activeItem === item ? styles['sidebar__item--active'] : ''}`}
            onClick={() => onItemClick(item)}
          >
            <span className={styles.icon}>{iconMap[item]}</span>
            {item}
          </div>
        ))}
      </div>

      <div className={styles.sidebar__section}>
        <p className={styles['sidebar__section-title']}>Settings</p>
        {data.navItems.settings.map(item => (
          <div
            key={item}
            className={`${styles['sidebar__item']} ${activeItem === item ? styles['sidebar__item--active'] : ''}`}
            onClick={() => onItemClick(item)}
          >
            <span className={styles.icon}>{iconMap[item]}</span>
            {item}
          </div>
        ))}
      </div>
      <hr className={styles.sidebar__divider} />
      <div className={styles.sidebar__section}>
        <div className={styles.sidebar__logout} onClick={logoutHandler}>
          <PiSignOutBold className={styles.icon} />
          Logout
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;