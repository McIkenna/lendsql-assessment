import styles from "../../css/UserFilterModal.module.scss";
import { FiX } from "react-icons/fi";
import type { UserFilterModelProps } from "./Types";



const UserFilterModal = ({
  isOpen,
  onClose,
  filters,
  setFilters,
  onApply,
  organizations,
  handleReset
}: UserFilterModelProps) => {
  if (!isOpen) return null;

 

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />

      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose}>
          <FiX />
        </button>

        <div className={styles.formGroup}>
          <label>Organization</label>
          <select
            value={filters.organization}
            onChange={(e) => {
              const value = e.target.value;
              setFilters((prev) => ({
                ...prev,
                organization: value,
              }));
            }}
          >
            <option value="">Select</option>

            {organizations.map((org) => (
              <option key={org}>{org}</option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label>Username</label>
          <input
            placeholder="User"
            value={filters.username}
            onChange={(e) => {
              const value = e.target.value;
              setFilters((prev) => ({
                ...prev,
                username: value,
              }));
            }}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Email</label>
          <input
            placeholder="Email"
            value={filters.email}
            onChange={(e) => {
              const value = e.target.value;
              setFilters((prev) => ({
                ...prev,
                email: value,
              }));
            }}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Date</label>
          <input
            placeholder="Date"
            type="date"
            value={filters.dateJoined}
            onChange={(e) => {
              const value = e.target.value;
              setFilters((prev) => ({
                ...prev,
                dateJoined: value,
              }));
            }}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Phone Number</label>
          <input
            placeholder="Phone Number"
            value={filters.phoneNumber}
            onChange={(e) => {
              const value = e.target.value;
              setFilters((prev) => ({
                ...prev,
                phoneNumber: value,
              }));
            }}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Status</label>
          <select
            value={filters.status}
            onChange={(e) => {
              const value = e.target.value;
              setFilters((prev) => ({
                ...prev,
                status: value,
              }));
            }}
          >
            <option value="">Select</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Pending">Pending</option>
            <option value="Blacklisted">Blacklisted</option>
          </select>
        </div>

        <div className={styles.actions}>
          <button
            className={styles.resetBtn}
            onClick={handleReset}
          >
            Reset
          </button>

          <button
            className={styles.filterBtn}
            onClick={onApply}
          >
            Filter
          </button>
        </div>
      </div>
    </>
  );
};

export default UserFilterModal;
