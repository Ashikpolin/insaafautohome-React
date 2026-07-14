function ProcessStep({ step }) {
    return (
        <div className="col-6 col-md-4 col-lg process-step">
            <div className="process-icon-wrap">
                {step.icon}
                <span className="process-num">
                    {step.number}
                </span>
            </div>
            <h6 className="process-title">
                {step.title}
            </h6>
            <p className="process-desc">
                {step.description}
            </p>
        </div>

    )

}


export default ProcessStep;