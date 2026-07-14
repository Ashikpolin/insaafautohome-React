function StatItem({ value, label, last }) {

    return (

        <div 
            className={
                last
                ? "col-6 col-md-3 stat-item border-end-0"
                : "col-6 col-md-3 stat-item"
            }
        >

            <div className="stat-value">
                {value}
            </div>


            <div className="stat-label">
                {label}
            </div>

        </div>

    )

}


export default StatItem;