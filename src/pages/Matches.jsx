import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Trash2 } from 'lucide-react';
import BentoGrid from '../components/BentoGrid';
import { useTasteProfile } from '../store/useTasteProfile';

export default function Matches() {
    const { likedFoods, resetProfile } = useTasteProfile();

    return (
        <div className="min-h-screen">
            {/* Header */}
            <header className="relative z-40 px-6 py-4 border-b border-white/5">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    {/* Back Button */}
                    <Link to="/discover">
                        <motion.button
                            className="flex items-center gap-2 text-white/60 hover:text-white transition-colors interactive"
                            whileHover={{ x: -4 }}
                        >
                            <ArrowLeft className="w-5 h-5" />
                            <span>Back to Swiping</span>
                        </motion.button>
                    </Link>

                    {/* Title */}
                    <h1 className="text-xl font-display font-bold text-white">
                        Your <span className="gradient-text">Matches</span>
                    </h1>

                    {/* Actions */}
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-white/40">
                            {likedFoods.length} dishes
                        </span>
                        {likedFoods.length > 0 && (
                            <motion.button
                                className="p-2 rounded-full glass border border-white/10 text-white/40 hover:text-red-400 hover:border-red-400/30 interactive"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => {
                                    if (confirm('Clear all matches?')) {
                                        resetProfile();
                                    }
                                }}
                            >
                                <Trash2 className="w-4 h-4" />
                            </motion.button>
                        )}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-6xl mx-auto px-6 py-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <BentoGrid />
                </motion.div>
            </main>

            {/* CTA for Empty State */}
            {likedFoods.length === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="fixed bottom-8 left-1/2 -translate-x-1/2"
                >
                    <Link to="/discover">
                        <motion.button
                            className="px-8 py-4 rounded-full btn-glow text-white font-semibold flex items-center gap-2 interactive"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Start Discovering
                            <span className="text-xl">🍜</span>
                        </motion.button>
                    </Link>
                </motion.div>
            )}
        </div>
    );
}
