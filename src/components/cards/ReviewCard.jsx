function ReviewCard({ review }) {

    return (

        <div className="review-card">


            <div className="review-stars">

                {"★".repeat(review.rating)}

            </div>



            <p className="review-text">

                "{review.comment}"

            </p>



            <div className="review-author">


                <div className="review-avatar">

                    {review.avatar || "👤"}

                </div>



                <div>

                    <div className="review-name">

                        {review.name}

                    </div>


                    <div className="review-bike">

                        {review.bike}

                    </div>

                </div>


            </div>


        </div>

    )

}


export default ReviewCard;