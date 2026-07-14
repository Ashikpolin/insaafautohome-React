import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import { ServiceList } from "../components/ServiceList";
import Packages from "../components/Packages";

function Services(){

    return (

        <>

            <Navbar />
            <Hero />

            <ServiceList />
            <Packages />

            <Footer />

        </>

    )

}


export default Services;