import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import StatsBar from "../components/StatsBar";
import WhatWeOffer from "../components/cards/WhatWeOffer";
import Packages from "../components/Packages";
import Gallery from "../components/Gallery";
import Reviews from "../components/Reviews";
import Process from "../components/Process";
import CtaBanner from "../components/CtaBanner";
import Footer from "../components/Footer";


function Home(){

    return (

        <>

            <Navbar />

            <Hero />

            <StatsBar />

            <WhatWeOffer />

            <Packages />

            <Gallery />

            <Reviews />

            <Process />

            <CtaBanner />

            <Footer />

        </>

    )

}


export default Home;