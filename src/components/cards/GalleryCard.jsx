function GalleryCard({ image, alt = "Before After" }) {
    return (
        <div className="col-6 col-md-3">
            <div className="gallery-card">
                <img
                    src={image}
                    alt={alt}
                    onError={(e) => {
                        e.target.style.opacity = "0";
                    }}
                />
                <span className="gallery-label label-before">
                    BEFORE
                </span>
                <span className="gallery-label label-after">
                    AFTER
                </span>
            </div>
        </div>
    )

}


export default GalleryCard;