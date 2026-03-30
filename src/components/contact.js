import data from '../static/data.json';

function Contact() {
  return (
    <div id='Contact' className="contact-section">
      <h1 className="contact-title">Contact Me</h1>
      <p className='contact-text'>Resume or Inquiries: {data.contact[0]}</p>
    </div>
  );
}

export default Contact;