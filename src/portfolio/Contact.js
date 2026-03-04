import React, { useState } from "react";

const Contact = () => {

  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.subject) newErrors.subject = "Subject is required";
    if (!formData.message) newErrors.message = "Message is required";

    if (Object.keys(newErrors).length !== 0) {
      setErrors(newErrors);
    } else {
      console.log("Submitted:", formData);
      alert("Form submitted successfully!");
      setErrors({});
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center text-white">
      
      <form
        onSubmit={handleSubmit}
        className="flex flex-col w-96 gap-3 shadow-2xl border rounded-md px-6 py-6"
      >
        <h2 className="text-xl font-medium text-center">
          Get in Touch
        </h2>

        <label>Name</label>
        <input
          type="text"
          name="name"
          className="border rounded-md px-2 py-1 text-black"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className="text-red-500">{errors.name}</p>}

        <label>Email</label>
        <input
          type="email"
          name="email"
          className="border rounded-md px-2 py-1 text-black"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="text-red-500">{errors.email}</p>}

        <label>Subject</label>
        <input
          type="text"
          name="subject"
          className="border rounded-md px-2 py-1 text-black"
          value={formData.subject}
          onChange={handleChange}
        />
        {errors.subject && <p className="text-red-500">{errors.subject}</p>}

        <label>Your Message</label>
        <textarea
          name="message"
          className="border rounded-md px-2 py-2 text-black"
          value={formData.message}
          onChange={handleChange}
        />
        {errors.message && <p className="text-red-500">{errors.message}</p>}

        <button
          type="submit"
          className="bg-sky-600 text-white px-4 py-2 rounded-md hover:bg-sky-400 transition"
        >
          Submit
        </button>

      </form>

    </div>
  );
};

export default Contact;