function FooterColumn({ title, links }) {

    return (

        <div className="col-lg-2 col-md-6 col-6">

            <h6 className="footer-heading">
                {title}
            </h6>


            <ul className="footer-links">

                {
                    links.map((link, index)=>(

                        <li key={index}>

                            <a href={link.url || "#"}>
                                {link.name}
                            </a>

                        </li>

                    ))
                }

            </ul>

        </div>

    )

}


export default FooterColumn;