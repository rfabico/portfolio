function ResumeItem({ item }) {
  return (
    <div className="resume-entry">
      <div className="resume-entry-header">
        <h2 className="resume-entry-title">{item.title}</h2>
        <div className="resume-meta">
          <span>{item.location}</span>
          <span>•</span>
          <span>{item.date[0]} - {item.date[1]}</span>
        </div>
      </div>
      <ul className="resume-bullets">
        {item.description.map((desc, i) => (
          <li key={i} className="resume-list-item">{desc}</li>
        ))}
      </ul>
    </div>
  );
}

export default ResumeItem;
