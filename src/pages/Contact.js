import React from 'react';
import EnquiryForm from '../components/EnquiryForm';
import { Phone, Mail, MapPin } from 'lucide-react';
export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>Contact <span>Us</span></h1>
          <p>Talk to our team about your dream property</p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <p><Phone size={18} /> +91 98765 43210</p>
            <p><Mail size={18} /> info@yourrealty.com</p>
            <p><MapPin size={18} /> Chennai, Tamil Nadu</p>
          </div>
          <a className="btn btn-gold" href="tel:+919876543210"><Phone size={16} /> Call Now</a>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}