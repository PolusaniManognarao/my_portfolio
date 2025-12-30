import { Navbar } from '@/components/Navbar/Navbar';
import { Hero } from '@/components/Hero/Hero';
import { ProjectGrid } from '@/components/ProjectGrid/ProjectGrid';
import { Contact } from '@/components/Contact/Contact';
import { Footer } from '@/components/Footer/Footer';
import { PROJECTS } from '@/data/projects';

export default function Home() {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <ProjectGrid projects={PROJECTS} />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
