import React from 'react'
import Navbar from './Navbar'
import HeroSection from './HeroSection'
import FeatureSection from './FeatureSection'
import CourseSection from './FeaturedCourseSection'
import CTASection from './CTASection'
import TestimonialSection from './TestimonialSection'
import GalleryPreview from './GalleryPreview'
import ContactSection from './ContactSection'
import FooterSection from './FooterSection'

const Home = () => {
  return (
    <div>
        <Navbar/>
        <HeroSection/>
        <FeatureSection/>
        <CourseSection/>
        <CTASection/>
        <TestimonialSection/>
        <GalleryPreview/>
        <ContactSection/>
        <FooterSection/>
    </div>
  )
}

export default Home