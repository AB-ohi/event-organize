import Contact from "@/component/HomeComponent/Contact/Contact";
import Dresses from "@/component/HomeComponent/Dresses/Dresses";
import Services from "@/component/HomeComponent/Services/Services";
import Venue from "@/component/HomeComponent/Venue/Venue";
import WeddingPlanner from "@/Page/Home/HomeBody/WeddingPlanner";



const Body = () => {
  return (
    <div>
      <WeddingPlanner />
      <section id="services">
        <Services />
      </section>

      <section id="venue">
        <Venue />
      </section>

      <section id="dresses">
        <Dresses />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </div>
  );
};

export default Body;
