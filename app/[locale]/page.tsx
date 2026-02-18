import HeroSlider from '@/components/home/HeroSlider';
import AboutSection from '@/components/home/AboutSection';
import ProcessSection from '@/components/home/ProcessSection';
import MiniGallery from '@/components/home/MiniGallery';
import ContactSection from '@/components/home/ContactSection';

export default function HomePage() {
    return (
        <>
            <HeroSlider />
            <AboutSection />
            <ProcessSection />
            <MiniGallery />
            <ContactSection />
        </>
    );
}
