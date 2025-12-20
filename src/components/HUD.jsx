import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Leaf, DollarSign } from 'lucide-react';
import { useTasteProfile } from '../store/useTasteProfile';

function AnimatedNumber({ value, prefix = '', suffix = '' }) {
    const [displayValue, setDisplayValue] = useState(value);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        if (value !== displayValue) {
            setIsAnimating(true);
            const timeout = setTimeout(() => {
                setDisplayValue(value);
                setIsAnimating(false);
            }, 150);
            return () => clearTimeout(timeout);
        }
    }, [value, displayValue]);

    return (
        <span className="relative overflow-hidden inline-block">
            <AnimatePresence mode="wait">
                <motion.span
                    key={displayValue}
                    initial={{ y: isAnimating ? -20 : 0, opacity: isAnimating ? 0 : 1 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className="inline-block"
                >
                    {prefix}{displayValue}{suffix}
                </motion.span>
            </AnimatePresence>
        </span>
    );
}

function StatGauge({ icon: Icon, label, value, maxValue = 100, color, glowColor }) {
    const percentage = (value / maxValue) * 100;

    return (
        <div className="flex items-center gap-3">
            <div
                className="p-2 rounded-lg glass"
                style={{
                    boxShadow: `0 0 20px ${glowColor}`,
                }}
            >
                <Icon className="w-5 h-5" style={{ color }} />
            </div>
            <div className="flex-1 space-y-1">
                <div className="flex justify-between items-center">
                    <span className="text-xs text-white/60 uppercase tracking-wider">{label}</span>
                    <span className="text-sm font-semibold text-white">
                        <AnimatedNumber value={Math.round(value)} suffix="%" />
                    </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                        className="h-full rounded-full"
                        style={{
                            background: `linear-gradient(90deg, ${color}, ${glowColor})`,
                            boxShadow: `0 0 10px ${glowColor}`,
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                    />
                </div>
            </div>
        </div>
    );
}

function BudgetIndicator({ tier }) {
    return (
        <div className="flex items-center gap-3">
            <div
                className="p-2 rounded-lg glass"
                style={{
                    boxShadow: '0 0 20px rgba(245, 158, 11, 0.3)',
                }}
            >
                <DollarSign className="w-5 h-5 text-amber-500" />
            </div>
            <div className="flex-1 space-y-1">
                <div className="flex justify-between items-center">
                    <span className="text-xs text-white/60 uppercase tracking-wider">Budget</span>
                    <span className="text-sm font-semibold text-white">
                        Tier <AnimatedNumber value={tier} />
                    </span>
                </div>
                <div className="flex gap-2">
                    {[1, 2, 3].map((t) => (
                        <motion.div
                            key={t}
                            className="flex-1 h-1.5 rounded-full"
                            style={{
                                background: t <= tier
                                    ? 'linear-gradient(90deg, #f59e0b, #fbbf24)'
                                    : 'rgba(255,255,255,0.1)',
                                boxShadow: t <= tier ? '0 0 10px rgba(245, 158, 11, 0.5)' : 'none',
                            }}
                            animate={{ scale: t === tier ? [1, 1.1, 1] : 1 }}
                            transition={{ duration: 0.3 }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default function HUD() {
    const { spiceTolerance, vegAffinity, budgetTier, swipeCount, likedFoods } = useTasteProfile();

    return (
        <div className="glass rounded-2xl p-4 space-y-4 border border-white/5">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <h3 className="text-sm font-semibold text-white/80">Taste Profile</h3>
                <div className="flex items-center gap-2">
                    <span className="text-xs text-white/40">
                        <AnimatedNumber value={swipeCount} /> swipes
                    </span>
                    <span className="text-xs text-white/40">•</span>
                    <span className="text-xs text-white/40">
                        <AnimatedNumber value={likedFoods.length} /> liked
                    </span>
                </div>
            </div>

            <div className="space-y-4">
                <StatGauge
                    icon={Flame}
                    label="Spice Tolerance"
                    value={spiceTolerance}
                    color="#f97316"
                    glowColor="rgba(249, 115, 22, 0.4)"
                />

                <StatGauge
                    icon={Leaf}
                    label="Veg Affinity"
                    value={vegAffinity}
                    color="#22c55e"
                    glowColor="rgba(34, 197, 94, 0.4)"
                />

                <BudgetIndicator tier={budgetTier} />
            </div>
        </div>
    );
}
