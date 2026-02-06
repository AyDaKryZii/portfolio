import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import '../assets/styles/Main.scss';
import MyPic from '../assets/me.jpeg';

function Main() {

  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src={MyPic} alt="Avatar" />
        </div>
        <div className="content">
          <div className="social_icons">
            <a href="https://github.com/AyDaKryZii" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/ayyubi-danish-a81308295/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
          <h1>Ayyubi Danish</h1>
          <p>Junior Software Developer</p>

          <div className="mobile_social_icons">
            <a href="https://github.com/AyDaKryZii" target="_blank" rel="noreferrer"><GitHubIcon/></a>
            <a href="https://www.linkedin.com/in/ayyubi-danish-a81308295/" target="_blank" rel="noreferrer"><LinkedInIcon/></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;