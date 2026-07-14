import PackageCard from "./cards/PackageCard";

function Packages(){
    const packages=[
        {
            id:1,
            name:"BASIC PACKAGE",
            subtitle:"Essential Care",
            price:"৳1,499",
            image:"/images/pkg-basic.jpg",
            featured:false,

            features:[
                "Engine Oil Change",
                "Chain Cleaning",
                "Brake Check",
                "Basic Wash"
            ]
        },
        {
            id:2,
            name:"STANDARD PACKAGE",
            subtitle:"Complete Care",
            price:"৳2,499",
            image:"/images/pkg-standard.jpg",
            featured:true,

            features:[
                "Engine Oil Change",
                "Chain & Sprocket Service",
                "Brake Service",
                "Electrical Check",
                "Full Body Wash"
            ]

        },
        {
            id:3,
            name:"PREMIUM PACKAGE",
            subtitle:"Premium Care",
            price:"৳3,999",
            image:"/images/pkg-premium.jpg",
            featured:false,

            features:[
                "Everything in Standard",
                "Full Bike Checkup",
                "Air Filter Cleaning",
                "Performance Tuning",
                "Premium Wash"
            ]
        }
    ];
    return (
        <section className="packages-section py-5">
            <div className="container">
                <div className="row align-items-center mb-4">
                    <div className="col">
                        <span className="section-label">
                            SERVICE PACKAGES
                        </span>
                        <h2 className="section-title">
                            CHOOSE THE BEST FOR YOUR BIKE
                        </h2>
                    </div>
                </div>
                <div className="row g-4">
                    {
                        packages.map(pkg => (
                            <PackageCard
                                key={pkg.id}
                                pkg={pkg}
                            />
                        ))
                    }
                </div>
            </div>
        </section>
    )

}


export default Packages;