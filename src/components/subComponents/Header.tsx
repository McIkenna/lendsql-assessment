import React from 'react';
import { FiSearch, FiBell, FiChevronDown } from 'react-icons/fi';
import styles from "../../css/Header.module.scss";
import logoImg from "../../assets/Union.png";

const Header: React.FC<{ onSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void; onSearchClicked: () => void }> = ({ onSearchChange, onSearchClicked }) => {


  return (
    <header className={styles.header}>
      <div className={styles.header__logo}>
        <img
          src={logoImg}
          alt="Lendsqr Logo"
          className={styles['header__logo-img']}
        />
        <span className={styles['logo-text']}>
          lendsqr
        </span>
      </div>

      <div className={styles.header__search}>
        <input type="text" placeholder="Search for anything" onChange={onSearchChange}/>
        <button className={styles['header__search-btn']} onClick={onSearchClicked}>
          <FiSearch />
        </button>
      </div>

      <nav className={styles.header__nav}>
        <a href="#docs" className={styles['docs-link']}>Docs</a>
        <span className={styles['bell-icon']}><FiBell /></span>
        <div className={styles['user-profile']}>
          <div className={styles['user-profile__avatar']}>
            AD
          </div>
          <span className={styles['user-profile__name']}>
            Adedeji <FiChevronDown size={14} />
          </span>
        </div>
      </nav>
    </header>
  );
};

export default Header;