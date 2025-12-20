import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Leaf, DollarSign } from 'lucide-react';

export default function Card({ food, style, drag, dragConstraints, onDragEnd, zIndex, isTop }) {
    const cardRef = useRef(null);
    const [tilt, setTilt] = useState({ x: 0, y: 0 });
    const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });

    const handleMouseMove = (e) => {
        if (!cardRef.current || !isTop) return;

        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;

        const tiltX = (y - 0.5) * 20;
        const tiltY = (x - 0.5) * -20;

        setTilt({ x: tiltX, y: tiltY });
        setSpotlightPos({ x: x * 100, y: y * 100 });
    };

    const handleMouseLeave = () => {
        setTilt({ x: 0, y: 0 });
        setSpotlightPos({ x: 50, y: 50 });
    };

    const getPriceTierDisplay = (tier) => {
        return '💰'.repeat(tier);
    };

    return (
        <motion.div
            ref={cardRef}
            className="absolute w-80 md:w-96 h-[520px] rounded-3xl overflow-hidden card-shadow interactive"
            style={{
                ...style,
                zIndex,
                perspective: '1000px',
            }}
            drag={drag}
            dragConstraints={dragConstraints}
            dragElastic={0.9}
            onDragEnd={onDragEnd}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileDrag={{ scale: 1.05, cursor: 'grabbing' }}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{
                scale: 1,
                opacity: 1,
                rotateX: isTop ? tilt.x : 0,
                rotateY: isTop ? tilt.y : 0,
            }}
            exit={{
                x: style?.x > 0 ? 500 : -500,
                opacity: 0,
                rotate: style?.x > 0 ? 20 : -20,
                transition: { duration: 0.3 }
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${food.image})` }}
            />

            {/* Dynamic Spotlight Sheen */}
            <div
                className="absolute inset-0 opacity-40 pointer-events-none"
                style={{
                    background: `radial-gradient(circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(255,255,255,0.3) 0%, transparent 50%)`,
                }}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

            {/* Glass Border Glow */}
            <div className="absolute inset-0 border border-white/10 rounded-3xl" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 space-y-4">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                    {food.tags.slice(0, 3).map((tag, i) => (
                        <span
                            key={i}
                            className="px-3 py-1 text-xs font-medium rounded-full glass border border-white/10 text-white/90"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Title */}
                <h2 className="text-2xl md:text-3xl font-bold text-white font-display leading-tight">
                    {food.name}
                </h2>

                {/* Description */}
                <p className="text-sm text-white/70 line-clamp-2">
                    {food.description}
                </p>

                {/* Stats Bar */}
                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    {/* Spice Level */}
                    <div className="flex items-center gap-2">
                        <Flame
                            className={`w-5 h-5 ${food.spiceLevel > 50 ? 'text-orange-500' : 'text-white/40'}`}
                            fill={food.spiceLevel > 50 ? 'currentColor' : 'none'}
                        />
                        <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-orange-500 to-red-500"
                                style={{ width: `${food.spiceLevel}%` }}
                            />
                        </div>
                    </div>

                    {/* Veg Indicator */}
                    <div className="flex items-center gap-1">
                        <Leaf className={`w-5 h-5 ${food.isVeg ? 'text-green-500' : 'text-white/30'}`} />
                        <span className="text-xs text-white/60">
                            {food.isVeg ? 'Veg' : 'Non-Veg'}
                        </span>
                    </div>

                    {/* Price Tier */}
                    <div className="flex items-center gap-1">
                        {[1, 2, 3].map((tier) => (
                            <DollarSign
                                key={tier}
                                className={`w-4 h-4 ${tier <= food.priceTier ? 'text-amber-500' : 'text-white/20'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Swipe Indicators */}
            <motion.div
                className="absolute top-8 left-8 px-4 py-2 rounded-lg border-2 border-red-500 text-red-500 font-bold text-xl rotate-[-15deg] opacity-0"
                style={{
                    opacity: style?.x < -50 ? Math.min(Math.abs(style.x) / 100, 1) : 0
                }}
            >
                NOPE
            </motion.div>
            <motion.div
                className="absolute top-8 right-8 px-4 py-2 rounded-lg border-2 border-green-500 text-green-500 font-bold text-xl rotate-[15deg] opacity-0"
                style={{
                    opacity: style?.x > 50 ? Math.min(Math.abs(style.x) / 100, 1) : 0
                }}
            >
                YUM!
            </motion.div>
        </motion.div>
    );
}
