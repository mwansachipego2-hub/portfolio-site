import { useState } from "react";
import emailjs from "emailjs-com";
import toast, { Toaster } from "react-hot-toast";
import { FaGithub, FaLinkedin, FaPhone } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.message) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      const toastId = toast.loading("Sending message...");

      emailjs
        .send(
          "service_iavvycu",   // Your EmailJS Service ID
          "template_94tczql",  // Your EmailJS Template ID
          {
            name: formData.name,
            email: formData.email,
            message: formData.message,
          },
          "He2cb2UZ8E-0ESeiE"  // Your EmailJS Public Key
        )
        .then(
          () => {
            toast.dismiss(toastId);
            toast.success("Message sent successfully!");
            setFormData({ name: "", email: "", message: "" });
          },
          () => {
            toast.dismiss(toastId);
            toast.error("Failed to send message. Please try again.");
          }
        );
    }
  };

  return (
    <div className="section text-center">
      <h1 className="font-display text-4xl font-bold text-primary mb-6">
        Contact Me
      </h1>
      <p className="text-secondary font-body max-w-lg mx-auto mb-8">
        Have questions or want to collaborate? Send me a message below.
      </p>

      {/* Direct contact info */}
      <div className="flex flex-col items-center space-y-3 mb-8 font-body">
        <a href="tel:+260969628431" className="flex items-center hover:text-accent transition-colors">
          <FaPhone className="mr-2" /> +260 969 628 431
        </a>
        <a
          href="https://github.com/mwansachipego2-hub"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center hover:text-accent transition-colors"
        >
          <FaGithub className="mr-2" /> GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/chipego-mwansa"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center hover:text-accent transition-colors"
        >
          <FaLinkedin className="mr-2" /> LinkedIn
        </a>
      </div>

      {/* Contact form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-card rounded-xl p-6 w-full max-w-md mx-auto space-y-4 text-left"
      >
        <div>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-muted rounded-lg px-4 py-2 font-body focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        <div>
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-muted rounded-lg px-4 py-2 font-body focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        <div>
          <textarea
            name="message"
            placeholder="Your Message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            className="w-full border border-muted rounded-lg px-4 py-2 font-body focus:outline-none focus:ring-2 focus:ring-primary"
          ></textarea>
          {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
        </div>

        <button
          type="submit"
          className="w-full bg-accent text-white font-body font-semibold py-2 rounded-lg shadow-card hover:bg-orange-500 transition-colors"
        >
          Send Message
        </button>
      </form>

      {/* Toast container */}
      <Toaster position="top-center" />
    </div>
  );
}

export default Contact;
