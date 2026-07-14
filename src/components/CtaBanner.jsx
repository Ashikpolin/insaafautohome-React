function CtaBanner({

    title = "READY TO SERVICE YOUR BIKE?",

    subtitle = "Book your service now and get the best care for your ride.",

    phone = "+8801234567890",

    image = "/images/cta-bike.png"

}) {


    return (

        <section className="cta-banner">


            <div className="container">


                <div className="row align-items-center">



                    {/* Content */}

                    <div className="col-lg-6 col-md-7 cta-content">


                        <h2 className="cta-title">

                            {title}

                        </h2>



                        <p className="cta-sub">

                            {subtitle}

                        </p>



                        <div className="d-flex gap-3 flex-wrap mt-4">



                            {/* Booking Button */}

                            <a

                                href="#"

                                className="btn btn-hero-primary"

                            >


                                <CalendarIcon />


                                BOOK SERVICE NOW


                            </a>




                            {/* Call Button */}

                            <a

                                href={`tel:${phone}`}

                                className="btn btn-hero-outline"

                            >


                                <PhoneIcon />


                                CALL US NOW


                            </a>



                        </div>


                    </div>





                    {/* Image */}

                    <div className="col-lg-6 col-md-5 cta-bike-col d-none d-md-flex">


                        <img

                            src={image}

                            alt="Bike"

                            className="cta-bike-img"

                            onError={(e)=>{

                                e.target.style.display="none"

                            }}

                        />


                    </div>



                </div>


            </div>


        </section>

    )

}



function CalendarIcon(){

    return (

        <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >

            <rect 
                x="3"
                y="4"
                width="18"
                height="18"
                rx="2"
            />

            <line 
                x1="16"
                y1="2"
                x2="16"
                y2="6"
            />

            <line 
                x1="8"
                y1="2"
                x2="8"
                y2="6"
            />

            <line 
                x1="3"
                y1="10"
                x2="21"
                y2="10"
            />

        </svg>

    )

}



function PhoneIcon(){

    return (

        <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >

            <path d="M22 16.92v3a2 2 0 0 1-2.18 2
            19.79 19.79 0 0 1-8.63-3.07
            A19.5 19.5 0 0 1 4.69 12
            A19.79 19.79 0 0 1 1.61 3.41
            2 2 0 0 1 3.6 1.24h3
            a2 2 0 0 1 2 1.72
            c.127.96.361 1.903.7 2.81
            a2 2 0 0 1-.45 2.11L7.91 8.83
            a16 16 0 0 0 6.29 6.29
            l.95-.95
            a2 2 0 0 1 2.11-.45
            c.907.339 1.85.573 2.81.7
            A2 2 0 0 1 22 16.92z"/>

        </svg>

    )

}


export default CtaBanner;