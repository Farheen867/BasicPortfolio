import Header from "./components/layout/Header";
import Navbar from "./components/layout/Navbar";
import Services from "./components/services/Services";
import About from "./components/about/About";
import Contact from "./components/contact/Contact";
import Footer from "./components/layout/Footer";
export default function Home(){
  return(
    <div className="container">
      <Header />
      <Navbar />
      <Services />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}