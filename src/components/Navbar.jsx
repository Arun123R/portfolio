import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  const linkBaseClasses =
    'transition duration-300 hover:text-[rgb(114,138,245)] hover:text-[1.01rem]';

  const isActive = (path) =>
    location.pathname === path ||
    (path === '/' && location.pathname === '/index.html');

  return (
    <nav className="fixed top-0 z-[1000] flex h-[70px] w-full items-center justify-around bg-[#0f0660]">
      <div className="left font-tangerine text-[2.5rem] text-white">
        Arun&apos;s Portfolio
      </div>
      <ul className="flex justify-center">
        <li className="mx-[25px] my-[5px] list-none">
          <Link
            to="/"
            className={`${linkBaseClasses} ${isActive('/') ? 'font-bold' : ''}`}
          >
            Home
          </Link>
        </li>
        <li className="mx-[25px] my-[5px] list-none">
          <Link
            to="/about"
            className={`${linkBaseClasses} ${
              isActive('/about') ? 'font-bold' : ''
            }`}
          >
            About
          </Link>
        </li>
        <li className="mx-[25px] my-[5px] list-none">
          <Link
            to="/education"
            className={`${linkBaseClasses} ${
              isActive('/education') ? 'font-bold' : ''
            }`}
          >
            Education
          </Link>
        </li>
        <li className="mx-[25px] my-[5px] list-none">
          <Link
            to="/projects"
            className={`${linkBaseClasses} ${
              isActive('/projects') ? 'font-bold' : ''
            }`}
          >
            Projects
          </Link>
        </li>
        <li className="mx-[25px] my-[5px] list-none">
          <Link
            to="/experience"
            className={`${linkBaseClasses} ${
              isActive('/experience') ? 'font-bold' : ''
            }`}
          >
            Experience
          </Link>
        </li>
        <li className="mx-[25px] my-[5px] list-none">
          <Link
            to="/contact"
            className={`${linkBaseClasses} ${
              isActive('/contact') ? 'font-bold' : ''
            }`}
          >
            Contact me
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;


