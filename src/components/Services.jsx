import "./Services.css";
function Services(){
    return(
        <>
            <p className="services-headline">What Services do we provide?</p>
            <div className="cards">
                <div className="service-card">
                    <p className="service-name">Web Development</p>
                    <ul className="service-list">
                        <li>Fixed-Timeline Launch</li>
                        <li>95+ Google PageSpeed & Mobile-First Guarantee</li>
                        <li>Transparent, Flat-Rate Pricing</li>
                        <li>100% Full Code & Asset Ownership</li>
                        <li>15-Day Post-Launch Safety Net</li>
                    </ul>
                </div>
                <div className="service-card">
                    <p className="service-name">Brand Design</p>
                    <ul className="service-list">
                        <li>Design + Development Under One Roof</li>
                        <li>Complete, Future-Ready Design Systems</li>
                        <li>Real-World Application Testing Before Sign-Off</li>
                        <li>Plug-and-Play Handover & Full IP Ownership</li>
                    </ul>
                </div>
            </div>
        </>
    )
}
export default Services;
