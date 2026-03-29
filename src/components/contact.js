import data from '../static/data.json'

function Contact() {
    return (
        <div id='Contact' className="bg-neutral-800 text-white px-4 py-16 md:py-24 lg:px-8">
            <h1 className="text-4xl py-2 underline decoration-orange-400 underline-offset-8">Contact Me</h1>
            <p className='text-xl py-2'>Resume or Inquiries: {data.contact[0]}</p>
        </div>
    )
}

export default Contact;