import "../css/Dashboard.scss";
import data from "../assets/dashboard_data.json";

import Sidebar from "./subComponents/Sidebar";
import Header from "./subComponents/Header";
import StatCard from "./subComponents/StatCard";
import UserTable from "./subComponents/UserTable";
import { useMemo, useState } from "react";
import type { UserProps } from "./subComponents/Types";
import UserDetail from "./subComponents/UserDetail";

const Dashboard = () => {
    const [activeItem, setActiveItem] = useState('Users');
    const [selectedUser, setSelectedUser] = useState<UserProps | null>(null);
    const [searchInput, setSearchInput] = useState('');
    const [inputValue, setInputValue] = useState('');


    const users = useMemo(() => {
        return data.map(({ _id, ...rest }) => ({
            id: _id,
            ...rest,
        }));
    }, []);

    const handleUserClick = (user: UserProps) => {
        setSelectedUser(user);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleBackToUsers = () => {
        setSelectedUser(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    }

    const onSearchClicked = () => {
        setSearchInput(inputValue);
        // This function can be used to trigger any additional actions when the search button is clicked, if needed.
    }

    const searchedUsers = useMemo(() => {
        // if (!searchInput) return users;

        return users.filter(user => {
            const searchTerm = searchInput.toLowerCase();
            return (
                user.username.toLowerCase().includes(searchTerm) ||
                user.name.toLowerCase().includes(searchTerm) ||
                user.email.toLowerCase().includes(searchTerm) ||
                user.organization.toLowerCase().includes(searchTerm) ||
                user.phoneNumber.toLowerCase().includes(searchTerm) ||
                user.status.toLowerCase().includes(searchTerm) ||
                user.dateJoined.toLowerCase().includes(searchTerm)
            );
        });
    }, [searchInput, users]);


    return (
        <div className="dashboard-layout">
            <Header onSearchChange={handleSearchChange} onSearchClicked={onSearchClicked} />
            <div className="dashboard-layout__body">
                <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />

                <main className="dashboard-layout__main">
                    <div className="dashboard-layout__content">
                        {selectedUser ? (
                            <UserDetail user={selectedUser} onBack={handleBackToUsers} />
                        ) : (
                            <>
                            <h1 className="page-title">Users</h1>
                                <StatCard users={users} />

                                <UserTable users={searchedUsers} onUserClick={handleUserClick} />
                            </>)}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;