const packages = [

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
            "Full Bike Checkup (20+ Points)",
            "Air Filter Cleaning",
            "Performance Tuning",
            "Premium Wash & Polish"

        ]
    }

];


export default packages;