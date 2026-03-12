
// // import { useEffect, useState } from "react";
// // import axios from "axios";
// // import Navbar from "./Navbar";
// // import FooterSection from "./FooterSection";

// // const Admissions = () => {
// //   const [steps, setSteps] = useState([]);
// //   const [formData, setFormData] = useState({
// //     fullName: "",
// //     email: "",
// //     phone: "",
// //     courseInterested: "",
// //     message: ""
// //   });

// //   useEffect(()=>{
// //     const fetchData = async () =>{
// //       try{
// //         const res = await axios.get("http://localhost:5000/api/admissions/process");
// //       setSteps(res.data?.steps || []);
// //       } catch (err) {
// //         console.error("Failed to fetch admission steps");
// //       }
// //     };
// //     fetchData();
// //   },[]);

// //   const handleChange = (e) => {
// //            setFormData({...formData, [e.target.name]: e.target.value});
// //   };

// //   const submitForm = async (e) =>{
// //            e.preventDefault();
// //            try{
// //                 axios.post("http://localhost:5000/api/admissions/inquiry",formData);
// //                 alert("Inquiry Submitted Successfully!");
// //                 setFormData({fullName: "",email: "", phone: "",courseInterested: "", message: ""})
// //            } catch(err){
// //                     alert("Submission failed");
// //            }
// //   };

// //   return (
// //     <>
// //     <Navbar/>
// //     <section className="bg-white py-16 px-6 md:px-12" id="admission">
// //       <div className="max-w-6xl mx-auto">
// //         <h2 className="text-4xl font-bold text-[#045366] text-center mb-8">Admission Process</h2>
// //         <ul className="list-decimal list-inside text-gray-700 mb-12">
// //           {steps.map((step, index) => (
// //             <li key={index} className="mb-2">{step}</li>
// //           ))}
// //         </ul>

// //         <h3 className="text-2xl font-semibold text-[#35AC81] mb-4">Inquiry Form</h3>
// //         <form onSubmit={submitForm} className="space-y-4 max-w-3xl">
// //           <input name="name" value={formData.fullName} onChange={handleChange} required placeholder="Your Name" className="w-full border px-4 py-2 rounded" />
// //           <input name="email" value={formData.email} onChange={handleChange} required type="email" placeholder="Email Address" className="w-full border px-4 py-2 rounded" />
// //           <input name="phone" value={formData.phone} onChange={handleChange} required type="tel" placeholder="Phone Number" className="w-full border px-4 py-2 rounded" />
// //           <input name="courseInterested" value={formData.courseInterested} onChange={handleChange} placeholder="Course Interested In" className="w-full border px-4 py-2 rounded" />
// //           <textarea name="message" value={formData.message} onChange={handleChange} rows="3" placeholder="Your Message (optional)" className="w-full border px-4 py-2 rounded" />
// //           <button type="submit" className="bg-[#045366] text-white px-6 py-2 rounded hover:bg-[#023f4f]">Submit Inquiry</button>
// //         </form>
// //       </div>
// //     </section>
// //     <FooterSection/>
// //     </>
// //   )
// // }

// // export default Admissions


// import { useEffect, useState } from "react";
// import axios from "axios";
// import Navbar from "./Navbar";
// import FooterSection from "./FooterSection";

// const Admissions = () => {
//   const [steps, setSteps] = useState([]);
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     courseInterested: "",
//     message: ""
//   });

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await axios.get("http://localhost:5000/api/inquiries/process");
//         setSteps(res.data?.steps || []);
//       } catch  {
//         console.error("Failed to fetch admission steps");
//       }
//     };
//     fetchData();
//   }, []);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const submitForm = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post("http://localhost:5000/api/inquiries", formData);
//       alert("Inquiry Submitted Successfully!");
//       setFormData({ fullName: "", email: "", phone: "", courseInterested: "", message: "" });
//     } catch {
//       alert("Submission failed");
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <section className="bg-white py-16 px-6 md:px-12 mt-[5rem]">
//         <div className=" mx-auto">
//           {/* Title */}
//           <h2 className="text-4xl font-bold text-[#045366] text-center mb-12">Admission Process</h2>

//           {/* Timeline Steps */}
//           <div className="relative border-l-4 border-[#35AC81] pl-6 mb-16">
//             {steps.map((step, index) => (
//               <div key={index} className="mb-6 relative group">
//                 <span className="absolute -left-3 top-1 w-6 h-6 rounded-full bg-[#35AC81] border-4 border-white group-hover:scale-125 transition" />
//                 <p className="text-gray-800 text-lg font-medium group-hover:text-[#045366] transition ml-6">
//                   {step}
//                 </p>
//               </div>
//             ))}
//           </div>

//           {/* Inquiry Form */}
//           <div className="bg-[#FAF1E2] p-8 rounded-xl shadow-lg">
//             <h3 className="text-2xl font-semibold text-[#045366] mb-6">Admission Inquiry Form</h3>
//             <form onSubmit={submitForm} className="space-y-4">
//               <input
//                 name="fullName"
//                 value={formData.fullName}
//                 onChange={handleChange}
//                 required
//                 placeholder="Your Full Name"
//                 className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#35AC81]"
//               />
//               <input
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//                 type="email"
//                 placeholder="Email Address"
//                 className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#35AC81]"
//               />
//               <input
//                 name="phone"
//                 value={formData.phone}
//                 onChange={handleChange}
//                 required
//                 type="tel"
//                 placeholder="Phone Number"
//                 className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#35AC81]"
//               />
//               <input
//                 name="courseInterested"
//                 value={formData.courseInterested}
//                 onChange={handleChange}
//                 placeholder="Course Interested In"
//                 className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#35AC81]"
//               />
//               <textarea
//                 name="message"
//                 value={formData.message}
//                 onChange={handleChange}
//                 rows="3"
//                 placeholder="Your Message (optional)"
//                 className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-[#35AC81]"
//               />
//               <button
//                 type="submit"
//                 className="bg-[#045366] text-white px-6 py-2 rounded hover:bg-[#023f4f] transition shadow"
//               >
//                 Submit Inquiry
//               </button>
//             </form>
//           </div>
//         </div>
//       </section>
//       <FooterSection />
//     </>
//   );
// };

// export default Admissions;


import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import FooterSection from "./FooterSection";
import AOS from "aos";
import "aos/dist/aos.css";

const Admissions = () => {
  const [steps, setSteps] = useState([]);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    courseInterested: "",
    message: ""
  });

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/inquiries/process");
        setSteps(res.data?.steps || []);
      } catch {
        console.error("Failed to fetch admission steps");
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/inquiries", formData);
      alert("Inquiry Submitted Successfully!");
      setFormData({ fullName: "", email: "", phone: "", courseInterested: "", message: "" });
    } catch {
      alert("Submission failed");
    }
  };

  return (
    <>
      <Navbar />
      <section className="bg-white py-16 px-6 md:px-12 mt-[5rem]">
        <div className="max-w-6xl mx-auto">
          {/* Title */}
          <h2
            className="text-4xl font-bold text-[#045366] text-center mb-12"
            data-aos="fade-up"
          >
            Admission Process
          </h2>

          {/* Timeline Steps */}
          <div className="relative border-l-4 border-[#35AC81] pl-6 mb-16">
            {steps.map((step, index) => (
              <div
                key={index}
                className="mb-6 relative group"
                data-aos="fade-right"
                data-aos-delay={index * 100}
              >
                <span className="absolute -left-3 top-1 w-6 h-6 rounded-full bg-[#35AC81] border-4 border-white group-hover:scale-125 transition-transform duration-300" />
                <p className="text-gray-800 text-lg font-medium ml-6 group-hover:text-[#045366] transition-colors duration-300">
                  {step}
                </p>
              </div>
            ))}
          </div>

          {/* Inquiry Form */}
          <div
            className="bg-[#FAF1E2] p-8 rounded-xl shadow-xl"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            <h3 className="text-2xl font-semibold text-[#045366] mb-6">Admission Inquiry Form</h3>
            <form onSubmit={submitForm} className="space-y-4">
              <input
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="Your Full Name"
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#35AC81] transition"
              />
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                type="email"
                placeholder="Email Address"
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#35AC81] transition"
              />
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                type="tel"
                placeholder="Phone Number"
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#35AC81] transition"
              />
              <input
                name="courseInterested"
                value={formData.courseInterested}
                onChange={handleChange}
                placeholder="Course Interested In"
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#35AC81] transition"
              />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="3"
                placeholder="Your Message (optional)"
                className="w-full border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#35AC81] transition"
              />
              <button
                type="submit"
                className="bg-[#045366] text-white px-6 py-3 rounded-md hover:bg-[#023f4f] transition-all duration-300 shadow-md"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </section>
      <FooterSection />
    </>
  );
};

export default Admissions;
