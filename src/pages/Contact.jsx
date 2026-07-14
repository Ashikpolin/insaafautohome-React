import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";

function Contact(){

    return (

        <>

            <Navbar />
            <Hero />

            <main>
                <h1>
                    Contact Us
                </h1>
                <p>
                    Get in touch with us for any inquiries or support.
                </p>

                <div className="contact-info mt-4">
                    <p><strong>Email:</strong> info@example.com</p>
                    <p><strong>Phone:</strong> (555) 123-4567</p>
                    <p><strong>Address:</strong> 123 Bike Street, City, Country</p>
                </div>

            </main>


            <Footer />

        </>

    )

}


export default Contact;