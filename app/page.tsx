import HeroSection from '@/components/home/HeroSection'
import AboutSection from '@/components/home/AboutSection'
import ServiceSection from '@/components/home/ServiceSection'
import Whychoose from '@/components/home/Whychoose'
import HowItWorks from '@/components/home/HowItWorks';
import Testimonials from '@/components/home/Testimonials'
import BlogsSection from '@/components/home/BlogsSection'
import OurPartners from '@/components/home/OurPartners'
import MotionReveal from '@/components/common/MotionReveal'
import Faq from '@/app/faqs/Faq'
import ContactForm from '@/app/contact/ContactForm'
import OurLocation from '@/app/contact/OurLocation'

const page = () => {
  return (
    <div className="overflow-x-clip">
      <section id="home"><MotionReveal distance={0}><HeroSection/></MotionReveal></section>
      <section id="about-us"><MotionReveal direction="left"><AboutSection/></MotionReveal></section>
      <section id="our-services"><MotionReveal direction="right"><ServiceSection/></MotionReveal></section>
      <section id="why-choose-us"><MotionReveal><Whychoose/></MotionReveal></section>
      <section id="how-it-works"><MotionReveal direction="left"><HowItWorks/></MotionReveal></section>
      <section id="our-partners"><MotionReveal><OurPartners/></MotionReveal></section>
      <section id="testimonials"><MotionReveal direction="left"><Testimonials/></MotionReveal></section>
      <section id="blog"><MotionReveal direction="right"><BlogsSection/></MotionReveal></section>
      <section id="faq"><MotionReveal><Faq/></MotionReveal></section>
      <section id="contact-us">
        <MotionReveal><ContactForm/></MotionReveal>
        <MotionReveal><OurLocation/></MotionReveal>
      </section>
    </div>
  )
}

export default page
