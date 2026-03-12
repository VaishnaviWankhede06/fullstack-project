// import { useState , useEffect } from "react";
// import axios from "axios";

// const AdminGallery = () => {
//     const [gallery, setGallery] = useState([])
//     const [formData , setFormData] = useState({
//         url:"",
//         caption:'',
//         category:""
//     });

//     const fetchGallery = async () =>{
//         try{
//             const res = await axios.get('http://localhost:5000/api/gallery');
//             setGallery(res.data);
//         } catch(err){
//                console.error('Error fetching gallery:', err);
//         }
//     }
//      useEffect(() => {
//     fetchGallery();
//   }, []);

//   const handleChange = (e) =>{
//            setFormData({...formData, [e.target.name]:e.target.value});
//   };

//   //submit new image 
//   const handleSubmit = async (e) =>{
//     e.preventDefault();
//     if(!formData.url) return alert("Image URL is required");
//     try{
//         await axios.post('http://localhost:5000/api/gallery',formData);
//         setFormData({ url: '', caption: '', category: 'general' });
//         fetchGallery();
//     }catch (err) {
//       console.error('Error uploading image:', err);
//     }
//   };

//   //delete images 
//      const handleDelete = async (id) => {
//         if(window.confirm("Delete this image?")){
//             try{
//                 await axios.delete(`http://localhost:5000/api/gallery/${id}`);
//                 fetchGallery();
//             }catch (err) {
//             console.error('Error deleting image:', err);
//         }
//         }
//      };

//   return (
//     <div className="p-6 min-h-screen bg-gray-100">
//       <h2 className="text-2xl font-bold text-[#045366] mb-4">🖼 Admin Gallery</h2>

//       {/* Upload Form */}
//       <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6 space-y-4">
//         <input
//           type="text"
//           name="url"
//           placeholder="Image URL"
//           value={formData.url}
//           onChange={handleChange}
//           className="w-full border p-2 rounded"
//         />
//         <input
//           type="text"
//           name="caption"
//           placeholder="Caption (optional)"
//           value={formData.caption}
//           onChange={handleChange}
//           className="w-full border p-2 rounded"
//         />
//         <input
//           type="text"
//           name="category"
//           placeholder="Category (default: general)"
//           value={formData.category}
//           onChange={handleChange}
//           className="w-full border p-2 rounded"
//         />
//         <button
//           type="submit"
//           className="bg-[#045366] text-white px-6 py-2 rounded hover:bg-[#057c93]"
//         >
//           Upload Image
//         </button>
//       </form>

//       {/* Gallery Display */}
//       <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//         {gallery.map((item) => (
//           <div key={item._id} className="bg-white rounded shadow overflow-hidden relative">
//             <img src={item.url} alt={item.caption} className="w-full h-48 object-cover" />
//             <div className="p-2">
//               <p className="text-sm font-semibold">{item.caption || "No caption"}</p>
//               <p className="text-xs text-gray-500">Category: {item.category}</p>
//             </div>
//             <button
//               onClick={() => handleDelete(item._id)}
//               className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded hover:bg-red-700"
//             >
//               ✖
//             </button>
//           </div>
//         ))}
//       </div>
//     </div>
//   )
// }

// export default AdminGallery


import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/gallery";

const AdminGallery = () => {
  const [gallery, setGallery] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [formData, setFormData] = useState({
    caption: "",
    category: "general",
  });

  const fetchGallery = async () => {
    try {
      const res = await axios.get(API_URL);
      setGallery(res.data);
    } catch (err) {
      console.error("Error fetching gallery:", err);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!imageFile) return alert("Please select an image file");

    const payload = new FormData();
    payload.append("image", imageFile);
    payload.append("caption", formData.caption);
    payload.append("category", formData.category);

    try {
      await axios.post(API_URL, payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setFormData({ caption: "", category: "general" });
      setImageFile(null);
      fetchGallery();
    } catch (err) {
      console.error("Error uploading image:", err);
      alert("Upload failed");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this image?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchGallery();
      } catch (err) {
        console.error("Error deleting image:", err);
      }
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h2 className="text-2xl font-bold text-[#045366] mb-4">🖼 Admin Gallery</h2>

      {/* Upload Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-4 rounded shadow mb-6 space-y-4"
        encType="multipart/form-data"
      >
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="caption"
          placeholder="Caption (optional)"
          value={formData.caption}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <input
          type="text"
          name="category"
          placeholder="Category (default: general)"
          value={formData.category}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-[#045366] text-white px-6 py-2 rounded hover:bg-[#057c93]"
        >
          Upload Image
        </button>
      </form>

      {/* Gallery Display */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {gallery.map((item) => (
          <div key={item._id} className="bg-white rounded shadow overflow-hidden relative">
            <img
              src={`http://localhost:5000${item.url}`}
              alt={item.caption}
              className="w-full h-48 object-cover"
            />
            <div className="p-2">
              <p className="text-sm font-semibold">{item.caption || "No caption"}</p>
              <p className="text-xs text-gray-500">Category: {item.category}</p>
            </div>
            <button
              onClick={() => handleDelete(item._id)}
              className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded hover:bg-red-700"
            >
              ✖
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminGallery;
