import { useEffect, useState } from "react";

function NavBar() {
  const [hasShadow, setHasShadow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setHasShadow(true);
      } else {
        setHasShadow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-shadow duration-300 bg-[#101014] ${
        hasShadow ? "shadow-lg" : ""
      }`}
    >
      <div className="py-6 relative z-50">
        <nav className="container mx-auto flex justify-center items-center">
          <div className="links">
            <ul className="flex flex-row gap-x-4 sm:gap-x-14 sm:text-lg md:gap-x-14 md:text-xl lg:gap-x-20 lg:text-xl text-md list-none">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#project">Projects</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
