'use client'

import { MedicalNavbar } from '@/components/medical-navbar'
import { MedicalHero } from '@/components/medical-hero'
import { MedicalServices } from '@/components/medical-services'
import { MedicalGallery } from '@/components/medical-gallery'
import { MedicalProducts } from '@/components/medical-products'
import { MedicalContact } from '@/components/medical-contact'
import { MedicalFooter } from '@/components/medical-footer'
import { BackToTop } from '@/components/back-to-top'

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-500">
      <MedicalNavbar />
      <main>
        <MedicalHero />
        <MedicalServices />
        <MedicalGallery />
        <MedicalProducts />
        <MedicalContact />
      </main>
      <MedicalFooter />
      <BackToTop />
    </div>
  )
}
