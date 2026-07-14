import ProcessStep from "../components/elements/ProcessStep";

function Process() {
    const steps = [
        {
            id:1,
            number:"01",
            title:"SCHEDULE SERVICE",
            description:"Book online or visit our garage.",

            icon:(
                <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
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
        },


        {
            id:2,
            number:"02",
            title:"BIKE INSPECTION",
            description:"We inspect your bike thoroughly.",

            icon:(

                <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >

                    <circle 
                        cx="11"
                        cy="11"
                        r="8"
                    />

                    <line
                        x1="21"
                        y1="21"
                        x2="16.65"
                        y2="16.65"
                    />

                </svg>

            )

        },


        {
            id:3,
            number:"03",
            title:"SERVICE EXECUTION",
            description:"Our experts service your bike.",

            icon:(

                <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >

                    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/>

                </svg>

            )

        },


        {
            id:4,
            number:"04",
            title:"QUALITY CHECK",
            description:"We ensure 100% quality.",

            icon:(

                <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >

                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>

                    <polyline points="9 12 11 14 15 10"/>

                </svg>

            )

        },


        {
            id:5,
            number:"05",
            title:"DELIVERY",
            description:"Your bike is ready to ride.",

            icon:(

                <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >

                    <circle 
                        cx="12"
                        cy="12"
                        r="10"
                    />

                    <polyline points="12 6 12 12 16 14"/>

                </svg>

            )

        }

    ];



    return (

        <section className="process-section py-5">


            <div className="container">


                <span className="section-label">

                    OUR PROCESS

                </span>


                <h2 className="section-title mb-5">

                    HOW WE WORK

                </h2>



                <div className="row g-4">


                    {
                        steps.map(step => (

                            <ProcessStep

                                key={step.id}

                                step={step}

                            />

                        ))
                    }


                </div>


            </div>


        </section>

    )

}


export default Process;