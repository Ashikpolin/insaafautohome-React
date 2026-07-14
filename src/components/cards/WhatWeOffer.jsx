import ServiceCard from "../ServiceCard";


function WhatWeOffer() {
    const services = [
        {
            id:1,
            title:"Bike Servicing",
            description:
            "Complete bike inspection, tuning and maintenance by professional mechanics.",
            icon:"🔧"
        },
        {
            id:2,
            title:"Engine Repair",
            description:
            "Advanced engine diagnosis and repair service for all motorcycle brands.",
            icon:"⚙️"
        },
        {
            id:3,
            title:"Oil Change",
            description:"Premium engine oil replacement for smooth and powerful performance.",
            icon:"🛢️"
        },
        {
            id:4,
            title:"Brake Service",
            description:
            "Brake checking, adjustment and replacement service for your safety.",
            icon:"🛞"
        },
        {
            id:5,
            title:"Electrical Repair",
            description:
            "Battery, wiring, light and electrical system solutions.",
            icon:"⚡"
        },
        {
            id:6,
            title:"Bike Wash",
            description:
            "Professional cleaning and detailing service for your bike.",
            icon:"🚿"
        }
    ];

    return (
        <div className="services-section py-5">
            <div className="container">

                <div className="row align-items-center mb-4">
                    <div className="col">
                        <span className="section-label">OUR SERVICES</span>
                        <h2 className="section-title">WHAT WE OFFER</h2>
                    </div>
                    <div className="col-auto">
                        <a href="#" className="btn btn-view-all">
                        VIEW ALL SERVICES
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                        </a>
                    </div>
                </div>

                <div className="row g-3">
                    
                    {
                        services.map(service => (
                            <div 
                                className="col-lg col-md-4 col-sm-6"
                                key={service.id}
                            >

                                <ServiceCard
                                    icon={service.icon}
                                    title={service.title}
                                    description={service.description}
                                />
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}


export default WhatWeOffer;