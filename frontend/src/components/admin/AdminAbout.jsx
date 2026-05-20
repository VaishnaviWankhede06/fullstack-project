// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const AdminAbout = () => {
//   const [form, setForm] = useState({
//     name: '',
//     location: '',
//     description: '',
//     services: [''],
//     image: '',
//     mission: '',
//     image1: '',
//     vision: [''],
//     image2: ''
//   });

//   const [activeSection, setActiveSection] = useState('info'); // 'info', 'mission', 'vision'

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await axios.get('http://localhost:5000/api/about');
//         if (res.data) setForm(res.data);
//       } catch (err) {
//         console.error('Failed to load about info:', err);
//       }
//     };
//     fetchData();
//   }, []);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleArrayChange = (index, value, field) => {
//     const updatedArray = [...form[field]];
//     updatedArray[index] = value;
//     setForm({ ...form, [field]: updatedArray });
//   };

//   const addField = (field) => {
//     setForm({ ...form, [field]: [...form[field], ''] });
//   };

//   const removeField = (field, index) => {
//     const updatedArray = [...form[field]];
//     updatedArray.splice(index, 1);
//     setForm({ ...form, [field]: updatedArray });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post('http://localhost:5000/api/about', form);
//       alert("✅ About section saved successfully!");
//     } catch (error) {
//       console.error("Error saving data:", error);
//     }
//   };

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen">
//       <h2 className="text-3xl font-bold text-[#045366] mb-6">🛠 Admin Panel — About Section</h2>

//       {/* Tabs */}
//       <div className="flex gap-4 mb-6">
//         <button
//           className={`px-4 py-2 rounded ${activeSection === 'info' ? 'bg-[#045366] text-white' : 'bg-white text-[#045366] border'}`}
//           onClick={() => setActiveSection('info')}
//         >
//           About Info
//         </button>
//         <button
//           className={`px-4 py-2 rounded ${activeSection === 'mission' ? 'bg-[#045366] text-white' : 'bg-white text-[#045366] border'}`}
//           onClick={() => setActiveSection('mission')}
//         >
//           Mission
//         </button>
//         <button
//           className={`px-4 py-2 rounded ${activeSection === 'vision' ? 'bg-[#045366] text-white' : 'bg-white text-[#045366] border'}`}
//           onClick={() => setActiveSection('vision')}
//         >
//           Vision
//         </button>
//       </div>

//       <form onSubmit={handleSubmit} className="space-y-8 bg-white p-6 rounded shadow max-w-5xl mx-auto">

//         {/* ================= About Info Section ================= */}
//         {activeSection === 'info' && (
//           <div className="space-y-4">
//             <h3 className="text-xl font-semibold text-[#045366]">🏢 Institute Info</h3>
//             <input name="name" placeholder="Institute Name" value={form.name} onChange={handleChange} className="w-full border p-2 rounded" />
//             <input name="location" placeholder="Location" value={form.location} onChange={handleChange} className="w-full border p-2 rounded" />
//             <textarea name="description" placeholder="Institute Description" value={form.description} onChange={handleChange} className="w-full border p-2 rounded h-28" />

//             <div>
//               <label className="font-semibold">Services:</label>
//               {form.services.map((service, i) => (
//                 <div key={i} className="flex items-center gap-2 mt-1">
//                   <input
//                     value={service}
//                     onChange={(e) => handleArrayChange(i, e.target.value, 'services')}
//                     placeholder={`Service ${i + 1}`}
//                     className="flex-1 border p-2 rounded"
//                   />
//                   <button type="button" onClick={() => removeField('services', i)} className="text-red-500">Remove</button>
//                 </div>
//               ))}
//               <button type="button" onClick={() => addField('services')} className="text-blue-500 mt-2">+ Add Service</button>
//             </div>

//             <input name="image" placeholder="Main About Image URL" value={form.image} onChange={handleChange} className="w-full border p-2 rounded" />
//           </div>
//         )}

//         {/* ================= Mission Section ================= */}
//         {activeSection === 'mission' && (
//           <div className="space-y-4">
//             <h3 className="text-xl font-semibold text-[#045366]">🎯 Mission Section</h3>
//             <textarea name="mission" placeholder="Mission Statement" value={form.mission} onChange={handleChange} className="w-full border p-2 rounded h-28" />
//             <input name="image1" placeholder="Mission Image URL" value={form.image1} onChange={handleChange} className="w-full border p-2 rounded" />
//           </div>
//         )}

//         {/* ================= Vision Section ================= */}
//         {activeSection === 'vision' && (
//           <div className="space-y-4">
//             <h3 className="text-xl font-semibold text-[#045366]">👁️ Vision Section</h3>
//             {form.vision.map((point, i) => (
//               <div key={i} className="flex items-center gap-2 mt-1">
//                 <input
//                   value={point}
//                   onChange={(e) => handleArrayChange(i, e.target.value, 'vision')}
//                   placeholder={`Vision Point ${i + 1}`}
//                   className="flex-1 border p-2 rounded"
//                 />
//                 <button type="button" onClick={() => removeField('vision', i)} className="text-red-500">Remove</button>
//               </div>
//             ))}
//             <button type="button" onClick={() => addField('vision')} className="text-blue-500 mt-2">+ Add Vision Point</button>
//             <input name="image2" placeholder="Vision Image URL" value={form.image2} onChange={handleChange} className="w-full border p-2 rounded" />
//           </div>
//         )}

//         {/* Save Button */}
//         <div className="pt-4">
//           <button type="submit" className="bg-[#045366] text-white px-6 py-2 rounded hover:bg-[#057c93]">
//             💾 Save About Section
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default AdminAbout;




import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminAbout = () => {
  const [form, setForm] = useState({
    name: '',
    location: '',
    description: '',
    services: [''],
    mission: '',
    vision: ['']
  });

  const [files, setFiles] = useState({
    image: null,
    image1: null,
    image2: null
  });

  const [activeSection, setActiveSection] = useState('info');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/about');
        if (res.data) setForm(res.data);
      } catch (err) {
        console.error('Failed to load about info:', err);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };

  const handleArrayChange = (index, value, field) => {
    const updatedArray = [...form[field]];
    updatedArray[index] = value;
    setForm({ ...form, [field]: updatedArray });
  };

  const addField = (field) => {
    setForm({ ...form, [field]: [...form[field], ''] });
  };

  const removeField = (field, index) => {
    const updatedArray = [...form[field]];
    updatedArray.splice(index, 1);
    setForm({ ...form, [field]: updatedArray });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      // text fields
      formData.append('name', form.name);
      formData.append('location', form.location);
      formData.append('description', form.description);
      formData.append('mission', form.mission);

      form.services.forEach((s) => formData.append('services', s));
      form.vision.forEach((v) => formData.append('vision', v));

      // files
      if (files.image) formData.append('image', files.image);
      if (files.image1) formData.append('image1', files.image1);
      if (files.image2) formData.append('image2', files.image2);

      await axios.post('http://localhost:5000/api/about', formData);

      alert("✅ About section saved successfully!");
    } catch (error) {
      console.error("Error saving data:", error);
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold text-[#045366] mb-6">🛠 Admin Panel — About Section</h2>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        {['info', 'mission', 'vision'].map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded ${
              activeSection === tab ? 'bg-[#045366] text-white' : 'bg-white border text-[#045366]'
            }`}
            onClick={() => setActiveSection(tab)}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 bg-white p-6 rounded shadow max-w-5xl mx-auto">

        {/* INFO */}
        {activeSection === 'info' && (
          <div className="space-y-4">
            <input name="name" placeholder="Institute Name" value={form.name} onChange={handleChange} className="w-full border p-2 rounded" />
            <input name="location" placeholder="Location" value={form.location} onChange={handleChange} className="w-full border p-2 rounded" />
            <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} className="w-full border p-2 rounded" />

            <div>
              <label>Services:</label>
              {form.services.map((s, i) => (
                <div key={i} className="flex gap-2 mt-1">
                  <input value={s} onChange={(e) => handleArrayChange(i, e.target.value, 'services')} className="flex-1 border p-2 rounded" />
                  <button type="button" onClick={() => removeField('services', i)}>❌</button>
                </div>
              ))}
              <button type="button" onClick={() => addField('services')}>+ Add</button>
            </div>

            {/* FILE INPUT */}
            <input type="file" name="image" onChange={handleFileChange} />
          </div>
        )}

        {/* MISSION */}
        {activeSection === 'mission' && (
          <div className="space-y-4">
            <textarea name="mission" value={form.mission} onChange={handleChange} className="w-full border p-2 rounded" />
            <input type="file" name="image1" onChange={handleFileChange} />
          </div>
        )}

        {/* VISION */}
        {activeSection === 'vision' && (
          <div className="space-y-4">
            {form.vision.map((v, i) => (
              <div key={i} className="flex gap-2">
                <input value={v} onChange={(e) => handleArrayChange(i, e.target.value, 'vision')} className="flex-1 border p-2 rounded" />
                <button type="button" onClick={() => removeField('vision', i)}>❌</button>
              </div>
            ))}
            <button type="button" onClick={() => addField('vision')}>+ Add</button>

            <input type="file" name="image2" onChange={handleFileChange} />
          </div>
        )}

        <button type="submit" className="bg-[#045366] text-white px-6 py-2 rounded">
          💾 Save
        </button>
      </form>
    </div>
  );
};

export default AdminAbout;