import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Servicios from "@/components/Servicios";
import Galeria from "@/components/Galeria";
import Paquetes from "@/components/Paquetes";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Servicios />
      <Galeria />
      <Paquetes />
      <CTA />
      <Footer />
      <ScrollReveal />
    </>
  );
}
