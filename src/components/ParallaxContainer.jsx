import React, { useMemo } from 'react';
import { motion, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';

function Particle({ index, mouseX, mouseY }) {
    const baseX = useMemo(() => Math.random() * 100, []);
    const baseY = useMemo(() => Math.random() * 100, []);
    const size = useMemo(() => Math.random() * 30 + 10, []);
    const speed = useMemo(() => Math.random() * 0.5 + 0.2, []);
    const delay = useMemo(() => Math.random() * 2, []);

    const x = useTransform(mouseX, [0, 1], [baseX - 10 * speed, baseX + 10 * speed]);
    const y = useTransform(mouseY, [0, 1], [baseY - 10 * speed, baseY + 10 * speed]);

    const shapes = ['rounded-full', 'rounded-sm rotate-45', 'rounded-full'];
    const colors = [
        'bg-violet-500/10',
        'bg-pink-500/10',
        'bg-cyan-500/10',
        'bg-amber-500/10',
    ];

    return (
        <motion.div
            className={`absolute ${shapes[index % shapes.length]} ${colors[index % colors.length]}`}
            style={{
                left: `${baseX}%`,
                top: `${baseY}%`,
                width: size,
                height: size,
                x,
                y,
            }}
            animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
                rotate: [0, 180, 360],
            }}
            transition={{
                duration: 8 + delay * 2,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: delay,
            }}
        />
    );
}

export default function ParallaxContainer({ children }) {
    const { position, rawPosition } = useMousePosition(0.9);

    const mouseXRaw = useMotionValue(0.5);
    const mouseYRaw = useMotionValue(0.5);

    React.useEffect(() => {
        mouseXRaw.set(rawPosition.x / window.innerWidth);
        mouseYRaw.set(rawPosition.y / window.innerHeight);
    }, [rawPosition, mouseXRaw, mouseYRaw]);

    const mouseX = useSpring(mouseXRaw, { stiffness: 50, damping: 20 });
    const mouseY = useSpring(mouseYRaw, { stiffness: 50, damping: 20 });

    const bgX = useTransform(mouseX, [0, 1], ['-5%', '5%']);
    const bgY = useTransform(mouseY, [0, 1], ['-5%', '5%']);

    const particles = useMemo(() => Array.from({ length: 15 }, (_, i) => i), []);

    return (
        <div className="relative min-h-screen overflow-hidden bg-void">
            {/* Layer 1: Deep Background with gradient */}
            <motion.div
                className="absolute inset-0 z-0"
                style={{ x: bgX, y: bgY }}
            >
                <div
                    className="absolute inset-[-20%] w-[140%] h-[140%]"
                    style={{
                        background: `
              radial-gradient(ellipse at 20% 20%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
              radial-gradient(ellipse at 80% 80%, rgba(236, 72, 153, 0.1) 0%, transparent 50%),
              radial-gradient(ellipse at 50% 50%, rgba(6, 182, 212, 0.05) 0%, transparent 70%),
              linear-gradient(180deg, #0a0a0f 0%, #0f0f18 50%, #0a0a0f 100%)
            `,
                    }}
                />
            </motion.div>

            {/* Layer 2: Floating Particles */}
            <div className="absolute inset-0 z-10 overflow-hidden">
                {particles.map((i) => (
                    <Particle key={i} index={i} mouseX={mouseX} mouseY={mouseY} />
                ))}
            </div>

            {/* Animated Glow Orbs */}
            <motion.div
                className="absolute w-96 h-96 rounded-full blur-3xl opacity-20"
                style={{
                    background: 'radial-gradient(circle, rgba(139, 92, 246, 0.8) 0%, transparent 70%)',
                    left: '10%',
                    top: '20%',
                }}
                animate={{
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />
            <motion.div
                className="absolute w-80 h-80 rounded-full blur-3xl opacity-15"
                style={{
                    background: 'radial-gradient(circle, rgba(236, 72, 153, 0.8) 0%, transparent 70%)',
                    right: '15%',
                    bottom: '30%',
                }}
                animate={{
                    x: [0, -80, 0],
                    y: [0, 60, 0],
                    scale: [1, 1.3, 1],
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            {/* Layer 3: Vignette & Scanlines */}
            <div
                className="absolute inset-0 z-20 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at center, transparent 0%, rgba(10, 10, 15, 0.8) 100%)',
                }}
            />

            {/* Scanline Effect */}
            <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden opacity-[0.03]">
                <div
                    className="absolute inset-0 h-[200%]"
                    style={{
                        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)',
                        animation: 'scanline 8s linear infinite',
                    }}
                />
            </div>

            {/* Content */}
            <div className="relative z-30">
                {children}
            </div>
        </div>
    );
}
