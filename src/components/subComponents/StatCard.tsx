import styles from "../../css/StatCard.module.scss";
import type { UserProps } from "./Types";
import { useMemo } from "react";
import userImg from "../../assets/user.png";
import activeuserImg from "../../assets/activeuser.png";
import loanuserImg from "../../assets/loans.png";
import savingsuserImg from "../../assets/savings.png";

const StatCard = ({ users }: { users: UserProps[] }) => {


    const totalUsers = useMemo(() => {
        return users.length;
    }, [users]);

    const activeUsers = useMemo(() => {
        return users.filter(user => user.status.toLowerCase() === 'active').length;
    }, [users]);

    const usersWithLoans = useMemo(() => {
        return users.filter(user => user.status.toLowerCase() === 'pending').length;
    }, [users]);

    const usersWithSavings = useMemo(() => {
        return users.filter(user => user.status.toLowerCase() === 'inactive').length;
    }, [users]);

    const icons = [
        { "id": 1, "label": "USERS", "value": totalUsers, "icon": userImg },
        { "id": 2, "label": "ACTIVE USERS", "value": activeUsers, "icon": activeuserImg },
        { "id": 3, "label": "USERS WITH LOANS", "value": usersWithLoans, "icon": loanuserImg },
        { "id": 4, "label": "USERS WITH SAVINGS", "value": usersWithSavings, "icon": savingsuserImg }
    ]


    return (
        <div className={styles.statsGrid}>
            {icons.map(img => (
                <div
                    key={img.id} className={styles.statCard}
                >
                    <img src={img.icon} alt={img.label} className={styles.statCard__icon} />
                    <p className={styles.statCard__label}>{img.label}</p>
                    <p className={styles.statCard__value}>{img.value}</p>
                </div>))}
        </div>
    );
};

export default StatCard;