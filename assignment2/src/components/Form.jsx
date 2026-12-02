import { useState } from "react";
import Button from "./Button";

function Form({ title }) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));

    setSubmitted(false);
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log(formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <div className="form-container">

      <h2>{title}</h2>

      <form onSubmit={handleSubmit}>

        <label htmlFor="name">Full Name</label>

        <input
          id="name"
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email Address</label>

        <input
          id="email"
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="message">Message</label>

        <textarea
          id="message"
          name="message"
          placeholder="Enter your message"
          value={formData.message}
          onChange={handleChange}
          rows="5"
          required
        />

        <Button
          text="Submit Message"
          type="submit"
        />

        {submitted && (
          <p className="success-message" role="status">
            Thank you! Your form was submitted.
          </p>
        )}

      </form>

    </div>
  );
}

export default Form;