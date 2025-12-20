import { useState, useEffect, useCallback } from 'react';

export function useMousePosition(smoothing = 0) {
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [smoothedPosition, setSmoothedPosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    useEffect(() => {
        if (smoothing === 0) {
            setSmoothedPosition(position);
            return;
        }

        let animationFrame;
        const updateSmoothedPosition = () => {
            setSmoothedPosition(prev => ({
                x: prev.x + (position.x - prev.x) * (1 - smoothing),
                y: prev.y + (position.y - prev.y) * (1 - smoothing),
            }));
            animationFrame = requestAnimationFrame(updateSmoothedPosition);
        };

        animationFrame = requestAnimationFrame(updateSmoothedPosition);
        return () => cancelAnimationFrame(animationFrame);
    }, [position, smoothing]);

    const getRelativePosition = useCallback((element) => {
        if (!element) return { x: 0.5, y: 0.5 };
        const rect = element.getBoundingClientRect();
        return {
            x: (position.x - rect.left) / rect.width,
            y: (position.y - rect.top) / rect.height,
        };
    }, [position]);

    return {
        position: smoothing === 0 ? position : smoothedPosition,
        rawPosition: position,
        getRelativePosition,
    };
}
