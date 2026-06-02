import React, { useState } from 'react';
import { FiArrowLeft, FiUser } from 'react-icons/fi';
import styles from '../../css/UserDetail.module.scss';
import type { UserDetailProps } from './Types';
import { IoIosStar, IoIosStarOutline } from "react-icons/io";


const TABS = ['General Details', 'Documents', 'Bank Details', 'Loans', 'Savings', 'App and System'];

const StarRating: React.FC<{ tier: number }> = ({ tier }) => (
  <div className={styles.stars}>
    {[1, 2, 3].map(i => (
      <span key={i} className={styles.filled }>{i <= tier ? <IoIosStar /> : <IoIosStarOutline />}</span>
    ))}
  </div>
);

const UserDetail: React.FC<UserDetailProps> = ({ user, onBack }) => {
  const [activeTab, setActiveTab] = useState('General Details');

  const getFormattedAmount = (amount: number) => {
    return amount.toLocaleString('en-NG', {
      style: 'currency',
      currency: 'NGN',
    });
  };

  const getFormattedIncome = (income: string) => {
    const splitIncome = income.split('-').map(part => part.trim());
    const minIncome = parseFloat(splitIncome[0]);
    const maxIncome = parseFloat(splitIncome[1]);
    if (isNaN(minIncome)) return income; // Return original string if parsing fails

    const incomeRange = `${getFormattedAmount(minIncome)} - ${getFormattedAmount(maxIncome)}`;
    return incomeRange;
  };

  return (
    <div className={styles.detailPage}>
      {/* Back button */}
      <button className={styles.backBtn} onClick={onBack}>
        <FiArrowLeft /> Back to Users
      </button>

      {/* Top bar: title + action buttons */}
      <div className={styles.topBar}>
        <h1>User Details</h1>
        <div className={styles.actions}>
          <button className={styles.blacklistBtn}>Blacklist User</button>
          <button className={styles.activateBtn}>Activate User</button>
        </div>
      </div>

      {/* Profile summary card */}
      <div className={styles.profileCard}>
        <div className={styles.profileTop}>
          <div className={styles.avatar}>
            <FiUser />
          </div>

          <div className={styles.userInfo}>
            <h2>{user.name}</h2>
            <span className={styles.userId}>{user.id}</span>
          </div>

          <div className={styles.tierInfo}>
            <p className={styles.tierLabel}>User's Tier</p>
            <StarRating tier={user.tier} />
          </div>

          <div className={styles.accountInfo}>
            <p className={styles.balance}>{getFormattedAmount(user.accountBalance)}</p>
            <p className={styles.accountNumber}>{user.accountNumber}/<span className={styles.bankName}>{user.bankName} Bank</span></p>
          </div>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          {TABS.map(tab => (
            <div
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.active : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </div>
          ))}
        </div>
      </div>

      {/* Details body */}
      {activeTab === 'General Details' && (
        <div className={styles.detailCard}>
          {/* Personal Information */}
          <div className={styles.section}>
            <h3 className={styles.section__title}>Personal Information</h3>
            <div className={styles.fieldsGrid}>
              <div className={styles.field}>
                <p className={styles.field__label}>Full Name</p>
                <p className={styles.field__value}>{user.name}</p>
              </div>
              <div className={styles.field}>
                <p className={styles.field__label}>Phone Number</p>
                <p className={styles.field__value}>{user.phoneNumber}</p>
              </div>
              <div className={styles.field}>
                <p className={styles.field__label}>Email Address</p>
                <p className={styles.field__value}>{user.email}</p>
              </div>
              <div className={styles.field}>
                <p className={styles.field__label}>BVN</p>
                <p className={styles.field__value}>{user.BVN}</p>
              </div>
              <div className={styles.field}>
                <p className={styles.field__label}>Gender</p>
                <p className={styles.field__value}>{user.gender}</p>
              </div>
            </div>
            <div className={`${styles.fieldsGrid} ${styles['fieldsGrid--3col']}`} style={{ marginTop: 24 }}>
              <div className={styles.field}>
                <p className={styles.field__label}>Marital Status</p>
                <p className={styles.field__value}>{user.personal.maritalStatus}</p>
              </div>
              <div className={styles.field}>
                <p className={styles.field__label}>Children</p>
                <p className={styles.field__value}>{user.personal.children}</p>
              </div>
              <div className={styles.field}>
                <p className={styles.field__label}>Type of Residence</p>
                <p className={styles.field__value}>{user.personal.typeOfResidence}</p>
              </div>
            </div>
          </div>

          {/* Education and Employment */}
          <div className={styles.section}>
            <h3 className={styles.section__title}>Education and Employment</h3>
            <div className={`${styles.fieldsGrid} ${styles['fieldsGrid--4col']}`}>
              <div className={styles.field}>
                <p className={styles.field__label}>Level of Education</p>
                <p className={styles.field__value}>{user.employment.levelOfEducation}</p>
              </div>
              <div className={styles.field}>
                <p className={styles.field__label}>Employment Status</p>
                <p className={styles.field__value}>{user.employment.employmentStatus}</p>
              </div>
              <div className={styles.field}>
                <p className={styles.field__label}>Sector of Employment</p>
                <p className={styles.field__value}>{user.employment.sectorOfEmployment}</p>
              </div>
              <div className={styles.field}>
                <p className={styles.field__label}>Duration of Employment</p>
                <p className={styles.field__value}>{user.employment.durationOfEmployment} years</p>
              </div>
            </div>
            <div className={`${styles.fieldsGrid} ${styles['fieldsGrid--3col']}`} style={{ marginTop: 24 }}>
              <div className={styles.field}>
                <p className={styles.field__label}>Office Email</p>
                <p className={styles.field__value}>{user.employment.officeEmail}</p>
              </div>
              <div className={styles.field}>
                <p className={styles.field__label}>Monthly Income</p>
                <p className={styles.field__value}>{getFormattedIncome(user.employment.monthlyIncome)}</p>
              </div>
              <div className={styles.field}>
                <p className={styles.field__label}>Loan Repayment</p>
                <p className={styles.field__value}>{user.employment.loanRepayment}</p>
              </div>
            </div>
          </div>

          {/* Socials */}
          <div className={styles.section}>
            <h3 className={styles.section__title}>Socials</h3>
            <div className={`${styles.fieldsGrid} ${styles['fieldsGrid--3col']}`}>
              <div className={styles.field}>
                <p className={styles.field__label}>Twitter</p>
                <p className={styles.field__value}>{user.socials.twitter}</p>
              </div>
              <div className={styles.field}>
                <p className={styles.field__label}>Facebook</p>
                <p className={styles.field__value}>{user.socials.facebook}</p>
              </div>
              <div className={styles.field}>
                <p className={styles.field__label}>Instagram</p>
                <p className={styles.field__value}>{user.socials.instagram}</p>
              </div>
            </div>
          </div>

          {/* Guarantor */}
          <div className={styles.section}>
            <h3 className={styles.section__title}>Guarantor</h3>
            {user.guarantors.map((g, idx) => (
              <div key={idx} className={styles.guarantorBlock}>
                <div className={`${styles.fieldsGrid} ${styles['fieldsGrid--4col']}`}>
                  <div className={styles.field}>
                    <p className={styles.field__label}>Full Name</p>
                    <p className={styles.field__value}>{g.fullName}</p>
                  </div>
                  <div className={styles.field}>
                    <p className={styles.field__label}>Phone Number</p>
                    <p className={styles.field__value}>{g.phoneNumber}</p>
                  </div>
                  <div className={styles.field}>
                    <p className={styles.field__label}>Email Address</p>
                    <p className={styles.field__value}>{g.email}</p>
                  </div>
                  <div className={styles.field}>
                    <p className={styles.field__label}>Relationship</p>
                    <p className={styles.field__value}>{g.relationship}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Placeholder tabs */}
      {activeTab !== 'General Details' && (
        <div className={styles.detailCard}>
          <div style={{ padding: '48px 0', textAlign: 'center', color: 'rgba(84,95,125,0.4)', fontSize: 15 }}>
            {activeTab} content coming soon
          </div>
        </div>
      )}
    </div>
  );
};

export default UserDetail;