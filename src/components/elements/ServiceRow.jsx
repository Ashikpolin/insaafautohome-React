function ServiceRow({service}){
    return (
        <div className="svc-row">
            {/* Image */}
            <div className="svc-row__img">
                <img
                    src={service.image}
                    alt={service.name}
                    onError={(e)=>{
                        e.target.parentElement.classList.add("no-img")
                    }}
                />

            </div>


            {/* Icon */}

            <div className="svc-row__icon">


                <svg
                    width="22"
                    height="22"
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

                </svg>


            </div>



            {/* Information */}

            <div className="svc-row__info">


                <h5 className="svc-row__name">

                    {service.name}

                </h5>


                <p className="svc-row__desc">

                    {service.description}

                </p>


            </div>





            {/* Price */}

            <div className="svc-row__price-col">


                <span className="svc-row__from">

                    STARTING FROM

                </span>


                <span className="svc-row__price">

                    {service.price}

                </span>


            </div>






            {/* Time */}

            <div className="svc-row__time-col">


                <span className="svc-row__from">

                    TIME TAKEN

                </span>



                <span className="svc-row__time">


                    <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >

                        <circle
                            cx="12"
                            cy="12"
                            r="10"
                        />


                        <polyline points="12 6 12 12 16 14"/>


                    </svg>


                    {service.time}


                </span>


            </div>





            {/* Action */}

            <div className="svc-row__action">


                <a 
                    href="#"
                    className="btn svc-btn-request"
                >

                    REQUEST SERVICE


                    <span>
                        →
                    </span>


                </a>


            </div>



        </div>

    )

}


export default ServiceRow;