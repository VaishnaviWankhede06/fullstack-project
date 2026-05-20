import React from 'react'
import CourseDetails from './CourseDetails'
import CourseByCategory from './CourseByCategory'
import Navbar from './Navbar'
import FooterSection from './FooterSection'


const CoursePage = () => {
  return (
    <div>
        <Navbar/>
        <div className='h-10'></div>
        {/* <CourseDetails/> */}
       <CourseByCategory/>
       <FooterSection/>
    </div>
  )
}

export default CoursePage