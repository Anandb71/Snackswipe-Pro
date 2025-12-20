import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ExternalLink, X } from 'lucide-react';
import { useTasteProfile } from '../store/useTasteProfile';

function FoodCard({ food, index, onRemove, onExpand }) {
    const getGridSpan = (idx) => {
        const patterns = [
            'col-span-2 row-span-2',
            'col-span-1 row-span-1',
            'col-span-1 row-span-2',
            'col-span-1 row-span-1',
            'col-span-2 row-span-1',
            'col-span-1 row-span-1',
        ];
        return patterns[idx % patterns.length];
    };

    return (
        <motion.div
            layoutId={`food-${food.id}`}
            className={`${getGridSpan(index)} relative rounded-2xl overflow-hidden interactive group`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25, delay: index * 0.05 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => onExpand(food)}
        >
            {/* Image */}
            <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${food.image})` }}
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

            {/* Glass Border */}
            <div className="absolute inset-0 border border-white/10 rounded-2xl group-hover:border-white/20 transition-colors" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-lg font-display font-semibold text-white line-clamp-1">
                    {food.name}
                </h3>
                <div className="flex flex-wrap gap-1 mt-2">
                    {food.tags.slice(0, 2).map((tag, i) => (
                        <span
                            key={i}
                            className="px-2 py-0.5 text-xs rounded-full bg-white/10 text-white/70"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Quick Actions */}
            <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <motion.button
                    className="p-2 rounded-full glass border border-white/10 text-white/80 hover:text-red-400 hover:border-red-400/30"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                        e.stopPropagation();
                        onRemove(food.id);
                    }}
                >
                    <Trash2 className="w-4 h-4" />
                </motion.button>
            </div>
        </motion.div>
    );
}

function ExpandedCard({ food, onClose }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
        >
            <motion.div
                layoutId={`food-${food.id}`}
                className="relative w-full max-w-2xl rounded-3xl overflow-hidden glass border border-white/10"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Image */}
                <div
                    className="h-72 bg-cover bg-center"
                    style={{ backgroundImage: `url(${food.image})` }}
                />

                {/* Close Button */}
                <motion.button
                    className="absolute top-4 right-4 p-2 rounded-full glass border border-white/20 text-white"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onClose}
                >
                    <X className="w-5 h-5" />
                </motion.button>

                {/* Content */}
                <div className="p-6 space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {food.tags.map((tag, i) => (
                            <span
                                key={i}
                                className="px-3 py-1 text-sm rounded-full glass border border-white/10 text-white/80"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <h2 className="text-3xl font-display font-bold text-white">
                        {food.name}
                    </h2>

                    <p className="text-white/70 leading-relaxed">
                        {food.description}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <div className="flex items-center gap-4">
                            <div className="text-sm text-white/60">
                                <span className="text-orange-500 font-semibold">{food.spiceLevel}%</span> spice
                            </div>
                            <div className="text-sm text-white/60">
                                {food.isVeg ? (
                                    <span className="text-green-500 font-semibold">Vegetarian</span>
                                ) : (
                                    <span>Non-Veg</span>
                                )}
                            </div>
                            <div className="text-sm text-white/60">
                                {'💰'.repeat(food.priceTier)}
                            </div>
                        </div>

                        <motion.button
                            className="px-6 py-2 rounded-full btn-glow text-white font-medium flex items-center gap-2 interactive"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Find Nearby
                            <ExternalLink className="w-4 h-4" />
                        </motion.button>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function BentoGrid() {
    const { likedFoods, removeLikedFood } = useTasteProfile();
    const [expandedFood, setExpandedFood] = useState(null);

    if (likedFoods.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center min-h-[400px] text-center"
            >
                <div className="text-7xl mb-6">🍽️</div>
                <h2 className="text-2xl font-display font-bold text-white mb-2">
                    No Matches Yet
                </h2>
                <p className="text-white/60 max-w-sm">
                    Start swiping to discover dishes you'll love. Your matches will appear here!
                </p>
            </motion.div>
        );
    }

    return (
        <>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-4 auto-rows-[180px]">
                <AnimatePresence mode="popLayout">
                    {likedFoods.map((food, index) => (
                        <FoodCard
                            key={food.id}
                            food={food}
                            index={index}
                            onRemove={removeLikedFood}
                            onExpand={setExpandedFood}
                        />
                    ))}
                </AnimatePresence>
            </div>

            <AnimatePresence>
                {expandedFood && (
                    <ExpandedCard
                        food={expandedFood}
                        onClose={() => setExpandedFood(null)}
                    />
                )}
            </AnimatePresence>
        </>
    );
}
