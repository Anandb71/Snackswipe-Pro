import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import Card from './Card';
import { useTasteProfile } from '../store/useTasteProfile';
import { foods } from '../data/foods';

export default function SwipeDeck() {
    const { likedFoods, dislikedFoods, swipeRight, swipeLeft } = useTasteProfile();

    const seenIds = new Set([...likedFoods.map(f => f.id), ...dislikedFoods.map(f => f.id)]);
    const availableFoods = foods.filter(f => !seenIds.has(f.id));

    const [currentIndex, setCurrentIndex] = useState(0);

    const currentCards = availableFoods.slice(0, 3);

    const handleDragEnd = useCallback((event, info, food) => {
        const threshold = 100;
        const velocity = info.velocity.x;
        const offset = info.offset.x;

        if (offset > threshold || velocity > 500) {
            swipeRight(food);
            setCurrentIndex(prev => prev + 1);
        } else if (offset < -threshold || velocity < -500) {
            swipeLeft(food);
            setCurrentIndex(prev => prev + 1);
        }
    }, [swipeRight, swipeLeft]);

    const handleButtonSwipe = useCallback((direction, food) => {
        if (direction === 'right') {
            swipeRight(food);
        } else {
            swipeLeft(food);
        }
        setCurrentIndex(prev => prev + 1);
    }, [swipeRight, swipeLeft]);

    if (currentCards.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[520px]">
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="text-center space-y-6"
                >
                    <div className="text-8xl">🍽️</div>
                    <h2 className="text-3xl font-display font-bold gradient-text">
                        All Caught Up!
                    </h2>
                    <p className="text-white/60 max-w-xs">
                        You've swiped through all available dishes. Check your matches to plan your next meal!
                    </p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="relative h-[520px] w-full flex items-center justify-center">
            {/* Card Stack */}
            <div className="relative w-80 md:w-96 h-[520px]">
                <AnimatePresence mode="popLayout">
                    {currentCards.map((food, index) => {
                        const isTop = index === 0;
                        const scale = 1 - index * 0.05;
                        const y = index * -10;
                        const opacity = 1 - index * 0.2;

                        return (
                            <Card
                                key={food.id}
                                food={food}
                                isTop={isTop}
                                zIndex={currentCards.length - index}
                                style={{
                                    scale,
                                    y,
                                    opacity,
                                }}
                                drag={isTop ? 'x' : false}
                                dragConstraints={{ left: 0, right: 0 }}
                                onDragEnd={(e, info) => handleDragEnd(e, info, food)}
                            />
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Action Buttons */}
            <div className="absolute bottom-[-80px] left-1/2 -translate-x-1/2 flex items-center gap-8">
                <motion.button
                    className="w-16 h-16 rounded-full glass border border-red-500/30 flex items-center justify-center text-red-500 interactive"
                    whileHover={{ scale: 1.1, borderColor: 'rgba(239, 68, 68, 0.6)' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => currentCards[0] && handleButtonSwipe('left', currentCards[0])}
                >
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </motion.button>

                <motion.button
                    className="w-20 h-20 rounded-full btn-glow flex items-center justify-center text-white interactive"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => currentCards[0] && handleButtonSwipe('right', currentCards[0])}
                >
                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                </motion.button>

                <motion.button
                    className="w-16 h-16 rounded-full glass border border-amber-500/30 flex items-center justify-center text-amber-500 interactive"
                    whileHover={{ scale: 1.1, borderColor: 'rgba(245, 158, 11, 0.6)' }}
                    whileTap={{ scale: 0.95 }}
                >
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                    </svg>
                </motion.button>
            </div>

            {/* Cards Remaining Indicator */}
            <div className="absolute top-[-40px] left-1/2 -translate-x-1/2">
                <span className="text-white/40 text-sm font-medium">
                    {availableFoods.length} dishes remaining
                </span>
            </div>
        </div>
    );
}
