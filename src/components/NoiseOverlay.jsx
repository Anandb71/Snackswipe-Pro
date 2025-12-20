import React from 'react';

export default function NoiseOverlay() {
    return (
        <svg className="noise-overlay" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <filter id="noise">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.8"
                        numOctaves="4"
                        stitchTiles="stitch"
                    />
                    <feColorMatrix type="saturate" values="0" />
                </filter>
            </defs>
            <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
    );
}
