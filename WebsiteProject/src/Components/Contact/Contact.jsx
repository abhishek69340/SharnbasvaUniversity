import React, { useState } from 'react'
import "./Contact.css"
import msg_icon from "../../assets/msg-icon.png"
import mail_icon from "../../assets/mail-icon.png"
import phone_icon from "../../assets/phone-icon.png"
import location_icon from "../../assets/location-icon.png"
import white_arrow from "../../assets/white-arrow.png"

const Contact = () => {

const [result, setResult] = useState("");

const onSubmit = async (event) => {
  event.preventDefault();
  const formData = new FormData(event.target);
  formData.append("access_key", "27970014-4984-472c-90ec-dab8dccad8cb");

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData
  });

  const data = await response.json();

  if (data.success) {
    setResult("Email sent Successfully!");
    event.target.reset(); // ✅ This clears all input fields
  } else {
    setResult("Error");
  }
};


  return (
    <div className='contact'>
        <div className="contact-col">
            <h3>Send us a message <img src={msg_icon} alt="" /></h3>
            <p>Fell free to reach out through contact form or find our contact information below. Your feedback, questions, and suggestions are important to us as we strive to proide exceptional service to our university community.</p>
            <ul>
                <li><img src={mail_icon} alt="" />contactus@Sharnbasvauniversity.com</li>
                <li><img src={phone_icon} alt="" />+91 1234567890</li>
                <li><img src={location_icon} alt="" />Vidya Nagar, Kalaburgi</li>
            </ul>
        </div>
        <div className="contact-col">
            <form onSubmit={onSubmit}>
                <label>Your Name</label>
                <input type='text' name="name" placeholder='Enter your name' required/>
                <label>Phone Number</label>
                <input type="tel" name="phone" placeholder='Enter the Mobile Number' required/>
                <label>Write your Message here</label>
                <textarea name="message" rows="6" placeholder='Enter your Messsage here' required></textarea>
                <button type='submit' className='btn dark-btn'>Submit Now <img src={white_arrow} alt="" /></button>
            </form>
            <span>{result}</span>
        </div>
    </div>
  )
}

export default Contact
