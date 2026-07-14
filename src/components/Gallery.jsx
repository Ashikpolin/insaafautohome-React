import GalleryCard from "./cards/GalleryCard";

function Gallery() {
    const galleryItems = [
        {
            id: 1,
            image: "/images/gallery-1.jpg"
        },

        {
            id: 2,
            image: "/images/gallery-2.jpg"
        },

        {
            id: 3,
            image: "/images/gallery-3.jpg"
        },

        {
            id: 4,
            image: "/images/gallery-4.jpg"
        }

    ];

    return (

        <section className="gallery-section py-5">
            <div className="container">
                {/* Header */}
                <div className="row align-items-center mb-4">
                    <div className="col">
                        <span className="section-label">
                            OUR WORK
                        </span>
                        <h2 className="section-title">
                            BEFORE & AFTER
                        </h2>
                    </div>
                    <div className="col-auto">
                        <a 
                            href="#"
                            className="btn btn-view-all"
                        >
                            VIEW GALLERY
                            <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line 
                                    x1="5"
                                    y1="12"
                                    x2="19"
                                    y2="12"
                                />
                                <polyline 
                                    points="12 5 19 12 12 19"
                                />
                            </svg>
                        </a>
                    </div>
                </div>

                {/* Gallery Cards */}
                <div className="row g-3">
                    {
                        galleryItems.map(item => (

                            <GalleryCard

                                key={item.id}

                                image={item.image}

                            />

                        ))
                    }
                </div>
            </div>
        </section>

    )

}


export default Gallery;