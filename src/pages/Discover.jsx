import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, RotateCcw } from 'lucide-react';
import SwipeDeck from '../components/SwipeDeck';
import HUD from '../components/HUD';
import { useTasteProfile } from '../store/useTasteProfile';

export default function Discover() {
    const { likedFoods, resetProfile } = useTasteProfile();

    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="relative z-40 px-6 py-4">
                <div className="max-w-6xl mx-auto flex items-center justify-between">
                    {/* Logo */}
                    <motion.div
                        className="flex items-center gap-2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
                            <span className="text-xl">🍜</span>
                        </div>
                        <span className="text-xl font-display font-bold gradient-text">
                            SnackSwipe
                        </span>
                    </motion.div>

                    {/* Nav Actions */}
                    <motion.div
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <motion.button
                            className="p-2 rounded-full glass border border-white/10 text-white/60 hover:text-white hover:border-white/20 interactive"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={resetProfile}
                            title="Reset Profile"
                        >
                            <RotateCcw className="w-5 h-5" />
                        </motion.button>

                        <Link to="/matches">
                            <motion.button
                                className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-white hover:border-violet-500/30 interactive"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                <Heart className="w-5 h-5 text-pink-500" fill="currentColor" />
                                <span className="font-medium">{likedFoods.length}</span>
                                <span className="hidden sm:inline text-white/60">Matches</span>
                            </motion.button>
                        </Link>
                    </motion.div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex items-center justify-center px-4 py-8">
                <div className="w-full max-w-6xl flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12">
                    {/* Swipe Deck */}
                    <motion.div
                        className="flex-1 flex justify-center"
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <SwipeDeck />
                    </motion.div>

                    {/* HUD Sidebar */}
                    <motion.div
                        className="w-full lg:w-80 lg:sticky lg:top-8"
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <HUD />

                        {/* Tips */}
                        <div className="mt-4 p-4 rounded-xl glass border border-white/5">
                            <h4 className="text-sm font-semibold text-white/80 mb-2">
                                Quick Tips
                            </h4>
                            <ul className="text-xs text-white/50 space-y-1">
                                <li>→ Swipe right to like</li>
                                <li>← Swipe left to pass</li>
                                <li>⭐ Tap star to super-like</li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </main>

            {/* Footer Gradient */}
            <div className="fixed bottom-0 left-0 right-0 h-32 pointer-events-none bg-gradient-to-t from-void to-transparent z-10" />
        </div>
    );
}
