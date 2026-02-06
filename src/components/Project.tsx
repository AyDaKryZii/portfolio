import React from "react";
import mock01 from '../assets/images/mock01.png';
import mock02 from '../assets/images/mock02.png';
import mock03 from '../assets/images/mock03.png';
import mock04 from '../assets/images/mock04.png';
import '../assets/styles/Project.scss';
import space from '../assets/space x 1000.png';
import wbi from '../assets/foto wbi.jpg';
import yugioh from '../assets/yugioh.png';
import portfolio from '../assets/portfolio.png';

function Project() {
    return(
    <div className="projects-container" id="projects">
        <h1>Personal Projects</h1>
        <div className="projects-grid">
            {/* Project 1: Space X 1000 */}
            <div className="project">
                <a href="https://github.com/AyDaKryZii" target="_blank" rel="noreferrer">
                    <img src={space} className="zoom" alt="thumbnail" width="100%"/>
                </a>
                <a href="https://github.com/username/spacex1000" target="_blank" rel="noreferrer">
                    <h2>Space X 1000</h2>
                </a>
                <p>A fast-paced 2D arcade shooter game built with Python and Pygame, featuring custom physics, enemy AI, and progressive difficulty levels.</p>
            </div>

            {/* Project 2: HRMS */}
            <div className="project">
                <a href="https://github.com/FR156/PKL" target="_blank" rel="noreferrer">
                    <img src={wbi} className="zoom" alt="thumbnail" width="100%"/>
                </a>
                <a href="https://github.com/AyDaKryZii" target="_blank" rel="noreferrer">
                    <h2>HRMS (Human Resource Management System)</h2>
                </a>
                <p>A full-stack employee management platform. Developed using React for the frontend and Laravel for the robust Backend API to handle attendance and payroll.</p>
            </div>

            {/* Project 3: Yu-Gi-Oh Deck Website */}
            <div className="project">
                <a href="https://github.com/AyDaKryZii" target="_blank" rel="noreferrer">
                    <img src={yugioh} className="zoom" alt="thumbnail" width="100%"/>
                </a>
                <a href="https://github.com/AyDaKryZii" target="_blank" rel="noreferrer">
                    <h2>Yu-Gi-Oh! Deck Builder</h2>
                </a>
                <p>A web application to manage and build Yu-Gi-Oh card decks. Built with Laravel, featuring a complex database schema for card attributes and user collections.</p>
            </div>

            {/* Project 4: Portfolio Website */}
            <div className="project">
                <a href="https://github.com/AyDaKryZii" target="_blank" rel="noreferrer">
                    <img src={portfolio} className="zoom" alt="thumbnail" width="100%"/>
                </a>
                <a href="https://github.com/AyDaKryZii" target="_blank" rel="noreferrer">
                    <h2>Professional Portfolio</h2>
                </a>
                <p>Personal portfolio website designed to showcase my skills and projects. Developed with React, SASS, and modern UI components for a responsive experience.</p>
            </div>
        </div>
    </div>
    );
}

export default Project;