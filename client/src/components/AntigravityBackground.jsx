import React, { useMemo } from 'react';

const AntigravityBackground = () => {
    // Generate stable positions for 3D-style elements
    const cubes = useMemo(() => 
        [...Array(8)].map((_, i) => ({
            left: (i * 12 + 5) % 90,
            top: (i * 15 + 10) % 85,
            size: 80 + (i % 3) * 40,
            duration: 25 + (i % 4) * 5,
            delay: i * 1.2,
            rotateX: i * 30,
            rotateY: i * 45
        })), []
    );

    const gridLines = useMemo(() => 
        [...Array(20)].map((_, i) => ({
            position: i * 5,
            isVertical: i % 2 === 0,
            delay: i * 0.2
        })), []
    );

    const orbs = useMemo(() => 
        [...Array(12)].map((_, i) => ({
            left: (i * 8.5 + 3) % 95,
            top: (i * 7.2 + 8) % 92,
            size: 60 + (i % 4) * 30,
            duration: 20 + (i % 5) * 4,
            delay: i * 0.9
        })), []
    );

    const particles = useMemo(() => 
        [...Array(40)].map((_, i) => ({
            left: (i * 2.5 + 1) % 99,
            top: (i * 3.7 + 2) % 97,
            size: 1 + (i % 3),
            duration: 8 + (i % 6) * 2,
            delay: (i % 8) * 0.4
        })), []
    );

    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden bg-slate-950">
            {/* Deep gradient base with 3D feel */}
            <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-indigo-950/50 to-slate-950" />
            
            {/* Radial spotlight effect */}
            <div className="absolute inset-0 bg-radial-gradient from-indigo-900/20 via-transparent to-transparent" 
                 style={{ backgroundPosition: '50% 30%' }} />

            {/* Animated gradient mesh */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10 animate-gradient-slow" />
                <div className="absolute inset-0 bg-gradient-to-tl from-indigo-500/10 via-transparent to-cyan-500/10 animate-gradient-slow animation-delay-2000" />
            </div>

            {/* 3D Grid Background */}
            <div className="absolute inset-0 opacity-20" style={{ perspective: '1000px' }}>
                <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
                    {/* Horizontal grid lines */}
                    {gridLines.filter(g => !g.isVertical).map((line, i) => (
                        <div
                            key={`h-${i}`}
                            className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
                            style={{
                                top: `${line.position}%`,
                                animation: `pulseGrid 4s ease-in-out infinite`,
                                animationDelay: `${line.delay}s`
                            }}
                        />
                    ))}
                    {/* Vertical grid lines */}
                    {gridLines.filter(g => g.isVertical).map((line, i) => (
                        <div
                            key={`v-${i}`}
                            className="absolute h-full w-px bg-gradient-to-b from-transparent via-indigo-400/40 to-transparent"
                            style={{
                                left: `${line.position}%`,
                                animation: `pulseGrid 4s ease-in-out infinite`,
                                animationDelay: `${line.delay}s`
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Large glowing orbs */}
            <div className="absolute inset-0">
                <div 
                    className="absolute top-[-15%] left-[-10%] w-[700px] h-[700px] bg-indigo-600 rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-float-slow"
                />
                <div 
                    className="absolute top-[30%] right-[-15%] w-[600px] h-[600px] bg-cyan-500 rounded-full mix-blend-screen filter blur-[120px] opacity-15 animate-float-slow animation-delay-2000"
                />
                <div 
                    className="absolute bottom-[-10%] left-[25%] w-[800px] h-[800px] bg-purple-600 rounded-full mix-blend-screen filter blur-[120px] opacity-15 animate-float-slow animation-delay-4000"
                />
            </div>

            {/* 3D Floating Cubes */}
            <div className="absolute inset-0 opacity-40" style={{ perspective: '1200px' }}>
                {cubes.map((cube, i) => (
                    <div
                        key={`cube-${i}`}
                        className="absolute"
                        style={{
                            left: `${cube.left}%`,
                            top: `${cube.top}%`,
                            width: `${cube.size}px`,
                            height: `${cube.size}px`,
                            transformStyle: 'preserve-3d',
                            animation: `rotate3D ${cube.duration}s linear infinite`,
                            animationDelay: `${cube.delay}s`
                        }}
                    >
                        {/* Cube faces */}
                        <div className="absolute inset-0 border border-cyan-400/30 backdrop-blur-sm bg-gradient-to-br from-cyan-500/5 to-indigo-500/5 rounded-lg"
                             style={{
                                 transform: `rotateY(0deg) translateZ(${cube.size/2}px)`,
                                 boxShadow: '0 0 30px rgba(34, 211, 238, 0.2)'
                             }} />
                        <div className="absolute inset-0 border border-indigo-400/30 backdrop-blur-sm bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-lg"
                             style={{
                                 transform: `rotateY(90deg) translateZ(${cube.size/2}px)`,
                                 boxShadow: '0 0 30px rgba(99, 102, 241, 0.2)'
                             }} />
                        <div className="absolute inset-0 border border-purple-400/30 backdrop-blur-sm bg-gradient-to-br from-purple-500/5 to-cyan-500/5 rounded-lg"
                             style={{
                                 transform: `rotateY(180deg) translateZ(${cube.size/2}px)`,
                                 boxShadow: '0 0 30px rgba(168, 85, 247, 0.2)'
                             }} />
                    </div>
                ))}
            </div>

            {/* Floating Orbs with glow */}
            <div className="absolute inset-0 opacity-50">
                {orbs.map((orb, i) => (
                    <div
                        key={`orb-${i}`}
                        className="absolute rounded-full border-2 border-cyan-400/40 backdrop-blur-sm"
                        style={{
                            left: `${orb.left}%`,
                            top: `${orb.top}%`,
                            width: `${orb.size}px`,
                            height: `${orb.size}px`,
                            background: 'radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, transparent 70%)',
                            boxShadow: `0 0 ${orb.size}px rgba(34, 211, 238, 0.3), inset 0 0 ${orb.size/2}px rgba(34, 211, 238, 0.1)`,
                            animation: `floatOrb ${orb.duration}s ease-in-out infinite`,
                            animationDelay: `${orb.delay}s`
                        }}
                    >
                        <div className="absolute inset-2 rounded-full border border-cyan-300/20" />
                    </div>
                ))}
            </div>

            {/* Particle field */}
            <div className="absolute inset-0 opacity-60">
                {particles.map((particle, i) => (
                    <div
                        key={`particle-${i}`}
                        className="absolute rounded-full bg-cyan-400/70"
                        style={{
                            left: `${particle.left}%`,
                            top: `${particle.top}%`,
                            width: `${particle.size}px`,
                            height: `${particle.size}px`,
                            boxShadow: `0 0 ${particle.size * 4}px rgba(34, 211, 238, 0.8)`,
                            animation: `floatParticle ${particle.duration}s ease-in-out infinite`,
                            animationDelay: `${particle.delay}s`
                        }}
                    />
                ))}
            </div>



            {/* Vignette overlay */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-slate-950/80" />
        </div>
    );
};

export default AntigravityBackground;
