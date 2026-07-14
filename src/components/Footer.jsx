import FooterColumn from "../components/elements/FooterColumn";
import SocialButton from "../components/elements/SocialButton";


function Footer() {


    const quickLinks = [

        {id: 1, name:"Home"},
        {id: 2, name:"Services"},
        {id: 3, name:"Packages"},
        {id: 4, name:"About Us"},
        {id: 5, name:"Contact Us"}

    ];


    const services = [

        {id: 1, name:"Engine Service"},
        {id: 2, name:"Brake Service"},
        {id: 3, name:"Chain Service"},
        {id: 4, name:"Electrical Service"},
        {id: 5, name:"Full Bike Checkup"}

    ];


    const support = [

        {id: 1, name:"FAQ"},
        {id: 2, name:"Privacy Policy"},
        {id: 3, name:"Terms & Conditions"},
        {id: 4, name:"Refund Policy"}

    ];



    return (

        <footer className="site-footer">

            <div className="container">


                <div className="row g-4 pb-5">


                    {/* Brand */}

                    <div className="col-lg-4 col-md-6">


                        <div className="footer-logo d-flex align-items-center gap-2 mb-3">


                            <div className="logo-icon">

                                <svg
                                    width="34"
                                    height="34"
                                    viewBox="0 0 38 38"
                                    fill="none"
                                >

                                    <path
                                        d="M19 3 L34 9 V20 C34 29 19 35 19 35 C19 35 4 29 4 20 V9 Z"
                                        fill="#111"
                                        stroke="#3ddc4b"
                                        strokeWidth="1.5"
                                    />


                                    <path
                                        d="M15 20 C15 20 14 13 18 11 C18 11 17 14 19 15 L21 13 C23 15 23 18 21 20 L23 25 L21 26 L19 21 L17 26 L15 25 Z"
                                        fill="#3ddc4b"
                                    />

                                </svg>


                            </div>



                            <div className="logo-text">

                                <span className="logo-name">
                                    INSA AF AUTO
                                </span>

                                <span className="logo-tagline">
                                    CARE · QUALITY · TRUST
                                </span>

                            </div>


                        </div>



                        <p className="footer-tagline">

                            We provide professional bike servicing
                            with genuine parts and expert care.

                        </p>



                        <div className="footer-socials d-flex gap-2 mt-3">


                            <SocialButton label="Facebook">
                                f
                            </SocialButton>


                            <SocialButton label="Instagram">
                                ◎
                            </SocialButton>


                            <SocialButton label="YouTube">
                                ▶
                            </SocialButton>


                            <SocialButton label="WhatsApp">
                                ☎
                            </SocialButton>


                        </div>


                    </div>




                    <FooterColumn
                        title="QUICK LINKS"
                        links={quickLinks}
                    />


                    <FooterColumn
                        title="OUR SERVICES"
                        links={services}
                    />


                    <FooterColumn
                        title="SUPPORT"
                        links={support}
                    />




                    {/* Contact */}

                    <div className="col-lg-2 col-md-6 col-6">


                        <h6 className="footer-heading">
                            CONTACT US
                        </h6>


                        <ul className="footer-contacts">


                            <li>
                                📞

                                <a href="tel:+8801234567890">

                                    +880 1234-567890

                                </a>

                            </li>


                            <li>

                                ✉️

                                <a href="mailto:info@insaafauto.com">

                                    info@insaafauto.com

                                </a>

                            </li>


                            <li>

                                📍

                                <span>
                                    123, Middle Badda,
                                    <br/>
                                    Dhaka, Bangladesh
                                </span>

                            </li>


                        </ul>


                    </div>


                </div>




                {/* Bottom */}

                <div className="footer-bottom">


                    <p>
                        © 2024 Insaaf Auto. All rights reserved.
                    </p>


                    <p>
                        Designed with ♥ for Riders
                    </p>


                </div>



            </div>


        </footer>

    )

}


export default Footer;