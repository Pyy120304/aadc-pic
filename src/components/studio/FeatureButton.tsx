import { type LucideIcon } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

interface FeatureButtonProps {
    label: string;
    icon?: LucideIcon;
    isActive: boolean;
    onClick: () => void;
}

export default function FeatureButton({ label, icon: Icon, isActive, onClick }: FeatureButtonProps) {
    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={clsx(
                "relative flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-200 min-h-[80px]",
                isActive
                    ? "bg-primary/5 border-primary/50 text-primary shadow-[0_0_15px_-3px_rgba(var(--primary),0.3)]"
                    : "bg-card/50 border-white/10 text-muted-foreground hover:bg-card/80 hover:text-foreground hover:border-white/20"
            )}
        >
            {isActive && (
                <motion.div
                    layoutId="active-glow"
                    className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary/10 to-purple-500/10 opacity-50"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
            )}

            {Icon && <Icon className={clsx("w-6 h-6 mb-2", isActive && "stroke-2")} />}
            <span className="text-xs font-medium text-center leading-tight z-10">{label}</span>

            {isActive && (
                <div className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_2px_rgba(var(--primary),0.5)]" />
            )}
        </motion.button>
    );
}
