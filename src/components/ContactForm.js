import React, { useState } from "react";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const ContactForm = ({ addContact }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validate = () => {
    const errs = {};
    if (!form.name) errs.name = "Name is required";
    if (!form.phone) errs.phone = "Phone is required";
    if (!form.email) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Email is invalid";
    return errs;
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length > 0) {
      alert(Object.values(errs).join("\n"));
      return;
    }

    try {
      const res = await axios.post(API_URL, form);
      addContact(res.data);
      setForm({ name: "", email: "", phone: "", message: "" });
      setSuccess("Contact submitted!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      {errors.name && <p>{errors.name}</p>}

      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      {errors.email && <p>{errors.email}</p>}

      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      {errors.phone && <p>{errors.phone}</p>}

      <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange} />

      <button type="submit">Submit</button>
      {success && <p className="success">{success}</p>}
    </form>
  );
};

export default ContactForm;
