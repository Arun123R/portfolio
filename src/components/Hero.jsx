import { useEffect, useRef } from 'react';
import Typed from 'typed.js';

function Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ['Web Developer.', '& Fast Learner', '& React Developer.'],
      typeSpeed: 100,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/ArunKumar Dev Resume-v0.3.pdf';
    link.download = 'ArunKumar Dev Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleGithubVisit = () => {
    window.open('https://github.com/Arun123R', '_blank');
  };

  return (
    <section className="firstSection my-[20px] flex items-center justify-around px-0">
      <div className="leftSection my-[50px] w-[30%] text-[3rem] max-md:w-full max-md:text-center max-md:text-[2rem]">
        <div>
          Hi ! My name is{' '}
          <span className="purple font-tangerine text-[5rem] text-[rgb(213,144,245)] max-md:text-[3.5rem]">
            Arun Kumar
          </span>
        </div>
        <div className="mt-2">
          and I am a
          <div>
            <span
              ref={typedRef}
              className="text-[rgb(229,149,241)]"
            ></span>
          </div>
        </div>
        <div className="button pt-[20px] max-md:flex max-md:flex-col max-md:items-center">
          <button
            className="btn mr-[20px] cursor-pointer rounded-[10px] border-2 border-white bg-[#a176bd] px-[24px] py-[12px] text-[20px] text-white transition hover:-translate-y-[2px] hover:bg-[#e47ee8] hover:shadow-[0_8px_20px_rgba(213,144,245,0.4)] max-md:mb-[10px] max-md:w-[80%] max-md:text-[1rem]"
            onClick={handleDownload}
          >
            Download Resume
          </button>
          <button
            className="btn cursor-pointer rounded-[10px] border-2 border-white bg-[#a176bd] px-[24px] py-[12px] text-[20px] text-white transition hover:-translate-y-[2px] hover:bg-[#e47ee8] hover:shadow-[0_8px_20px_rgba(213,144,245,0.4)] max-md:w-[80%] max-md:text-[1rem]"
            onClick={handleGithubVisit}
          >
            Visit Github
          </button>
        </div>
      </div>
      <div className="righttSection w-[30%] max-md:mt-[20px] max-md:w-full">
        <img
          src="/bg.png"
          alt="background"
          className="my-[100px] w-full max-md:my-[20px]"
        />
      </div>
    </section>
  );
}

export default Hero;


