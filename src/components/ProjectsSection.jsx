function ProjectsSection() {
  return (
    <section className="projects bg-[#05012a] px-[20px] py-[60px] text-center">
      <h1 className="mb-[10px] text-[2.5rem] text-[#d590f5] max-md:text-[2rem]">
        My Projects
      </h1>
      <p className="mb-[40px] text-[#bbbbbb]">
        Here are some of the projects I have worked on:
      </p>

      <div className="projects-container mx-auto flex max-w-[1100px] flex-wrap justify-center gap-[20px] max-md:gap-[15px]">
        <div className="project-card flex-1 basis-[300px] max-w-[350px] rounded-[12px] bg-[#0f0660] p-[20px] text-left shadow-[0_4px_10px_rgba(0,0,0,0.4)] transition-[transform,box-shadow] duration-300 hover:-translate-y-[5px] hover:shadow-[0_6px_14px_rgba(0,0,0,0.6)] max-md:max-w-full">
          <h2 className="mb-[10px] text-[1.4rem] text-[#d590f5] max-md:text-[1.2rem]">
            🎮 Tic Tac Toe
          </h2>
          <p className="mb-[15px] text-[0.95rem] leading-[1.4] text-[#dddddd] max-md:text-[0.85rem]">
            A two-player interactive Tic-Tac-Toe with winning condition logic
            and restart functionality.
          </p>
          <p className="mb-[15px] text-[0.95rem] leading-[1.4] text-[#dddddd] max-md:text-[0.85rem]">
            <b>Skills Used:</b> HTML, CSS, JavaScript
          </p>
          <a
            href="https://github.com/Arun123R/TIc-Tac-Toe-Game.git"
            target="_blank"
            rel="noreferrer"
            className="mr-[10px] inline-block rounded-[6px] bg-[#d590f5] px-[15px] py-[8px] text-[0.9rem] text-white no-underline transition-colors duration-300 hover:bg-[#b96ad9] hover:text-[#05012a] max-md:text-[0.8rem] max-md:px-[12px] max-md:py-[6px]"
          >
            View Code
          </a>
          <a
            href="https://arun123r.github.io/TIc-Tac-Toe-Game/"
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-[6px] bg-[#d590f5] px-[15px] py-[8px] text-[0.9rem] text-white no-underline transition-colors duration-300 hover:bg-[#b96ad9] hover:text-[#05012a] max-md:text-[0.8rem] max-md:px-[12px] max-md:py-[6px]"
          >
            Visit Website
          </a>
        </div>

        <div className="project-card flex-1 basis-[300px] max-w-[350px] rounded-[12px] bg-[#0f0660] p-[20px] text-left shadow-[0_4px_10px_rgba(0,0,0,0.4)] transition-[transform,box-shadow] duration-300 hover:-translate-y-[5px] hover:shadow-[0_6px_14px_rgba(0,0,0,0.6)] max-md:max-w-full">
          <h2 className="mb-[10px] text-[1.4rem] text-[#d590f5] max-md:text-[1.2rem]">
            📺 Hotstar Clone
          </h2>
          <p className="mb-[15px] text-[0.95rem] leading-[1.4] text-[#dddddd] max-md:text-[0.85rem]">
            A Hotstar-like clone with responsive design and styled search
            functionality.
          </p>
          <p className="mb-[15px] text-[0.95rem] leading-[1.4] text-[#dddddd] max-md:text-[0.85rem]">
            <b>Skills Used:</b> HTML, CSS, JavaScript
          </p>
          <a
            href="https://github.com/Arun123R/hotstarClone"
            target="_blank"
            rel="noreferrer"
            className="mr-[10px] inline-block rounded-[6px] bg-[#d590f5] px-[15px] py-[8px] text-[0.9rem] text-white no-underline transition-colors duration-300 hover:bg-[#b96ad9] hover:text-[#05012a] max-md:text-[0.8rem] max-md:px-[12px] max-md:py-[6px]"
          >
            View Code
          </a>
          <a
            href="https://arun123r.github.io/hotstarClone/"
            target="_blank"
            rel="noreferrer"
            className="inline-block rounded-[6px] bg-[#d590f5] px-[15px] py-[8px] text-[0.9rem] text-white no-underline transition-colors duration-300 hover:bg-[#b96ad9] hover:text-[#05012a] max-md:text-[0.8rem] max-md:px-[12px] max-md:py-[6px]"
          >
            Visit Website
          </a>
        </div>

        <div className="project-card flex-1 basis-[300px] max-w-[350px] rounded-[12px] bg-[#0f0660] p-[20px] text-left shadow-[0_4px_10px_rgba(0,0,0,0.4)] transition-[transform,box-shadow] duration-300 hover:-translate-y-[5px] hover:shadow-[0_6px_14px_rgba(0,0,0,0.6)] max-md:max-w-full">
          <h2 className="mb-[10px] text-[1.4rem] text-[#d590f5] max-md:text-[1.2rem]">
            💻 Portfolio Website
          </h2>
          <p className="mb-[15px] text-[0.95rem] leading-[1.4] text-[#dddddd] max-md:text-[0.85rem]">
            This personal portfolio website showcasing my education, projects,
            and contact info.
          </p>
          <p className="mb-[15px] text-[0.95rem] leading-[1.4] text-[#dddddd] max-md:text-[0.85rem]">
            <b>Skills Used:</b> HTML, CSS, JavaScript
          </p>
          <a
            href="https://github.com/Arun123R/Personal-Portfolio.git"
            target="_blank"
            rel="noreferrer"
            className="mr-[10px] inline-block rounded-[6px] bg-[#d590f5] px-[15px] py-[8px] text-[0.9rem] text-white no-underline transition-colors duration-300 hover:bg-[#b96ad9] hover:text-[#05012a] max-md:text-[0.8rem] max-md:px-[12px] max-md:py-[6px]"
          >
            View Code
          </a>
          <a
            href="/"
            className="inline-block rounded-[6px] bg-[#d590f5] px-[15px] py-[8px] text-[0.9rem] text-white no-underline transition-colors duration-300 hover:bg-[#b96ad9] hover:text-[#05012a] max-md:text-[0.8rem] max-md:px-[12px] max-md:py-[6px]"
          >
            View Website
          </a>
        </div>
      </div>
    </section>
  );
}

export default ProjectsSection;


