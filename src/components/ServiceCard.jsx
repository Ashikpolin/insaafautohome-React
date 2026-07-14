function ServiceCard({ title, description, icon }) {
  return (
    <div className="service-card">
      <div className="service-card-img">
        <img src="images/service-engine.jpg" alt={title} onError={(e) => e.target.parentElement.classList.add('no-img')} />
      </div>
      <div className="service-card-body">
            <div className="service-icon">
               {icon}
            </div>
            <h6 className="service-name">{title}</h6>
            <p className="service-desc">{description}</p>
            <span className="service-from">STARTING FROM</span>
            <span className="service-price">৳800</span>
          </div>
    </div>
  );
}

export default ServiceCard;