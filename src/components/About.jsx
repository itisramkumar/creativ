import "./About.css";

function About(){
    return(
        <>
            <p className="about-head">What is Creativ?</p>
            
            <div className="founder-card">
                <p className="sub-head">Founder's Note</p>
                <p className="founder-content">
                    Most businesses don’t have a product problem—they have a clarity problem.
                    Over the years, I watched great companies struggle to grow simply because their online presence didn't match the quality of their. <span className="core-problem"> They were stuck with outdated websites that confused visitors, or disconnected branding that failed to build trust in the first five seconds.</span>              
                </p>
                <p className="founder-content">
                    I founded Creativ to bridge that gap.
                </p>
                <p className="founder-content">
                    We believe that design isn’t just about making things look good, it’s about making your business easy to understand, easy to trust, and impossible to ignore. Whether we are shaping a brand identity from scratch or engineering a high-converting website, our goal is simple: to turn your digital presence into your strongest growth asset.
                    <span className="core-problem"> We don’t rely on bloated templates or empty agency jargon. Instead, we partner closely with founders and teams to build sharp, purposeful brands and fast, intuitive websites that actually move the needle.</span>
                     Thank you for visiting our corner of the web. If you're ready to build something that truly represents where your business is headed next, I’d love to hear your story.
                </p>
                <p className="founder-name">
                    Arunchala Kumaran
                </p>
                <p className="designation">
                    Founder & CEO, Creativ
                </p>
            </div>
        </>
    )
}
export default About;