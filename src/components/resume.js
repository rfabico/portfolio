import data from '../static/data.json';
import ResumeSection from './resumesection';

function Resume() {
  return (
    <div id='Resume' className="resume-section">
      <div className='section-container'>
        <div className="resume-list">
          {data.resume.map((item, i) => (
            <ResumeSection item={item} index={i} key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Resume;