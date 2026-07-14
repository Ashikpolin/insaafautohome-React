function PackageCard({ pkg }) {
    return (
        <div className="col-lg-4 col-md-6">
            <div 
                className={
                    pkg.featured
                    ? "pkg-card pkg-card--featured"
                    : "pkg-card"
                }
            >
                {
                    pkg.featured && (

                        <span className="pkg-badge">
                            MOST POPULAR
                        </span>

                    )
                }
                <img

                    src={pkg.image}
                    alt={pkg.name}
                    className="pkg-card-img"
                    onError={(e)=>{
                        e.target.style.display="none"
                    }}

                />
                <div className="pkg-card-body">
                    <h6 className="pkg-name">
                        {pkg.name}
                    </h6>
                    <p className="pkg-sub">
                        {pkg.subtitle}
                    </p>
                    <div className="pkg-price">

                        {pkg.price}

                    </div>
                    <ul className="pkg-features">
                        {
                            pkg.features.map(
                                (feature,index)=>(

                                <li key={index}>
                                    <svg
                                        width="14"
                                        height="14"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >

                                        <polyline points="20 6 9 17 4 12"/>

                                    </svg>
                                    {feature}
                                </li>

                            ))

                        }


                    </ul>
                    <a
                        href="#"
                        className={
                            pkg.featured
                            ? "btn pkg-btn-primary w-100"
                            : "btn pkg-btn-outline w-100"
                        }

                    >
                        BOOK NOW

                    </a>
                </div>
            </div>
        </div>
    )
}


export default PackageCard;