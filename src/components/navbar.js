import { useState } from 'react';

const navitems = ["About", "Resume", "Projects", "Contact"]

function Navbar() {
    const [activeSection, setActiveSection] = useState("About");

    const handleClick = (section) => {
      setActiveSection(section);
    }

    return (
        <div className="navbar-wrapper">
            <nav className="navbar">
                {navitems.map((section) => (
                    <a
                        href={`#${section}`}
                        key={section}
                        className={`nav-link ${activeSection === section ? 'active' : ''}`}
                        onClick={() => handleClick(section)}
                    >
                        {section}
                    </a>
                ))}
            </nav>
        </div>
    );
}

export default Navbar;
