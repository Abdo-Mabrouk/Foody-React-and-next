"use client";

import { Formik } from "formik";
import * as Yup from "yup";

const ContactSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  subject: Yup.string().required("Subject is required"),
  message: Yup.string().required("Message is required"),
});

export default function ContactForm() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-5 my-20 bg-white shadow-lg rounded-2xl">
      <h2 className="text-2xl font-bold mb-4 text-center">Contact Us</h2>
      <p className="text-gray-500 text-center"> Have questions or feedback? We'd love to hear from you! Fill out the form below, and we'll get back to you as soon as possible.</p>

      <Formik
        initialValues={{ name: "", email: "", subject: "", message: "" }}
        validationSchema={ContactSchema}
        onSubmit={(values, { resetForm }) => {
          console.log("Form Data:", values);
          alert("Form Submitted Successfully!");
          resetForm();
        }}
      >
        {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting }) => (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-medium">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.name}
                className="form-control"
              />
              {errors.name && touched.name && (
                <div className="text-red-500 text-sm">{errors.name}</div>
              )}
            </div>
            <div>
              <label className="block font-medium">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter a valid email"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.email}
                className="form-control"
              />
              {errors.email && touched.email && (
                <div className="text-red-500 text-sm">{errors.email}</div>
              )}
            </div>
            <div>
              <label className="block font-medium">Subject</label>
              <input
                type="text"
                name="subject"
                placeholder="What’s your message about?"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.subject}
                className="form-control"
              />
              {errors.subject && touched.subject && (
                <div className="text-red-500 text-sm">{errors.subject}</div>
              )}
            </div>
            <div>
              <label className="block font-medium">Message</label>
              <textarea
                name="message"
                rows="4"
                placeholder="Write your message here"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.message}
                className="form-control"
              />
              {errors.message && touched.message && (
                <div className="text-red-500 text-sm">{errors.message}</div>
              )}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn block mx-auto"
            >
              Submit
            </button>
          </form>
        )}
      </Formik>
    </div>
  );
}
