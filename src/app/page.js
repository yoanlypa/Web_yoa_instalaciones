import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServicesMarquee from "@/components/ServicesMarquee";
import Gallery from "@/components/Gallery";
import { getGallery } from "@/lib/gallery-files";
import Services from "@/components/Services";
import DigitalServices from "@/components/DigitalServices";
import Reviews from "@/components/Reviews";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Montador de muebles en Málaga | Yoa Instalaciones",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero />
        <ServicesMarquee />
        <Gallery items={getGallery()} />
        <Services />
        <Reviews />
        <DigitalServices />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
