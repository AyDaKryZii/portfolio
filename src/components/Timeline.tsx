import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faGraduationCap } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss'

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Career & Education</h1>
        <VerticalTimeline>
          {/* Current Status */}
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
            contentArrowStyle={{ borderRight: '7px solid  white' }}
            date="January 2026 - Present"
            iconStyle={{ background: '#5000ca', color: '#fff' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <h3 className="vertical-timeline-element-title">Software Engineering Student</h3>
            <h4 className="vertical-timeline-element-subtitle">SMK Telkom 1 Medan</h4>
            <p>
              Focusing on software development, algorithms, and web programming. Currently in my 3rd year (Grade 12), specializing in Software Engineering (RPL).
            </p>
          </VerticalTimelineElement>

          {/* Internship Experience */}
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="Oct 2025 - Dec 2025"
            iconStyle={{ background: '#5000ca', color: '#fff' }}
            icon={<FontAwesomeIcon icon={faBriefcase} />}
          >
            <h3 className="vertical-timeline-element-title">Backend Developer Intern</h3>
            <h4 className="vertical-timeline-element-subtitle">Wilmar Business Institute (WBI Polytechnic)</h4>
            <p>
              Completed an internship focusing on information system development, database management, and internal application maintenance.
            </p>
          </VerticalTimelineElement>

          {/* Start of Vocational School */}
          <VerticalTimelineElement
            className="vertical-timeline-element--work"
            date="July 1, 2023"
            iconStyle={{ background: '#5000ca', color: '#fff' }}
            icon={<FontAwesomeIcon icon={faGraduationCap} />}
          >
            <h3 className="vertical-timeline-element-title">Academic Journey Begins</h3>
            <h4 className="vertical-timeline-element-subtitle">Medan, Indonesia</h4>
            <p>
              Started vocational education majoring in Software Engineering (RPL) to build a strong foundation in professional programming.
            </p>
          </VerticalTimelineElement>
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;