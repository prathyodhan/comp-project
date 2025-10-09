import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Experience from "../components/Experience";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="bg-[#FEFBF6] text-[#1E1E1E] font-sans overflow-x-hidden scroll-smooth">
      <Navbar />
      <section id="hero"><Hero /></section>
      <section id="categories"><Categories /></section>
      <section id="experience"><Experience /></section>
      <Footer />
    </main>
  );
}
