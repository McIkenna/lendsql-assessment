import styles from "../../css/UserTable.module.scss";
import type { UserProps } from "../subComponents/Types";
import { FiMoreVertical, FiEye, FiUserX, FiUserCheck, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { IoFilterSharp } from "react-icons/io5";
import React, { useState, useMemo, useCallback } from 'react';
import UserFilterModal from "./UserFilterModal";

interface UsersTableProps {
    onUserClick: (user: UserProps) => void;
    users: UserProps[]
}
const UserTable = ({ users, onUserClick }: UsersTableProps) => {

    const [openMenu, setOpenMenu] = useState<number | null>(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(100);

    const [showFilter, setShowFilter] = useState(false);

    const initialFilters = {
        organization: "",
        username: "",
        email: "",
        dateJoined: "",
        phoneNumber: "",
        status: "",
    };

    const [filters, setFilters] = useState(initialFilters);
    const [appliedFilters, setAppliedFilters] = useState(initialFilters);

    const handleReset = () => {
        setFilters(initialFilters);
        setAppliedFilters(initialFilters);
        setCurrentPage(1);
    };


    const handleMenuClick = (e: React.MouseEvent, userId: number) => {
        e.stopPropagation();
        setOpenMenu(openMenu === userId ? null : userId);
    };

    const handleViewDetails = (e: React.MouseEvent, user: UserProps) => {
        e.stopPropagation();
        setOpenMenu(null);
        onUserClick(user);
    };

    const formatDateJoined = (dateString: string): string => {
        const date = new Date(dateString);

        const formattedDate = date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
        });

        return `${formattedDate} 10:00 AM`;
    };




    const handleApplyFilters = useCallback(() => {
        setAppliedFilters(filters);
        setCurrentPage(1);
    }, [filters]);

    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const organizationMatch =
                !appliedFilters.organization ||
                user.organization === appliedFilters.organization;

            const usernameMatch =
                !appliedFilters.username ||
                user.username
                    .toLowerCase()
                    .includes(appliedFilters.username.toLowerCase());

            const emailMatch =
                !appliedFilters.email ||
                user.email
                    .toLowerCase()
                    .includes(appliedFilters.email.toLowerCase());

            const phoneMatch =
                !appliedFilters.phoneNumber ||
                user.phoneNumber.replace(/[^0-9]/g, '').includes(appliedFilters.phoneNumber.replace(/[^0-9]/g, ''));

            const statusMatch =
                !appliedFilters.status ||
                user.status === appliedFilters.status;

            const dateMatch =
                !appliedFilters.dateJoined ||
                user.dateJoined.includes(appliedFilters.dateJoined);

            return (
                organizationMatch &&
                usernameMatch &&
                emailMatch &&
                phoneMatch &&
                statusMatch &&
                dateMatch
            );
        });
    }, [users, appliedFilters]);

    const totalRecords = useMemo(() => {
        return filteredUsers.length;
    }, [filteredUsers]);

    const totalPages = useMemo(() => {
        return Math.ceil(filteredUsers.length / perPage);
    }, [filteredUsers, perPage]);

    const paginatedUsers = useMemo(() => {
        const startIndex = (currentPage - 1) * perPage;
        const endIndex = startIndex + perPage;

        return filteredUsers.slice(startIndex, endIndex);
    }, [filteredUsers, currentPage, perPage]);

    const getStatusClass = useCallback((status: string) => {
        switch (status.toLowerCase()) {
            case 'active': return styles['status--active'];
            case 'inactive': return styles['status--inactive'];
            case 'pending': return styles['status--pending'];
            case 'blacklisted': return styles['status--blacklisted'];
            default: return styles['status--inactive'];
        }
    }, []);

    // const startRecord = (currentPage - 1) * perPage + 1;

    const endRecord = Math.min(
        currentPage * perPage,
        totalRecords
    );

    const getVisiblePages = () => {
        if (totalPages <= 7) {
            return Array.from(
                { length: totalPages },
                (_, i) => i + 1
            );
        }

        if (currentPage <= 3) {
            return [1, 2, 3, '...', totalPages - 1, totalPages];
        }

        if (currentPage >= totalPages - 3) {
            return [
                1,
                2,
                3,
                '...',
                totalPages - 3,
                totalPages - 2,
                totalPages - 1,
                totalPages
            ];
        }

        return [
            1,
            'left',
            currentPage - 1,
            currentPage,
            currentPage + 1,
            'right',
            totalPages
        ];
    };

    const renderPageButtons = () => {
        const pages: React.ReactNode[] = [];
        pages.push(
            <button
                key="prev"
                className={styles['pagination__btn']}
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
            >
                <FiChevronLeft />
            </button>
        );

        const visiblePages = getVisiblePages();

        visiblePages.forEach((item, index) => {
            if (typeof item === "string") {
                pages.push(
                    <span
                        key={`${item}-${index}`}
                        className={styles.ellipsis}
                    >
                        ...
                    </span>
                );
                return;
            }

            pages.push(
                <button
                    key={item}
                    className={`${styles['pagination__btn']} ${currentPage === item
                        ? styles['pagination__btn--active']
                        : ''
                        }`}
                    onClick={() => setCurrentPage(item)}
                >
                    {item}
                </button>
            );
        });

        pages.push(
            <button
                key="next"
                className={styles['pagination__btn']}
                disabled={currentPage === totalPages}
                onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
            >
                <FiChevronRight />
            </button>
        );

        return pages;
    };

    return (
        <div>
            <UserFilterModal
                isOpen={showFilter}
                onClose={() => setShowFilter(false)}
                filters={filters}
                setFilters={setFilters}
                onApply={handleApplyFilters}
                organizations={[
                    ...new Set(users.map((u) => u.organization)),
                ]}
                handleReset={handleReset}
            />
            <div className={styles.tableWrapper}>

                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>
                                <div className={styles['th-content']}>
                                    ORGANIZATION <IoFilterSharp className={styles['filter-icon']} onClick={() => setShowFilter(true)} />
                                </div>
                            </th>
                            <th>
                                <div className={styles['th-content']}>
                                    USERNAME <IoFilterSharp className={styles['filter-icon']} onClick={() => setShowFilter(true)} />
                                </div>
                            </th>
                            <th>
                                <div className={styles['th-content']}>
                                    EMAIL <IoFilterSharp className={styles['filter-icon']} onClick={() => setShowFilter(true)} />
                                </div>
                            </th>
                            <th>
                                <div className={styles['th-content']}>
                                    PHONE NUMBER <IoFilterSharp className={styles['filter-icon']} onClick={() => setShowFilter(true)} />
                                </div>
                            </th>
                            <th>
                                <div className={styles['th-content']}>
                                    DATE JOINED <IoFilterSharp className={styles['filter-icon']} onClick={() => setShowFilter(true)} />
                                </div>
                            </th>
                            <th>
                                <div className={styles['th-content']}>
                                    STATUS <IoFilterSharp className={styles['filter-icon']} onClick={() => setShowFilter(true)} />
                                </div>
                            </th>
                            <th className={styles.menuCell}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedUsers.map((user: UserProps) => (
                            <tr key={user.id}
                                onClick={() => onUserClick(user)}>
                                <td>{user.organization}</td>
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                                <td>{user.phoneNumber}</td>
                                <td>{formatDateJoined(user.dateJoined)}</td>
                                <td>
                                    <span className={`${styles.status} ${getStatusClass(user.status)}`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td>
                                    <div className={styles.dropdownWrapper}>
                                        <button
                                            className={styles.menuBtn}
                                            onClick={(e) => handleMenuClick(e, user.index)}
                                        >
                                            <FiMoreVertical />
                                        </button>
                                        {openMenu === user.index && (
                                            <div className={styles.dropdown}>
                                                <div className={styles['dropdown__item']} onClick={(e) => handleViewDetails(e, user)}>
                                                    <FiEye className={styles.icon} />
                                                    View Details
                                                </div>
                                                <div className={styles['dropdown__item']}>
                                                    <FiUserX className={styles.icon} />
                                                    Blacklist User
                                                </div>
                                                <div className={styles['dropdown__item']}>
                                                    <FiUserCheck className={styles.icon} />
                                                    Activate User
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className={styles.pagination}>
                <div className={styles['pagination__info']}>
                    <span className={styles['showing-text']}>Showing</span>
                    <div className={styles['page-select']}>
                        <select
                            value={perPage}
                            onChange={e => { setPerPage(Number(e.target.value)); setCurrentPage(1); }}
                        >
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                            <option value={50}>50</option>
                            <option value={100}>100</option>
                        </select>
                        <FiChevronRight size={12} />
                    </div>
                    <span> out of {endRecord}</span>
                </div>
                <div className={styles['pagination__controls']}>
                    {renderPageButtons()}
                </div>
            </div>
        </div>
    );
};

export default UserTable;