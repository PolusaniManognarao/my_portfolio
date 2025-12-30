'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Navbar } from '@/components/Navbar/Navbar';
import { Footer } from '@/components/Footer/Footer';
import { PROJECTS } from '@/data/projects';
import styles from './ProjectDetail.module.scss';

export default function ProjectDetailPage() {
    const params = useParams();
    const project = PROJECTS.find(p => p.id === params.id);
    const [selectedImage, setSelectedImage] = useState(0);

    if (!project) {
        return (
            <div className={styles.notFound}>
                <h1>Project Not Found</h1>
                <Link href="/">Return Home</Link>
            </div>
        );
    }

    return (
        <>
            <Navbar />
            <main className={styles.projectDetail}>
                {/* Back Button */}
                <div className={styles.backButtonWrapper}>
                    <Link href="/" className={styles.backButton}>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M16 10H4M8 6l-4 4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Back to Projects
                    </Link>
                </div>

                {/* Hero Section */}
                <section className={styles.hero}>
                    <div className={styles.heroImage}>
                        <Image
                            src={project.heroImage}
                            alt={project.title}
                            fill
                            className={styles.image}
                            priority
                            quality={95}
                        />
                        <div className={styles.overlay}></div>
                    </div>
                    <div className={styles.heroContent}>
                        <span className={styles.category}>{project.category}</span>
                        <h1 className={styles.title}>{project.title}</h1>
                        <p className={styles.description}>{project.description}</p>
                    </div>
                </section>

                <div className={styles.container}>
                    {/* Image Gallery */}
                    <section className={styles.gallery}>
                        <h2>Gallery</h2>
                        <div className={styles.mainImageWrapper}>
                            <Image
                                src={project.images[selectedImage]}
                                alt={`${project.title} - Image ${selectedImage + 1}`}
                                fill
                                className={styles.mainImage}
                                quality={95}
                            />
                        </div>
                        <div className={styles.thumbnails}>
                            {project.images.map((img, index) => (
                                <button
                                    key={index}
                                    className={`${styles.thumbnail} ${selectedImage === index ? styles.active : ''}`}
                                    onClick={() => setSelectedImage(index)}
                                >
                                    <Image
                                        src={img}
                                        alt={`Thumbnail ${index + 1}`}
                                        fill
                                        className={styles.thumbnailImage}
                                    />
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Project Details Grid */}
                    <div className={styles.detailsGrid}>
                        {/* Specifications */}
                        {project.specs && (
                            <section className={styles.specsSection}>
                                <h2>Technical Specifications</h2>
                                <div className={styles.specsList}>
                                    <div className={styles.specItem}>
                                        <h3>Poly Count</h3>
                                        <p>{project.specs.polyCount}</p>
                                    </div>
                                    <div className={styles.specItem}>
                                        <h3>Materials</h3>
                                        <p>{project.specs.materials}</p>
                                    </div>
                                    <div className={styles.specItem}>
                                        <h3>Rigging</h3>
                                        <p>{project.specs.rigging}</p>
                                    </div>
                                    <div className={styles.specItem}>
                                        <h3>Render Time</h3>
                                        <p>{project.specs.renderTime}</p>
                                    </div>
                                </div>
                            </section>
                        )}

                        {/* Tools Used */}
                        <section className={styles.toolsSection}>
                            <h2>Tools & Software</h2>
                            <div className={styles.toolsGrid}>
                                {project.tools.map((tool) => (
                                    <div key={tool} className={styles.toolBadge}>
                                        {tool}
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
