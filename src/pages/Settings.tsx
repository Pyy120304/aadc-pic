import { Moon, Sun, CreditCard, LogOut, ChevronRight } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

import { mockBackend } from '../services/mockBackend';
import { useState, useEffect } from 'react';

export default function Settings() {
    const { theme, toggleTheme } = useTheme();
    const [credits, setCredits] = useState(0);

    useEffect(() => {
        setCredits(mockBackend.getAccount().credits);
    }, []);

    return (
        <div className="p-6 md:p-8 max-w-2xl mx-auto space-y-8 pb-32">
            <header>
                <h1 className="text-3xl font-bold mb-2">Settings</h1>
                <p className="text-muted-foreground">Manage your preferences and account.</p>
            </header>

            {/* Account Section */}
            <section className="space-y-4">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Account</h2>
                <div className="glass-card rounded-2xl p-4 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                        A
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold">Artist One</h3>
                        <p className="text-xs text-muted-foreground">artist@example.com</p>
                    </div>
                    <button className="p-2 hover:bg-white/10 rounded-full">
                        <ChevronRight size={20} className="text-muted-foreground" />
                    </button>
                </div>

                <div className="glass-card rounded-2xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 rounded-full bg-blue-500/10 text-blue-500">
                            <CreditCard size={20} />
                        </div>
                        <div>
                            <h3 className="font-medium">Subscription</h3>
                            <p className="text-xs text-muted-foreground">Pro Plan • {credits} Credits left</p>
                        </div>
                    </div>
                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-medium hover:opacity-90">
                        Upgrade
                    </button>
                </div>
            </section>

            {/* Preferences Section */}
            <section className="space-y-4">
                <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Preferences</h2>
                <div className="glass-card rounded-2xl overflow-hidden">
                    <button
                        onClick={toggleTheme}
                        className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                    >
                        <div className="flex items-center gap-3">
                            <div className="p-2 rounded-full bg-purple-500/10 text-purple-500">
                                {theme === 'dark' ? <Moon size={20} /> : <Sun size={20} />}
                            </div>
                            <div className="text-left">
                                <h3 className="font-medium">Appearance</h3>
                                <p className="text-xs text-muted-foreground">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</p>
                            </div>
                        </div>
                        <div className={`w-12 h-7 rounded-full p-1 transition-colors ${theme === 'dark' ? 'bg-primary' : 'bg-muted'}`}>
                            <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${theme === 'dark' ? 'translate-x-5' : 'translate-x-0'}`} />
                        </div>
                    </button>
                </div>
            </section>

            {/* Logout */}
            <button className="w-full p-4 rounded-2xl border border-destructive/20 text-destructive bg-destructive/5 hover:bg-destructive/10 flex items-center justify-center gap-2 font-medium">
                <LogOut size={18} />
                Log Out
            </button>
        </div>
    );
}
