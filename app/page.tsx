import Navbar from "./ui/navbar";
import Banner from "./ui/home/Banner/banner";
import Experience from "./ui/home/experience";
import Projects from "./ui/home/projects";
import Footer from "./ui/home/footer";
import Technology from "./ui/home/technology";

export default function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <Banner />
        <Experience />
        <Projects />
        <Technology />
      </main>
     
      <Footer />
    </div>
  );
}
