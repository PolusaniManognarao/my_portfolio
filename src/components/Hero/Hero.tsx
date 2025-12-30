'use client';

import React from 'react';
import Image from 'next/image';
import styles from './Hero.module.scss';

interface HeroProps {
    onViewWork?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onViewWork }) => {
    const scrollToWork = () => {
        const workSection = document.getElementById('work');
        workSection?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className={styles.hero}>
            {/* Background Image with Overlay */}
            <div className={styles.heroBackground}>
                <div className={styles.overlay}></div>
                <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3Klx95pabcEKE-yGUiDgsDK4SxHECONVpqjVSXmKaxjHBM4Px5rz0TPCWQ9sDABtwN4Q49rIf9WMcYFKxDZhI3UVZIt-mhKu8Y7EHnFJ3GtCYUTj30tvCH9iZsGM6yb4PvMIB461jVrRQzNHQk7hQXTS2e3VWuUat3EtZPge3bXT4QEVnZceGzp5GTtrVM7R6AXSfiKPirJLv6Pd6QI8LHlZR-3v5mRI3PEAFW7_Pr7OBIwq7hDYZu5dSi6eKowf1BuHZe8YEKNw"
                    alt="3D Abstract Art"
                    fill
                    className={styles.heroImage}
                    priority
                    quality={95}
                />
            </div>

            <div className={styles.container}>
                <div className={styles.content}>
                    {/* Availability Badge */}
                    <div className={styles.badge}>
                        <span className={styles.pulse}></span>
                        <span className={styles.badgeText}>Available for Freelance</span>
                    </div>

                    {/* Main Headline */}
                    <h1 className={styles.headline}>
                        <span className={styles.lineOne}>Bringing</span>
                        <span className={styles.lineTwo}>Imagination</span>
                        <span className={styles.lineThree}>to Real-Time</span>
                    </h1>

                    {/* Subtitle */}
                    <p className={styles.subtitle}>
                        3D Artist specializing in immersive Blender & Unreal Engine environments.
                        Creating digital realities that defy physics.
                    </p>

                    {/* CTA Buttons */}
                    <div className={styles.ctaGroup}>
                        <button
                            className={styles.primaryCta}
                            onClick={onViewWork || scrollToWork}
                        >
                            <span>See Selected Works</span>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>

                        <button className={styles.secondaryCta}>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M6.3 2.84A10 10 0 0 1 17.16 13.7L15 11.54a7 7 0 0 0-6.46-6.46L6.3 2.84zM4.07 4.07l3.53 3.53a7 7 0 0 0 8.8 8.8l3.53 3.53A10 10 0 0 1 4.07 4.07z" />
                                <circle cx="10" cy="10" r="2" />
                            </svg>
                            <span>Showreel 2024</span>
                        </button>
                    </div>
                </div>

                {/* Decorative Stats Card */}
                <div className={styles.statsCard}>
                    <div className={styles.statsHeader}>
                        <div className={styles.iconWrapper}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                            </svg>
                        </div>
                        <div>
                            <h3>Rendering...</h3>
                            <p>Cycles X • 4096 Samples</p>
                        </div>
                    </div>
                    <div className={styles.progressBar}>
                        <div className={styles.progressFill}></div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className={styles.scrollIndicator} onClick={scrollToWork}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M7 13l5 5 5-5M7 6l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
        </section>
    );
};
