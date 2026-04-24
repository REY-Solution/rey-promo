import './index.css'
import TopNavigation from './components/TopNavigation'
import Hero from './components/Hero'
import PartnershipBanner from './components/PartnershipBanner'
import PartnershipList from './components/PartnershipList'
import LeadForm from './components/LeadForm'
import CTABanner from './components/CTABanner'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-white font-poppins">
      <TopNavigation />
      <main>
        <Hero />
        <PartnershipBanner />
        <PartnershipList />
        <LeadForm />
        <CTABanner />
      </main>
      <Footer />
    </div>
  )
}
