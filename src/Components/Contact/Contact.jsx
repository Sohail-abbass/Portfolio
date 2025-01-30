import { useState } from 'react';
import './Contact.css';

const Contact = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Form Submitted");
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === "name") {
            setName(value);
        } else if (name === "email") {
            setEmail(value);
        } else if (name === "message") {
            setMessage(value);
        }
    }

    return (
        <div className="Contact container">
            <h1 className="text-center">Get in Touch</h1>
            <p className="text-center">Want to get in touch? Fill out the form below:</p>
            <form onSubmit={handleSubmit} className="form-group">
                <label htmlFor="name">Name:</label>
                <input
                    type="text"
                    id="name"
                    name='name'
                    value={name}
                    onChange={handleChange}
                    className="form-control mb-3"
                    placeholder='Your Name'
                />
                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={email}
                    onChange={handleChange}
                    className="form-control mb-3"
                    placeholder='Email'
                />
                <label htmlFor="message">Message:</label>
                <textarea
                    id="message"
                    name="message"
                    value={message}
                    onChange={handleChange}
                    className="form-control mb-3"
                    placeholder='Message...'
                />
                <button type='submit' className="btn btn-primary">Submit</button>
            </form>
            <div className="showFormResult mt-4">
                <h4>Form Result:</h4>
                <div className='card text-primary p-3 m-2'>
                    <p><strong>Name:</strong> {name}</p>
                    <p><strong>Email:</strong> {email}</p>
                    <p><strong>Message:</strong> {message}</p>
                </div>
            </div>
        </div>
    );
}

export default Contact;