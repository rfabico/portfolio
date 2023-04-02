import { useState } from 'react';

const navitems = ["About", "Resume", "Portfolio", "Contact"]

function Navbar() {
    const [activeSection, setActiveSection] = useState("About");

    const handleClick = (section) => {
      setActiveSection(section);
    }

    return(
        <div class="fixed top-0 z-50 hidden w-full bg-neutral-900/50 p-4 backdrop-blur sm:block">
            <nav className="flex justify-center gap-x-8 text-white">
                {navitems.map(section => (
                    <a
                    href={`#${section}`}
                    className={`${
                        activeSection === `${section}` ? "text-orange-500" : "text-white"
                      } px-4 py-2 cursor-pointer`}
                      onClick={() => handleClick(section)}
                    >
                        {section}
                    </a>
                ))}
            </nav>
        </div>
    )
}

export default Navbar;
