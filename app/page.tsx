import Header from "./components/Header";
import Hero from "./components/Hero";
import PopularVehicles from "./components/PopularVehicles";
import Benefits from "./components/Benefits";
import RentalSteps from "./components/RentalSteps";
import Testimonials from "./components/Testimonials";
import OwnerCTA from "./components/OwnerCTA";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F6F8FB]">
      <Header />
      <Hero />
      <PopularVehicles />
      <Benefits />
      <RentalSteps />
      <Testimonials />
      <OwnerCTA />
      <FAQ />
      <Footer />
    </main>
  );
}