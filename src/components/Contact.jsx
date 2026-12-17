
function Contact() {
  return (
    <section className="contact" id="contact">

      <h1>Contact Me</h1>

      <p>Have a project in mind? Let's talk!</p>

      <form>
        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Your Email"
        />

        <textarea
          placeholder="Your Message"
          rows="5"
        ></textarea>

        <button type="submit">
          Send Message
        </button>
      </form>

    </section>
  );
}

export default Contact;
