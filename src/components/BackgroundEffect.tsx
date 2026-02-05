import React, { useMemo } from 'react';

interface BackgroundEffectProps {
    color?: string;
    orbCount?: number;
    particleCount?: number;
    opacity?: number;
}

const BackgroundEffect: React.FC<BackgroundEffectProps> = ({
    color = 'primary',
    orbCount = 2,
    particleCount = 15,
    opacity = 0.1,
}) => {
    const orbs = useMemo(() => {
        return Array.from({ length: orbCount }).map((_, i) => ({
            id: i,
            size: i % 2 === 0 ? 'w-64 h-64' : 'w-48 h-48',
            top: `${20 + Math.random() * 60}%`,
            left: `${10 + Math.random() * 80}%`,
            delay: `${i * 2}s`,
        }));
    }, [orbCount]);

    const particles = useMemo(() => {
        return Array.from({ length: particleCount }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            delay: `${Math.random() * 5}s`,
            duration: `${3 + Math.random() * 4}s`,
        }));
    }, [particleCount]);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
            {/* Orbs */}
            {orbs.map((orb) => (
                <div
                    key={`orb-${orb.id}`}
                    className={`absolute ${orb.size} bg-${color}/${Math.floor(opacity * 100)} rounded-full blur-3xl animate-float`}
                    style={{
                        top: orb.top,
                        left: orb.left,
                        animationDelay: orb.delay,
                    }}
                />
            ))}

            {/* Particles */}
            {particles.map((p) => (
                <div
                    key={`part-${p.id}`}
                    className={`absolute w-1 h-1 bg-${color}/${Math.floor(opacity * 600)} rounded-full animate-float`}
                    style={{
                        left: p.left,
                        top: p.top,
                        animationDelay: p.delay,
                        animationDuration: p.duration,
                    }}
                />
            ))}
        </div>
    );
};

export default BackgroundEffect;
