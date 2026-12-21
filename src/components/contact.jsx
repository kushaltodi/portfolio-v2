function Contact() {
  return (
    <div>
      {" "}
      <section id="contact" className="contact sec-pad dynamicBg">
        <div className="main-container">
          <h2 className="heading heading-sec heading-sec__mb-med">
            <span className="heading-sec__main heading-sec__main--lt">
              Contact
            </span>
            <span className="heading-sec__sub heading-sec__sub--lt">
              I’m open to full-stack engineering roles and new projects. I can help
              bring your business online, automate manual workflows, or add AI to your product.
              Email me at <a href="mailto:kushaltodi2@gmail.com">kushaltodi2@gmail.com</a> or use the form below.
            </span>
          </h2>
          <div className="contact__form-container">
            <form
              className="contact__form"
              method="POST"
              action="https://formspree.io/f/xrgwnvwk"
            >
              <input type="hidden" name="form-name" value="form 1" />
              <div className="contact__form-field">
                <label className="contact__form-label" htmlFor="topic">What would you like to discuss?</label>
                <select className="contact__form-input" id="topic" name="topic" defaultValue="">
                  <option value="">Select a topic (optional)</option>
                  <option>Job opportunity</option>
                  <option>New product</option>
                  <option>Business digitization</option>
                  <option>AI automation</option>
                  <option>AI integration</option>
                </select>
              </div>
              <div className="contact__form-field">
                <label className="contact__form-label" htmlFor="name">
                  Name
                </label>
                <input
                  required
                  placeholder="Enter Your Name"
                  type="text"
                  className="contact__form-input"
                  name="name"
                  id="name"
                />
              </div>
              <div className="contact__form-field">
                <label className="contact__form-label" htmlFor="email">
                  Email
                </label>
                <input
                  required
                  placeholder="Enter Your Email"
                  type="email"
                  className="contact__form-input"
                  name="email"
                  id="email"
                />
              </div>
              <div className="contact__form-field">
                <label className="contact__form-label" htmlFor="message">
                  Message
                </label>
                <textarea
                  required
                  cols="30"
                  rows="10"
                  className="contact__form-input"
                  placeholder="Enter Your Message"
                  name="message"
                  id="message"
                ></textarea>
              </div>
              <button type="submit" className="btn btn--theme contact__btn">
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
