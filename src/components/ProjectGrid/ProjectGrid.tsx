'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types';
import { CATEGORIES } from '@/data/projects';
import styles from './ProjectGrid.module.scss';

interface ProjectGridProps {
    projects: Project[];
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({ projects }) => {
    const [activeCategory, setActiveCategory] = useState<string>('All');

    const filteredProjects = activeCategory === 'All'
        ? projects
        : projects.filter(project => project.category === activeCategory);

    return (
        <section className={styles.projectGrid} id="work">
            <div className={styles.container}>
                {/* Section Header */}
                <div className={styles.header}>
                    <h2 className={styles.title}>
                        Featured <span className={styles.gradient}>Works</span>
                    </h2>
                    <p className={styles.description}>
                        A curated selection of my best 3D work across various categories
                    </p>
                </div>

                {/* Category Filter */}
                <div className={styles.filterBar}>
                    {CATEGORIES.map((category) => (
                        <button
                            key={category}
                            className={`${styles.filterButton} ${activeCategory === category ? styles.active : ''}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                <div className={styles.grid}>
                    {filteredProjects.map((project, index) => (
                        <Link
                            href={`/projects/${project.id}`}
                            key={project.id}
                            className={styles.projectCard}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={project.thumbnail}
                                    alt={project.title}
                                    fill
                                    className={styles.projectImage}
                                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                />
                                <div className={styles.imageOverlay}>
                                    <span className={styles.viewProject}>
                                        View Project
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                            <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                </div>
                            </div>

                            <div className={styles.cardContent}>
                                <div className={styles.cardHeader}>
                                    <span className={styles.category}>{project.category}</span>
                                </div>
                                <h3 className={styles.projectTitle}>{project.title}</h3>
                                <p className={styles.projectDescription}>{project.description}</p>

                                {/* Tools Used */}
                                <div className={styles.tools}>
                                    {project.tools.slice(0, 3).map((tool) => (
                                        <span key={tool} className={styles.tool}>{tool}</span>
                                    ))}
                                    {project.tools.length > 3 && (
                                        <span className={styles.tool}>+{project.tools.length - 3}</span>
                                    )}
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {filteredProjects.length === 0 && (
                    <div className={styles.emptyState}>
                        <p>No projects found in this category</p>
                    </div>
                )}
            </div>
        </section>
    );
};
