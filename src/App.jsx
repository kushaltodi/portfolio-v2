import Home from "./components/home";
import Header from "./components/header";
import "./App.css";
import About from "./components/about";
import Contact from "./components/contact";
import Footer from "./components/footer";
import { Analytics } from "@vercel/analytics/react"

function App() {
  return (
    <div>
      <Header />
      <Home />
      <About />
      {/* <Blogs /> */}
      <Contact />
      <Footer />
      <Analytics />
    </div>
  );
}

export default App;
