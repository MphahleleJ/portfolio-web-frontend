import { React, useEffect, useState } from "react";
import { useTestimonialsContext } from "../../hooks/useTestimonialsContext";

import TestimonialDetails from "../TestimonialDetails";
import "./Contact.css";

import LinkInIcon from "../../assets/linkedin.png";
import GithubIcon from "../../assets/github-logo.png";

const Contact = () => {
   const { testimonials, dispatch } = useTestimonialsContext();

   const [testimonialText, setTestimonialText] = useState("");
   const [contactMe, setContactMe] = useState("");

   const [name, setName] = useState("");
   const [email, setEmail] = useState("");
   const [message, setMessage] = useState("");

   // Honeypot
   const [website, setWebsite] = useState("");

   // CAPTCHA states
   const [num1, setNum1] = useState(0);
   const [num2, setNum2] = useState(0);
   const [captchaAnswer, setCaptchaAnswer] = useState("");

   const [loading, setLoading] = useState(false);
   const [status, setStatus] = useState("");
   const [statusType, setStatusType] = useState("");

   // Generate CAPTCHA
   const generateCaptcha = () => {
      const a = Math.floor(Math.random() * 10 + 1);
      const b = Math.floor(Math.random() * 10 + 1);
      setNum1(a);
      setNum2(b);
      setCaptchaAnswer("");
   };

   useEffect(() => {
      const fetchContentByType = async (type, setter) => {
         try {
            const response = await fetch(
               `/api/content/getPublishedContentByType/${type}`
            );
            const json = await response.json();

            if (response.ok && json.content?.length > 0) {
               setter(json.content[0].contentLongText);
            }
         } catch (error) {
            console.error(`Error fetching ${type}:`, error);
         }
      };

      fetchContentByType("TestimonialText", setTestimonialText);
      fetchContentByType("ContactMe", setContactMe);

      const fetchTestimonials = async () => {
         try {
            const response = await fetch(
               "/api/testimonials/getPublishedTestimonials"
            );
            const json = await response.json();

            if (response.ok) {
               dispatch({
                  type: "SET_TESTIMONIALS",
                  payload: json,
               });
            }
         } catch (error) {
            console.error("Error fetching testimonials:", error);
         }
      };

      fetchTestimonials();

      generateCaptcha();
   }, [dispatch]);

   const handleSubmit = async (e) => {
      e.preventDefault();

      setStatus("");
      setStatusType("");

      // Honeypot check
      if (website.trim() !== "") {
         setStatus("Bot activity detected.");
         setStatusType("error");
         return;
      }

      // Validation
      if (!name.trim() || !email.trim() || !message.trim()) {
         setStatus("Please complete all fields.");
         setStatusType("error");
         return;
      }

      // CAPTCHA validation
      const correctAnswer = num1 + num2;

      if (parseInt(captchaAnswer) !== correctAnswer) {
         setStatus("Incorrect CAPTCHA answer. Try again.");
         setStatusType("error");
         generateCaptcha();
         return;
      }

      setLoading(true);

      try {
         const response = await fetch("/api/contact/send-email", {
            method: "POST",
            headers: {
               "Content-Type": "application/json",
            },
            body: JSON.stringify({
               name,
               email,
               message,
               website,
            }),
         });

         const data = await response.json();

         if (response.ok) {
            setStatus("Message sent successfully!");
            setStatusType("success");

            setName("");
            setEmail("");
            setMessage("");
            setWebsite("");

            generateCaptcha();
         } else {
            setStatus(data.error || "Failed to send message.");
            setStatusType("error");
            generateCaptcha();
         }
      } catch (error) {
         console.error(error);
         setStatus("Something went wrong. Please try again.");
         setStatusType("error");
         generateCaptcha();
      }

      setLoading(false);
   };

   return (
      <section id="contactPage">
         <span className="contactPageTitle">Testimonials</span>

         <span className="testimonialsDescription">
            {testimonialText || "Loading..."}
         </span>

         <div className="testimonials">
            {testimonials &&
               testimonials.map((testimonial) => (
                  <TestimonialDetails
                     key={testimonial._id}
                     testimonial={testimonial}
                  />
               ))}
         </div>

         <div id="contacts">
            <h1 className="contactPageTitle">Contact Me</h1>

            <span className="contactDescription">
               {contactMe || "Loading...!"}
            </span>

            {/* Status */}
            {status && (
               <div
                  className={
                     statusType === "success"
                        ? "successMsg"
                        : "errorMsg"
                  }
               >
                  {status}
               </div>
            )}

            <form className="contactForm" onSubmit={handleSubmit}>
               {/* Honeypot */}
               <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  style={{ display: "none" }}
                  tabIndex="-1"
                  autoComplete="off"
               />

               <input
                  type="text"
                  className="name"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
               />

               <input
                  type="email"
                  className="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
               />

               <textarea
                  className="txtMsg"
                  name="message"
                  rows="5"
                  placeholder="Your Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
               />

               {/* CAPTCHA UI */}
               <div className="captchaBox">
                  <label>
                     What is {num1} + {num2} ?
                  </label>

                  <input
                     type="number"
                     value={captchaAnswer}
                     onChange={(e) => setCaptchaAnswer(e.target.value)}
                     placeholder="Enter answer"
                     required
                  />
               </div>

               <button
                  type="submit"
                  className="submitBtn"
                  disabled={loading}
               >
                  {loading ? "Sending..." : "Submit"}
               </button>

               <div className="links">
                  <img src={LinkInIcon} alt="LinkedIn" className="link" />
                  <img src={GithubIcon} alt="Github" className="link" />
               </div>
            </form>
         </div>
      </section>
   );
};

export default Contact;