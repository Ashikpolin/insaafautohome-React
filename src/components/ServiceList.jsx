import {useState} from "react";

import ServiceRow from "../components/elements/ServiceRow";

import services from "../data/services";


export function ServiceList(){


    const [search,setSearch] = useState("");



    const filteredServices = services.filter(service=>

        service.name
        .toLowerCase()
        .includes(search.toLowerCase())

    );



    return (

        <section className="svc-list-section py-5">


            <div className="container">



                {/* Header */}

                <div className="row align-items-center mb-4">


                    <div className="col">


                        <span className="section-label">

                            OUR SERVICES

                        </span>


                        <h2 className="section-title">

                            INDIVIDUAL SERVICES

                        </h2>


                    </div>





                    <div className="col-auto">


                        <div className="svc-search">


                            <input

                                type="text"

                                placeholder="Search services..."

                                value={search}

                                onChange={(e)=>
                                    setSearch(e.target.value)
                                }

                            />



                            <span>
                                🔍
                            </span>


                        </div>


                    </div>


                </div>





                {/* Service List */}


                <div className="svc-list">


                    {
                        filteredServices.map(service=>(


                            <ServiceRow

                                key={service.id}

                                service={service}

                            />


                        ))
                    }


                </div>





                {/* Button */}


                <div className="text-center mt-5">


                    <a 
                        href="#"
                        className="btn btn-view-all px-5 py-3"
                    >

                        VIEW ALL SERVICES →

                    </a>


                </div>



            </div>


        </section>

    )

}


export default ServiceList;