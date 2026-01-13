import React from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import { Home, Users, Settings, LogOut, ShoppingCart } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import clsx from 'clsx';

const MainLayout = () => {
    const { user, cart } = useApp();
    const location = useLocation();

    if (!user.isLoggedIn) {
        return <Outlet />;
    }

    const navItems = [
        { icon: Home, label: 'Inventory', path: '/' },
        { icon: Users, label: 'Clients', path: '/clients' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar Navigation (iPad style) */}
            <aside className="w-24 lg:w-64 bg-white border-r border-gray-200 flex flex-col justify-between py-6">
                <div className="flex flex-col items-center w-full">
                    <div className="mb-10 text-emerald-600 font-bold text-2xl tracking-tighter">Moji</div>

                    <nav className="flex flex-col w-full space-y-2 px-2">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) => clsx(
                                    "flex flex-col lg:flex-row items-center justify-center lg:justify-start lg:pl-6 py-4 lg:py-3 rounded-2xl transition-all duration-200",
                                    isActive ? "bg-emerald-50 text-emerald-600" : "text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                                )}
                            >
                                <item.icon size={24} strokeWidth={2} />
                                <span className="mt-1 lg:mt-0 lg:ml-3 text-xs lg:text-sm font-medium">{item.label}</span>
                            </NavLink>
                        ))}
                    </nav>
                </div>

                {/* User Profile / Status */}
                <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                        {user.name.charAt(0).toUpperCase()}
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-auto relative">
                <div className="p-6 lg:p-10 max-w-7xl mx-auto pb-32">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default MainLayout;
