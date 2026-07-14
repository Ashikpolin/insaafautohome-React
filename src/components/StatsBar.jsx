import StatItem from "../components/elements/StatItem";

function StatsBar() {
    const stats = [
        {
            id:1,
            value:"15K+",
            label:"BIKES SERVICED"
        },
        {
            id:2,
            value:"10K+",
            label:"HAPPY CUSTOMERS"
        },
        {
            id:3,
            value:"8+",
            label:"YEARS EXPERIENCE"
        },
        {
            id:4,
            value:"25+",
            label:"EXPERT ENGINEERS"
        }

    ];

    return (

        <div className="stats-bar">
            <div className="container">
                <div className="row g-0 text-center">
                    {
                        stats.map((stat,index)=>(
                            <StatItem
                                key={stat.id}
                                value={stat.value}
                                label={stat.label}
                                last={
                                    index === stats.length - 1
                                }
                            />

                        ))
                    }

                </div>
            </div>
        </div>
    )
}


export default StatsBar;