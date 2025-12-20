import React, { useState, useEffect, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [isText, setIsText] = useState(false);
    const [targetRect, setTargetRect] = useState(null);
    const cursorRef = useRef(null);

    const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
    const fastSpringConfig = { stiffness: 400, damping: 28, mass: 0.1 };

    const cursorX = useSpring(0, fastSpringConfig);
    const cursorY = useSpring(0, fastSpringConfig);
    const trailX = useSpring(0, springConfig);
    const trailY = useSpring(0, springConfig);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (targetRect && isHovering) {
                const centerX = targetRect.left + targetRect.width / 2;
                const centerY = targetRect.top + targetRect.height / 2;
                const magnetStrength = 0.3;

                const magnetX = e.clientX + (centerX - e.clientX) * magnetStrength;
                const magnetY = e.clientY + (centerY - e.clientY) * magnetStrength;

                cursorX.set(magnetX);
                cursorY.set(magnetY);
            } else {
                cursorX.set(e.clientX);
                cursorY.set(e.clientY);
            }

            trailX.set(e.clientX);
            trailY.set(e.clientY);
        };

        const handleMouseOver = (e) => {
            const target = e.target;
            const isInteractive =
                target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.closest('.interactive') ||
                target.closest('button') ||
                target.closest('a');

            const isTextElement =
                target.tagName === 'P' ||
                target.tagName === 'H1' ||
                target.tagName === 'H2' ||
                target.tagName === 'H3' ||
                target.tagName === 'SPAN' ||
                target.closest('.text-hover');

            if (isInteractive) {
                const rect = (target.closest('.interactive') || target.closest('button') || target.closest('a') || target).getBoundingClientRect();
                setTargetRect(rect);
                setIsHovering(true);
            } else {
                setTargetRect(null);
                setIsHovering(false);
            }

            setIsText(isTextElement);
        };

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseover', handleMouseOver);
        };
    }, [cursorX, cursorY, trailX, trailY, isHovering, targetRect]);

    return (
        <>
            {/* Main Cursor Dot */}
            <motion.div
                ref={cursorRef}
                className="fixed top-0 left-0 pointer-events-none z-[10000]"
                style={{
                    x: cursorX,
                    y: cursorY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            >
                <motion.div
                    className="rounded-full"
                    animate={{
                        width: isHovering ? 60 : isText ? 4 : 12,
                        height: isHovering ? 60 : isText ? 80 : 12,
                        backgroundColor: isText ? 'rgba(139, 92, 246, 0.3)' : 'rgba(255, 255, 255, 1)',
                        borderRadius: isText ? '2px' : '50%',
                    }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    style={{
                        mixBlendMode: isHovering ? 'difference' : 'normal',
                    }}
                />
            </motion.div>

            {/* Trailing Circle */}
            <motion.div
                className="fixed top-0 left-0 pointer-events-none z-[9999]"
                style={{
                    x: trailX,
                    y: trailY,
                    translateX: '-50%',
                    translateY: '-50%',
                }}
            >
                <motion.div
                    className="rounded-full border-2 border-white/30"
                    animate={{
                        width: isHovering ? 80 : 40,
                        height: isHovering ? 80 : 40,
                        opacity: isHovering ? 0.5 : 0.3,
                        borderColor: isHovering ? 'rgba(139, 92, 246, 0.5)' : 'rgba(255, 255, 255, 0.3)',
                    }}
                    transition={{ type: 'spring', stiffness: 150, damping: 15 }}
                    style={{
                        mixBlendMode: 'difference',
                    }}
                />
            </motion.div>
        </>
    );
}
