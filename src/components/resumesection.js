import ResumeItem from './resumeitem';

function ResumeSection({ item }) {
  return (
    <div className="resume-section-row">
      <div className="resume-heading">
        <h2 className="resume-heading-title">{Object.keys(item)}</h2>
      </div>
      <div className="resume-items">
        {item[Object.keys(item)].map((school, i) => (
          <ResumeItem item={school} key={i} />
        ))}
      </div>
    </div>
  );
}

export default ResumeSection;