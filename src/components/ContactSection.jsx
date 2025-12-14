function ContactSection() {
  return (
    <section className="contactSection">
      <div className="contact-container mx-auto my-[50px] max-w-[800px] rounded-[10px] bg-[#0f0660] px-[80px] py-[100px] shadow-[0_0_20px_rgba(213,144,245,0.2)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-[8px] hover:bg-[#180b80] hover:shadow-[0_8px_20px_rgba(213,144,245,0.4)] max-md:mx-[20px] max-md:px-[20px] max-md:py-[40px]">
        <h1 className="mb-[30px] text-center text-[2rem] text-[#d590f5] max-md:text-[1.6rem]">
          Contact
        </h1>
        <div className="contact-info flex flex-col gap-[20px] text-[1.1rem] leading-[1.6] max-md:text-[1rem]">
          <p>
            <strong className="text-[#d590f5]">Email:</strong>{' '}
            arunkumarbdn7@gmail.com
          </p>
          <p>
            <strong className="text-[#d590f5]">Phone:</strong> +91 8267973047
          </p>
          <p>
            <strong className="text-[#d590f5]">Address:</strong> Village
            Rasoolpur Bilhari,Budaun, Uttar Pradesh, 243601
          </p>
          <div className="contact-links">
            <p>
              <strong className="text-[#d590f5]">LinkedIn:</strong>{' '}
              <a
                href="https://www.linkedin.com/in/arun-kumar-a91a50291"
                target="_blank"
                rel="noreferrer"
                className="text-[#85b4ff] no-underline transition-colors duration-300 hover:text-white"
              >
                linkedin.com/in/Arun-kumar-profile
              </a>
            </p>
            <p>
              <strong className="text-[#d590f5]">GitHub:</strong>{' '}
              <a
                href="https://github.com/Arun123R"
                target="_blank"
                rel="noreferrer"
                className="text-[#85b4ff] no-underline transition-colors duration-300 hover:text-white"
              >
                github.com/Arun123R
              </a>
            </p>
            <p>
              <strong className="text-[#d590f5]">Portfolio:</strong>{' '}
              <a
                href="https://arun123r.github.io/Personal-Portfolio/"
                target="_blank"
                rel="noreferrer"
                className="text-[#85b4ff] no-underline transition-colors duration-300 hover:text-white"
              >
                https://arun123r.github.io/Personal-Portfolio/
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;


