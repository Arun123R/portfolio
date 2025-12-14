function EducationSection() {
  return (
    <section className="educationSection mt-[70px] bg-[#05012a] px-[80px] py-[100px] font-poppins text-white max-md:px-[20px] max-md:pb-[40px]">
      <h2 className="mb-[30px] inline-block border-b-2 border-[#19278f] pb-[5px] text-[2.5rem] text-[#d590f5]">
        Education
      </h2>

      <div className="education-card relative mb-[20px] overflow-hidden rounded-[10px] border-l-[4px] border-[#d590f5] bg-[#0f0660] px-[25px] py-[20px] shadow-[0_4px_10px_rgba(0,0,0,0.3)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-[8px] hover:bg-[#180b80] hover:shadow-[0_8px_20px_rgba(213,144,245,0.4)] max-md:flex max-md:flex-col max-md:items-center">
        <img
          src="/aktulogo.png"
          alt="AKTU Logo"
          className="edu-logo absolute right-[15px] top-[10px] h-auto w-[100px] bg-none opacity-100 transition-transform duration-300 hover:scale-[1.1] max-md:relative max-md:mb-[20px] max-md:w-[70px] max-md:opacity-50"
        />
        <strong className="text-[1.2rem] text-[#e7e7ff]">
          B.Tech in Computer Science
        </strong>
        <p className="my-[5px] text-[1rem] text-[#c7c8f7]">
          Lloyd Institute of Engineering and Technology, Greater Noida
        </p>
        <p className="my-[5px] text-[1rem] text-[#c7c8f7]">
          2022 – 2026 (Expected)
        </p>
      </div>

      <div className="education-card relative mb-[20px] overflow-hidden rounded-[10px] border-l-[4px] border-[#d590f5] bg-[#0f0660] px-[25px] py-[20px] shadow-[0_4px_10px_rgba(0,0,0,0.3)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-[8px] hover:bg-[#180b80] hover:shadow-[0_8px_20px_rgba(213,144,245,0.4)] max-md:flex max-md:flex-col max-md:items-center">
        <img
          src="/upmsplogo.png"
          alt="UPMSP Logo"
          className="edu-logo absolute right-[15px] top-[10px] h-auto w-[100px] bg-none opacity-100 transition-transform duration-300 hover:scale-[1.1] max-md:relative max-md:mb-[20px] max-md:w-[70px] max-md:opacity-50"
        />
        <strong className="text-[1.2rem] text-[#e7e7ff]">
          12th (Intermediate)
        </strong>
        <p className="my-[5px] text-[1rem] text-[#c7c8f7]">
          Shri Ram Saraswati Vidya Mandir Inter College, Budaun
        </p>
        <p className="my-[5px] text-[1rem] text-[#c7c8f7]">Passed in 2021 – 80.4%</p>
      </div>

      <div className="education-card relative mb-[20px] overflow-hidden rounded-[10px] border-l-[4px] border-[#d590f5] bg-[#0f0660] px-[25px] py-[20px] shadow-[0_4px_10px_rgba(0,0,0,0.3)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-[8px] hover:bg-[#180b80] hover:shadow-[0_8px_20px_rgba(213,144,245,0.4)] max-md:flex max-md:flex-col max-md:items-center">
        <img
          src="/upmsplogo.png"
          alt="UPMSP Logo"
          className="edu-logo absolute right-[15px] top-[10px] h-auto w-[100px] bg-none opacity-100 transition-transform duration-300 hover:scale-[1.1] max-md:relative max-md:mb-[20px] max-md:w-[70px] max-md:opacity-50"
        />
        <strong className="text-[1.2rem] text-[#e7e7ff]">
          10th (High School)
        </strong>
        <p className="my-[5px] text-[1rem] text-[#c7c8f7]">
          Shri Krishna Inter College, Budaun
        </p>
        <p className="my-[5px] text-[1rem] text-[#c7c8f7]">Passed in 2019 – 83.4%</p>
      </div>
    </section>
  );
}

export default EducationSection;


