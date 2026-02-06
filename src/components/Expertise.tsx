import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact, faDocker, faPython, faLaravel, faJsSquare } from '@fortawesome/free-brands-svg-icons'; // Tambah faJsSquare
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const labelsFirst = [
    "PHP",
    "Laravel",
    "MySQL",
    "PostgreSQL",
    "Postman"
];

const labelsSecond = [
    "JavaScript",
    "React",
    "Next.js",
    "TypeScript",
    "HTML5",
    "CSS3",
    "SASS",
    "Redux",
    "Tailwind",
];

const labelsThird = [
    "Python",
    "Flask",
    "FastAPI",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Selenium",
    "BeautifulSoup",
];

function Expertise() {
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Expertise</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faLaravel} size="3x"/>
                    <h3>Backend API Development</h3>
                  <p>I specialize in building robust Backend APIs and scalable web applications using Laravel and modern PHP ecosystems. With a deep understanding of RESTful architecture, I focus on developing secure, high-performance server-side logic and seamless database integrations.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsFirst.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faJsSquare} size="3x"/>
                    <h3>Frontend Development</h3>
                    <p>I build dynamic and responsive user interfaces using modern JavaScript frameworks. I focus on creating seamless user experiences with a clean codebase, ensuring high performance and cross-browser compatibility.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsSecond.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faPython} size="3x"/>
                    <h3>Python & Data Processing</h3>
                    <p>I leverage Python for automation, web scraping, and data manipulation. From building lightweight APIs with Flask to processing complex datasets, I focus on writing efficient scripts to solve technical challenges.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {labelsThird.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;