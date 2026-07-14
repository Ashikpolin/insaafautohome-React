import ReviewCard from "./cards/ReviewCard";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination } from "swiper/modules";

function Reviews() {


    const reviews = [

        {
            id:1,
            rating:5,
            comment:
            "Excellent service! My bike feels brand new. Highly recommended.",
            name:"Rafiqul Islam",
            bike:"Yamaha R15"
        },


        {
            id:2,
            rating:5,
            comment:
            "Professional team and genuine parts. Best garage in town!",
            name:"Mehedi Hasan",
            bike:"Honda CB500"
        },


        {
            id:3,
            rating:5,
            comment:
            "Quick service and fair pricing. Will come again for sure.",
            name:"Sabbir Hossain",
            bike:"Suzuki Gixxer"
        },


        {
            id:4,
            rating:5,
            comment:
            "Very satisfied with the service quality and behavior of the staff.",
            name:"Tanvir Ahmed",
            bike:"TVS Apache RTR"
        },


        {
            id:5,
            rating:5,
            comment:
            "Honest pricing and on-time delivery every single time.",
            name:"Karim Uddin",
            bike:"Bajaj Pulsar NS200"
        }

    ];



    return (

        <section className="reviews-section py-5">


            <div className="container">


                {/* Header */}

                <div className="row align-items-center mb-4">


                    <div className="col">


                        <span className="section-label">

                            CUSTOMER REVIEWS

                        </span>


                        <h2 className="section-title">

                            WHAT OUR CUSTOMERS SAY

                        </h2>


                    </div>



                    <div className="col-auto">
                        <a 
                            href="#"
                            className="btn btn-view-all"
                        >

                            VIEW ALL REVIEWS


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



                {/* Reviews */}

                <Swiper
                    modules={[Navigation, Pagination]}
                    navigation
                    pagination={{ clickable: true }}
                    spaceBetween={24}
                    breakpoints={{
                        0: {
                            slidesPerView: 1,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        992: {
                            slidesPerView: 3,
                        },
                    }}
                >
                    {
                        reviews.map(review => (
                            <SwiperSlide key={review.id}>
                                <ReviewCard review={review} />
                            </SwiperSlide>
                        ))
                    }
                </Swiper>
            </div>
        </section>

    )

}


export default Reviews;