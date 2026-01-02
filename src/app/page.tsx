import Hero from '@/components/sections/home/Hero'
import About from '@/components/sections/home/About'
import Testimonials from '@/components/sections/home/Testimonials'
import Cta from '@/components/sections/home/Cta'
import Contact from '@/components/sections/home/Contact'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="features">
        <About />
      </section>
      <section id="about">
        <Testimonials />
      </section>
      <section id="testimonials">
        <Cta />
      </section>
      <section id="cta">
        <Contact />
      </section>
    </>
  )
}