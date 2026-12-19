import Home from './components/home';
import Products from './components/products';
import About from './components/about';
import Reservation from './components/reserve';
import Contact from './components/contact';

export default function Site() {
  return (
    <>
      <Home />
      <Products />
      <About />
      <Reservation />
      <Contact />
    </>
  );
}