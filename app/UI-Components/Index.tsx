import React from 'react'
import Hero from './Index/Hero/Hero'
import Banner from './Index/Banner/Banner'
import JobOffers from './Index/Job-Offers/jobOffer'
import Category from './Index/Category/Category'
import Cities from './Index/Cities/Cities'
import Partners from './Index/Partners/Partners'
import Marquee from './Index/Marquee/Marquee'
import Testimonial from './Index/Testimonial/Testimonial'
import Newsletter from './Index/Newsletter/Newsletter'

function Index() {
  return (
  <>
 <Hero/>
 <Banner/>
 {/* Featured Jobs */}
 <JobOffers/>
 {/* Advanced sections */}
 <Category/>
 <Cities/>
 <Partners/>
 <Marquee/>
 <Testimonial/>
 <Newsletter/>
  </>
  )
}

export default Index