function ExperienceSection() {
  return (
    <section className="mt-[70px] bg-[#05012a] px-[80px] py-[100px] font-poppins text-white max-md:px-[20px] max-md:pb-[40px]">
      <h2 className="mb-[30px] inline-block border-b-2 border-[#19278f] pb-[5px] text-[2.5rem] text-[#d590f5]">
        Experience
      </h2>

      <div className="space-y-[20px]">
        {/* Experience 1 */}
        <div className="relative overflow-hidden rounded-[10px] border-l-[4px] border-[#d590f5] bg-[#0f0660] px-[25px] py-[20px] shadow-[0_4px_10px_rgba(0,0,0,0.3)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-[8px] hover:bg-[#180b80] hover:shadow-[0_8px_20px_rgba(213,144,245,0.4)]">
          <div className="mb-[5px] text-[1.2rem] text-[#e7e7ff]">
            MERN Stack Developer Intern
          </div>
          <div className="mb-[5px] text-[1rem] text-[#c7c8f7]">
            TechTok4U Pvt. Limited
          </div>
          <div className="mb-[10px] text-[0.95rem] text-[#c7c8f7]">
            Duration: 12 September – 30 November
          </div>
          <div className="mb-[8px] text-[0.95rem] text-[#c7c8f7]">
            <span className="font-semibold text-[#d590f5]">Tech Stack:</span>{' '}
            MongoDB, Express.js, React.js, Node.js, TypeScript
          </div>
          <ul className="list-disc space-y-[4px] pl-[20px] text-[0.95rem] text-[#c7c8f7]">
            <li>Worked on a real-world ERP (Enterprise Resource Planning) system.</li>
            <li>Built scalable frontend modules using React.</li>
            <li>Integrated APIs and handled complex business logic.</li>
            <li>Used TypeScript for better type safety and maintainable code.</li>
            <li>Collaborated with cross-functional development teams.</li>
          </ul>
        </div>

        {/* Experience 2 */}
        <div className="relative overflow-hidden rounded-[10px] border-l-[4px] border-[#d590f5] bg-[#0f0660] px-[25px] py-[20px] shadow-[0_4px_10px_rgba(0,0,0,0.3)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-[8px] hover:bg-[#180b80] hover:shadow-[0_8px_20px_rgba(213,144,245,0.4)]">
          <div className="mb-[5px] text-[1.2rem] text-[#e7e7ff]">
            Frontend Developer (React)
          </div>
          <div className="mb-[5px] text-[1rem] text-[#c7c8f7]">AppVersal</div>
          <div className="mb-[10px] text-[0.95rem] text-[#c7c8f7]">
            Duration: 2 December – Present
          </div>
          <div className="mb-[8px] text-[0.95rem] text-[#c7c8f7]">
            <span className="font-semibold text-[#d590f5]">Tech Stack:</span>{' '}
            React.js, JavaScript, Tailwind CSS
          </div>
          <ul className="list-disc space-y-[4px] pl-[20px] text-[0.95rem] text-[#c7c8f7]">
            <li>
              Working as a React Frontend Developer on a live production project.
            </li>
            <li>Developing reusable, scalable UI components.</li>
            <li>Implementing real-time features and business requirements.</li>
            <li>Improving performance, responsiveness, and code quality.</li>
            <li>Collaborating closely with backend and product teams.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;


