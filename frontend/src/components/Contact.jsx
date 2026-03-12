import React from 'react'
import ContactSection from './ContactSection'
import Navbar from './Navbar'
import FooterSection from './FooterSection'

const Contact = () => {
  return (
    <div>
      <Navbar/>
      <div className='mb-20'></div>
      <ContactSection/>
      <FooterSection/>
    </div>
  )
}

export default Contact