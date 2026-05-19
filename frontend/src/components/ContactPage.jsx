

import React from "react";

const ContactPage = () => {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">

            {/* Heading */}
            <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
            <div className="mt-1 text-gray-600">
                <p>📧 Email: support@ClothesBZ.com</p>
                <p>📞 Phone: +91 9876543210</p>
                <p>📍 Address: Mumbai, India</p>
            </div>

            <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* 📝 Contact Form */}
                <div className="bg-white p-6 rounded-2xl shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Send Message</h2>

                    <form className="flex flex-col gap-4">
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="border p-3 rounded-lg"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            className="border p-3 rounded-lg"
                        />

                        <textarea
                            placeholder="Your Message"
                            rows="5"
                            className="border p-3 rounded-lg"
                        ></textarea>

                        <button className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
                            Send Message
                        </button>
                    </form>
                </div>

                {/* 📍 Map Section */}
                <div className="bg-white p-4 rounded-2xl shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Our Location</h2>

                    <iframe
                        title="location"
                        src="https://www.google.com/maps?q=Mumbai&output=embed"
                        className="w-full h-[350px] rounded-lg border"
                        loading="lazy"
                    ></iframe>
                </div>

            </div>
        </div>
    );
};

export default ContactPage;