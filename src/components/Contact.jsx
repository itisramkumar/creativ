import "./Contact.css";
function Contact(){
    return(
        <>
            <section className="contact-section">
                <p className="contact-head">Want to uplift your business?</p>
                <p className="contact-subhead">Mail us your requirements and hit us a call. Our team would call you back in the next 5 mins.</p>
                <form className="form">
                    <input type="text"  placeholder="Full Name" required/>
                    <div className="input">
                        <input type="text" placeholder="Email" required />
                        <input type="tel"  placeholder="Phone Number" required/>
                    </div>
                    
                    <textarea rows="4" type="text"  placeholder="Hi, Creativ Team..."></textarea>
                    <button type="submit">Get a callback in 5 mins</button>
                </form>
            </section>
        </>
    )
}
export default Contact;