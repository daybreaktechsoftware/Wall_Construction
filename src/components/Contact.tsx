import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // return (
  //   <section id="contact" className="py-24 bg-white">
  //     <div className="container mx-auto px-4">
  //       <div className="text-center mb-16">
  //         <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
  //           Get In Touch
  //         </h2>
  //         <p className="text-xl text-gray-600 max-w-2xl mx-auto">
  //           Ready to start your project? Contact us for a free consultation and
  //           quote
  //         </p>
  //       </div>

  //       <div className="grid md:grid-cols-2 gap-12">
  //         <div>
  //           <h3 className="text-2xl font-bold text-gray-900 mb-6">
  //             Send Us a Message
  //           </h3>
  //           <form onSubmit={handleSubmit} className="space-y-6">
  //             <div>
  //               <label
  //                 htmlFor="name"
  //                 className="block text-sm font-medium text-gray-700 mb-2"
  //               >
  //                 Full Name *
  //               </label>
  //               <input
  //                 type="text"
  //                 id="name"
  //                 name="name"
  //                 value={formData.name}
  //                 onChange={handleChange}
  //                 required
  //                 className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
  //                 placeholder="John Doe"
  //               />
  //             </div>

  //             <div>
  //               <label
  //                 htmlFor="email"
  //                 className="block text-sm font-medium text-gray-700 mb-2"
  //               >
  //                 Email Address *
  //               </label>
  //               <input
  //                 type="email"
  //                 id="email"
  //                 name="email"
  //                 value={formData.email}
  //                 onChange={handleChange}
  //                 required
  //                 className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
  //                 placeholder="john@example.com"
  //               />
  //             </div>

  //             <div>
  //               <label
  //                 htmlFor="phone"
  //                 className="block text-sm font-medium text-gray-700 mb-2"
  //               >
  //                 Phone Number *
  //               </label>
  //               <input
  //                 type="tel"
  //                 id="phone"
  //                 name="phone"
  //                 value={formData.phone}
  //                 onChange={handleChange}
  //                 required
  //                 className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
  //                 placeholder="+27 083 776 0070"
  //               />
  //             </div>

  //             <div>
  //               <label
  //                 htmlFor="service"
  //                 className="block text-sm font-medium text-gray-700 mb-2"
  //               >
  //                 Service Needed *
  //               </label>
  //               <select
  //                 id="service"
  //                 name="service"
  //                 value={formData.service}
  //                 onChange={handleChange}
  //                 required
  //                 className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
  //               >
  //                 <option value="">Select a service</option>
  //                 <option value="design">Design</option>
  //                 <option value="building">Building</option>
  //                 <option value="roofing">Roofing</option>
  //                 <option value="plumbing">Plumbing</option>
  //                 <option value="electrical">Electrical</option>
  //                 <option value="programming">Programming</option>
  //               </select>
  //             </div>

  //             <div>
  //               <label
  //                 htmlFor="message"
  //                 className="block text-sm font-medium text-gray-700 mb-2"
  //               >
  //                 Project Details *
  //               </label>
  //               <textarea
  //                 id="message"
  //                 name="message"
  //                 value={formData.message}
  //                 onChange={handleChange}
  //                 required
  //                 rows={4}
  //                 className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-blue-600 focus:outline-none transition-colors"
  //                 placeholder="Tell us about your project..."
  //               />
  //             </div>

  //             <button
  //               type="submit"
  //               className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-all font-medium shadow-lg hover:shadow-xl"
  //             >
  //               {submitted ? "Message Sent!" : "Send Message"}
  //             </button>

  //             {submitted && (
  //               <div className="bg-green-50 border-2 border-green-200 text-green-700 px-4 py-3 rounded-lg">
  //                 Thank you! We'll get back to you within 24 hours.
  //               </div>
  //             )}
  //           </form>
  //         </div>

  //         <div>
  //           <h3 className="text-2xl font-bold text-gray-900 mb-6">
  //             Contact Information
  //           </h3>
  //           <div className="space-y-6 mb-8">
  //             <div className="flex items-start gap-4">
  //               <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
  //                 <MapPin className="text-blue-600" size={24} />
  //               </div>
  //               <div>
  //                 <h4 className="font-bold text-gray-900 mb-1">Address</h4>
  //                 <p className="text-gray-600">Southey Street, Southfield, Cape Town, South Africa</p>
  //               </div>
  //             </div>

  //             <div className="flex items-start gap-4">
  //               <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
  //                 <Phone className="text-blue-600" size={24} />
  //               </div>
  //               <div>
  //                 <h4 className="font-bold text-gray-900 mb-1">Phone</h4>
  //                 <p className="text-gray-600">+27 083 776 0070</p>
  //               </div>
  //             </div>

  //             <div className="flex items-start gap-4">
  //               <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
  //                 <Mail className="text-blue-600" size={24} />
  //               </div>
  //               <div>
  //                 <h4 className="font-bold text-gray-900 mb-1">Email</h4>
  //                 <p className="text-gray-600">info@wallconstruction.com</p>
  //               </div>
  //             </div>

  //             <div className="flex items-start gap-4">
  //               <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0">
  //                 <Clock className="text-blue-600" size={24} />
  //               </div>
  //               <div>
  //                 <h4 className="font-bold text-gray-900 mb-1">
  //                   Business Hours
  //                 </h4>
  //                 <p className="text-gray-600">
  //                   Monday - Friday: 8:00 AM - 7:00 PM
  //                   <br />
  //                   Saturday & Sunday : Appointment Only
  //                   <br />
  //                 </p>
  //               </div>
  //             </div>
  //           </div>

  //           <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 rounded-xl">
  //             <h4 className="text-2xl font-bold mb-4">Free Consultation</h4>
  //             <p className="mb-6">
  //               Schedule a free consultation with our experts to discuss your
  //               project needs and get a detailed quote.
  //             </p>
  //             <button className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors font-medium">
  //               Book Consultation
  //             </button>
  //           </div>
  //         </div>
  //       </div>
  //     </div>
  //   </section>
  // );
}
