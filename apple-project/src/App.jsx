import Header from './components/Header'
import Hero from './components/Hero'
import HeroMacbook from './components/HeroMacbook'
import ProductSection from './components/ProductSection'
import AppleFooter from './components/AppleFooter'
import SplitHero from './components/SplitHero'
import ProductShowcaseGrid from './components/ProductShowcaseGrid'

// ✅ Import your static assets
import iPhoneImg from './assets/images/iphone15.png'
import watchImg from './assets/images/watch.jpg'
import macbookImg from './assets/images/macbookpro.jpg'

export default function App() {
  return (
    <div className="font-sans bg-white dark:bg-dark text-black dark:text-white transition-colors">
      <Header />
      <Hero />
      <HeroMacbook />
      <SplitHero />
      
      {/* ✅ Corrected image for MacBook Air */}
      <ProductSection
        title="MacBook Air"
        description="Supercharged by M2"
        image={macbookImg}
      />
      
      <ProductSection
        title="Apple Watch"
        description="Smarter. Brighter. Mightier."
        image={watchImg}
      />

      <ProductShowcaseGrid />
      <AppleFooter />
    </div>
  )
}




