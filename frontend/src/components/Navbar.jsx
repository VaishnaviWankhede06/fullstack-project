import { useEffect, useState } from 'react';
import { Menu } from '@headlessui/react';
import { NavLink, useNavigate } from 'react-router-dom';
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import axios from 'axios';

import logo from '../assets/Images/Logo.jpg';
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [allCourses, setAllCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  // const courseMenu = [
  //   {
  //     category: "School Level",
  //     courses: [
  //       { name: "Nursery to UKG", path: "nursery-ukg" },
  //       { name: "1st to 4th", path: "1st-4th" },
  //       { name: "5th to 7th", path: "5th-7th" },
  //       { name: "8th to 10th", path: "8th-10th" },
  //     ],
  //   },
  //   {
  //     category: "Junior College",
  //     courses: [
  //       { name: "11th & 12th Science", path: "11th-12th-science" },
  //       { name: "Commerce", path: "11th-12th-commerce" },
  //       { name: "Arts", path: "11th-12th-arts" },
  //     ],
  //   },
  //   {
  //     category: "Entrance Exams",
  //     courses: [
  //       { name: "NEET", path: "neet" },
  //       { name: "JEE", path: "jee" },
  //       { name: "MHT-CET", path: "mht-cet" },
  //     ],
  //   },
  //   {
  //     category: "Degree / Diploma",
  //     courses: [
  //       { name: "Engineering", path: "engineering" },
  //       { name: "Polytechnic", path: "polytechnic" },
  //     ],
  //   },
  //   {
  //     category: "Competitive Exams",
  //     courses: [
  //       { name: "MPSC", path: "mpsc" },
  //       { name: "SSC", path: "ssc" },
  //       { name: "Police Bharti", path: "police" },
  //     ],
  //   },
  // ];


  useEffect(() => {
  const fetchCategories = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/categories');
      console.log(res);
      setCategories(res.data);
    } catch (err) {
      console.error("Failed to fetch categories", err);
    }
  };

  fetchCategories();
}, []);

  // Fetch all course titles and  from backend
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/courses');
        setAllCourses(res.data);
      } catch (err) {
        console.error("Failed to fetch courses", err);
      }
    };
    fetchCourses();
  }, []);

  // Filter course suggestions based on search term
  useEffect(() => {
    if (searchTerm.length > 0) {
      const filtered = allCourses.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredCourses(filtered);
    } else {
      setFilteredCourses([]);
    }
  }, [searchTerm, allCourses]);

  const handleSuggestionClick = (categoryId) => {
    navigate(`/courses/${categoryId}`);
    setSearchTerm('');
    setFilteredCourses([]);
  };

  return (
    <nav className="bg-[#045366] text-white w-full fixed z-50 top-0">
      <div className="flex items-center justify-between px-6 h-[6rem] relative">
        {/* <h1 className="text-lg font-bold">SkillOrbit</h1> */}
     <img src={logo} className='h-18 w-[5rem] mr-10'/>
        {/* Search Box */}
        <div className="relative hidden lg:block rounded-lg">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="px-4 py-3 text-xs w-[16rem] rounded-lg  focus:outline-none text-black"
            placeholder="What do you want to learn"
          />
          {filteredCourses.length > 0 && (
            <ul className="absolute left-0 w-full bg-white text-black text-sm mt-1 rounded shadow-lg z-50 max-h-64 overflow-y-auto">
              {filteredCourses.map((course, idx) => (
                <li
                  key={idx}
                  onClick={() => handleSuggestionClick(course.categoryId)}
                  className="px-4 py-2 hover:bg-[#35AC81] hover:text-white cursor-pointer"
                >
                  {course.title}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex gap-6 items-center ml-auto text-sm">
          <li><NavLink to="/" className={({ isActive }) => isActive ? 'border-b-2 border-[#35AC81]' : ''}>Home</NavLink></li>
          <li><NavLink to="/about" className={({ isActive }) => isActive ? 'border-b-2 border-[#35AC81]' : ''}>About Us</NavLink></li>

          {/* Dropdown */}
          <li>
            <Menu as="div" className="relative">
              <Menu.Button className="inline-flex items-center hover:text-[#35AC81]">
                Courses <ChevronDownIcon className="w-4 h-4 ml-1" />
              </Menu.Button>
              {/* <Menu.Items className="absolute mt-2 w-72 max-h-[300px] overflow-y-auto bg-white text-black rounded-md shadow-lg z-50 p-2 text-sm scrollbar-thin scrollbar-thumb-[#35AC81]/60 scrollbar-track-gray-100">
                {courseMenu.map((section, index) => (
                  <div key={index} className="px-2 py-1">
                    <p className="text-xs text-gray-500 font-semibold px-2">{section.category}</p>
                    {section.courses.map((item, idx) => (
                      <Menu.Item key={idx}>
                        {({ active }) => (
                          <NavLink
                            to={`/courses/${item.path}`}
                            className={`block px-4 py-2 rounded ${active ? "bg-[#35AC81] text-white" : ""}`}
                          >
                            {item.name}
                          </NavLink>
                        )}
                      </Menu.Item>
                    ))}
                  </div>
                ))}
              </Menu.Items> */}

              <Menu.Items className="absolute mt-2 w-72 max-h-[300px] overflow-y-auto bg-white text-black rounded-md shadow-lg z-50 p-2 text-sm">
  {categories.map((category, index) => (
    <div key={index} className="px-2 py-1">
      <p className="text-xs text-gray-500 font-semibold px-2">
        {category.name}
      </p>

      {/* If you later attach courses to category */}
<Menu.Item>
  {({ active }) => (
    <NavLink
      to={`/courses/${category._id}`}
      className={`block px-4 py-2 rounded ${
        active ? "bg-[#35AC81] text-white" : ""
      }`}
    >
      {category.name}
    </NavLink>
  )}
</Menu.Item>
    </div>
  ))}
</Menu.Items>
            </Menu>
          </li>

          <li><NavLink to="/admissions">Admissions</NavLink></li>
          <li><NavLink to="/gallery">Gallery</NavLink></li>
          <li><NavLink to="/contact">Contact</NavLink></li>
          <li><NavLink to="/login">Login</NavLink></li>
        </ul>

        {/* Hamburger */}
        <div className="lg:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <XMarkIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-[#FAF1E2] text-black px-6 pb-4 text-sm space-y-3">
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About Us</NavLink>

          {/* Mobile Dropdown */}
          {/* <Menu as="div" className="relative">
            <Menu.Button className="inline-flex items-center hover:text-[#35AC81]">
              Courses <ChevronDownIcon className="w-4 h-4 ml-1" />
            </Menu.Button>
            <Menu.Items className="absolute mt-2 w-72 max-h-[300px] overflow-y-auto bg-white text-black rounded-md shadow-lg z-50 p-2 text-sm scrollbar-thin scrollbar-thumb-[#35AC81]/60 scrollbar-track-gray-100">
              {categories.map((section, index) => (
                <div key={index} className="px-2 py-1">
                  <p className="text-xs text-gray-500 font-semibold px-2">{section.category}</p>
                  {section.courses.map((item, idx) => (
                    <Menu.Item key={idx}>
                      {({ active }) => (
                        <NavLink
                          to={`/courses/${item.path}`}
                          onClick={() => setMenuOpen(false)}
                          className={`block px-4 py-2 rounded ${active ? "bg-[#35AC81] text-white" : ""}`}
                        >
                          {item.name}
                        </NavLink>
                      )}
                    </Menu.Item>
                  ))}
                </div>
              ))}
            </Menu.Items>
          </Menu> */}

          {/* Mobile Dropdown */}
<Menu as="div" className="relative">
  <Menu.Button className="inline-flex items-center hover:text-[#35AC81]">
    Courses <ChevronDownIcon className="w-4 h-4 ml-1" />
  </Menu.Button>

  <Menu.Items className="absolute left-0 mt-2 w-64 max-h-[250px] overflow-y-auto bg-white text-black rounded-md shadow-lg z-50 p-2 text-sm">
    {categories.map((category) => (
      <Menu.Item key={category._id}>
        {({ active }) => (
          <NavLink
            to={`/courses/${category._id}`}
            onClick={() => setMenuOpen(false)}
            className={`block px-4 py-2 rounded ${
              active ? "bg-[#35AC81] text-white" : ""
            }`}
          >
            {category.name}
          </NavLink>
        )}
      </Menu.Item>
    ))}
  </Menu.Items>
</Menu>

          <NavLink to="/admissions" className={({ isActive }) => isActive ? 'border-b-2 border-[#35AC81]' : ''} >Admissions</NavLink>
          <NavLink to="/gallery" className={({ isActive }) => isActive ? 'border-b-2 border-[#35AC81]' : ''} >Gallery</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'border-b-2 border-[#35AC81]' : ''} >Contact</NavLink>
          <NavLink to="/login" className={({ isActive }) => isActive ? 'border-b-2 border-[#35AC81]' : ''} >Login</NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
