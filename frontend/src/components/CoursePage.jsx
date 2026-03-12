import React from 'react'
import CourseDetails from './CourseDetails'
import CourseBySlug from './CourseBySlug'
import Navbar from './Navbar'
import FooterSection from './FooterSection'


const CoursePage = () => {
  return (
    <div>
        <Navbar/>
        <div className='h-10'></div>
        <CourseDetails/>
       <CourseBySlug/>
       <FooterSection/>
    </div>
  )
}

export default CoursePage