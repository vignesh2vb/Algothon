import React, { useMemo } from 'react';

interface GlobalBackgroundProps {
    shootingStarCount?: number;
    particleCount?: number;
}

const GlobalBackground: React.FC<GlobalBackgroundProps> = ({
    shootingStarCount = 5,
    particleCount = 25,
}) => {
    // Shooting stars from the right side
    const shootingStarsRight = useMemo(() => {
        return Array.from({ length: Math.ceil(shootingStarCount / 2) }).map((_, i) => ({
            id: i,
            top: `${Math.random() * 60}%`,
            right: `${-5 + Math.random() * 10}%`,
            delay: `${Math.random() * 20}s`,
            duration: `${4 + Math.random() * 6}s`,
            color: i % 3 === 0 ? 'text-primary' : i % 3 === 1 ? 'text-secondary' : 'text-accent',
        }));
    }, [shootingStarCount]);

    // Shooting stars from the left side
    const shootingStarsLeft = useMemo(() => {
        return Array.from({ length: Math.floor(shootingStarCount / 2) }).map((_, i) => ({
            id: i + 100,
            top: `${Math.random() * 60}%`,
            left: `${-5 + Math.random() * 10}%`,
            delay: `${5 + Math.random() * 20}s`,
            duration: `${4 + Math.random() * 6}s`,
            color: i % 3 === 0 ? 'text-accent' : i % 3 === 1 ? 'text-primary' : 'text-secondary',
        }));
    }, [shootingStarCount]);

    const particles = useMemo(() => {
        return Array.from({ length: particleCount }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            delay: `${Math.random() * 8}s`,
            duration: `${5 + Math.random() * 7}s`,
            // Slightly larger particles with varied sizes
            size: Math.random() > 0.7 ? 'w-1.5 h-1.5' : 'w-1 h-1',
            color: i % 4 === 0 ? 'bg-primary/35' : i % 4 === 1 ? 'bg-secondary/35' : i % 4 === 2 ? 'bg-accent/35' : 'bg-white/25',
        }));
    }, [particleCount]);

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {/* Grid background */}
            <div className="absolute inset-0 bg-grid opacity-15" />

            {/* Radial glow */}
            <div className="absolute inset-0 bg-radial-glow opacity-30" />

            {/* Shooting Stars from Right */}
            {shootingStarsRight.map((star) => (
                <div
                    key={`star-r-${star.id}`}
                    className={`shooting-star animate-shooting-star ${star.color}`}
                    style={{
                        top: star.top,
                        right: star.right,
                        animationDelay: star.delay,
                        animationDuration: star.duration,
                    }}
                />
            ))}

            {/* Shooting Stars from Left */}
            {shootingStarsLeft.map((star) => (
                <div
                    key={`star-l-${star.id}`}
                    className={`shooting-star-left animate-shooting-star-left ${star.color}`}
                    style={{
                        top: star.top,
                        left: star.left,
                        animationDelay: star.delay,
                        animationDuration: star.duration,
                    }}
                />
            ))}

            {/* Floating particles - slightly larger */}
            {particles.map((p) => (
                <div
                    key={`particle-${p.id}`}
                    className={`absolute ${p.size} ${p.color} rounded-full animate-float`}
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

export default GlobalBackground;
