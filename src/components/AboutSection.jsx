function AboutSection() {
  return (
    <section className="about-container px-[80px] py-[100px] max-md:px-[20px] max-md:pb-[40px]">
      <h2 className="mb-[30px] inline-block border-b-2 border-[#19278f] pb-[8px] text-[2.5rem] text-[#d590f5]">
        About Me
      </h2>
      <div className="about-content flex flex-wrap items-center gap-[40px] max-md:flex-col max-md:text-center">
        <div className="about-text min-w-[280px] flex-1">
          <h3 className="mb-[15px] text-[1.6rem] text-[#e4d5f6] max-md:text-[1.3rem]">
            Hi, I&apos;m Arun Kumar 👋
          </h3>
          <p className="text-[1rem] leading-[1.8] text-[#c7c8f7] max-md:text-[0.95rem]">
            I am a B.Tech Computer Science student at Lloyd Institute of
            Engineering and Technology (AKTU), expected to graduate in 2026.
            Passionate about full-stack development, I enjoy building
            interactive websites and exploring new technologies like Node.js,
            React, and databases.
            <br />
            <br />
            Apart from coding, I also love designing user interfaces and
            solving real-world problems through efficient code. I&apos;m a fast
            learner and always open to new challenges.
          </p>
        </div>
        <div className="about-img flex min-w-[250px] flex-1 justify-center">
          <img
            src="/passportSizePhoto.png"
            alt="Arun Kumar"
            className="w-[250px] rounded-full border-[4px] border-[#d590f5] shadow-[0_0_25px_rgba(213,144,245,0.4)] transition hover:scale-[1.05] hover:shadow-[0_0_30px_rgba(213,144,245,0.6)] max-md:w-[180px]"
          />
        </div>
      </div>
    </section>
  );
}

export default AboutSection;


