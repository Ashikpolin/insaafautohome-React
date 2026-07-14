function SocialButton({ label, children }) {

    return (
        <a
            href="#"
            className="social-btn"
            aria-label={label}
        >

            {children}

        </a>

    )

}


export default SocialButton;