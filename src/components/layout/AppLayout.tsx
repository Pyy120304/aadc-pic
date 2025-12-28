import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, History, User, Settings as SettingsIcon } from 'lucide-react';
import clsx from 'clsx';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const location = useLocation();

    const navItems = [
        { label: 'Studio', icon: LayoutGrid, path: '/' },
        { label: 'History', icon: History, path: '/history' },
        { label: 'Profile', icon: User, path: '/profile' },
        { label: 'Settings', icon: SettingsIcon, path: '/settings' },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row">
            {/* Mobile Header (optional) or just content area */}

            {/* Main Content Area */}
            <main className="flex-1 pb-20 md:pb-0 md:pl-64 overflow-y-auto h-screen">
                <div className="container mx-auto max-w-2xl min-h-full">
                    {children}
                </div>
            </main>

            {/* Navigation */}
            <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card/80 backdrop-blur-lg md:top-0 md:left-0 md:bottom-0 md:w-64 md:border-r md:border-t-0 md:flex-col md:glass">
                <div className="hidden md:flex items-center justify-center h-16 border-b border-border">
                    <h1 className="font-bold text-xl bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">AADC AI</h1>
                </div>

                <div className="flex justify-around items-center h-16 md:h-auto md:flex-col md:items-stretch md:p-4 md:gap-2">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={clsx(
                                    "flex flex-col items-center justify-center w-full md:flex-row md:justify-start md:px-4 md:py-3 md:rounded-xl transition-all duration-200",
                                    isActive
                                        ? "text-primary md:bg-primary/10"
                                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                                )}
                            >
                                <Icon size={24} className={clsx("mb-1 md:mb-0 md:mr-3", isActive && "stroke-[2.5px]")} />
                                <span className="text-[10px] md:text-sm font-medium">{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
}
