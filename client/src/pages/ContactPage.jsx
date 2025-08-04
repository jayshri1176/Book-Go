import React from 'react';
import './ContactPage.css';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>Let's Get In Touch</h1>
        <p>Have questions or want to plan your next trip? We’d love to hear from you.</p>
      </div>
      <div className="contact-container">
        <form className="contact-form">
          <h2>Send Us a Message</h2>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
        <div className="contact-info">
          <h2>Contact Information</h2>
          <p><strong>Email:</strong> hello@bookandgo.com</p>
          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>Address:</strong> Dream Towers, Travel Street, Goa, India</p>
          <div className="map-frame">
            <iframe
              title="Google Map"
              src="https://maps.google.com/maps?q=Goa&t=&z=13&ie=UTF8&iwloc=&output=embed"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
