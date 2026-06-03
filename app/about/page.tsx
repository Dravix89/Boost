import React from 'react'
import HeroSection from '../components/HeroSection'
import CTASection from '../components/CTASection'
import ValuesSection from '../components/ValueSection'
import StatsSection from '../components/StatsSection'
import CommitmentSection from '../components/CommitmentSection'
import NextImage from 'next/image';

const page = () => {
  return (
    <>
      <HeroSection
        title="Votre Réussite, Notre Mission"
        subtitle="Plus de 5300 élèves déjà accompagnés vers l’excellence."
        backgroundClass="bg-transparent"
        primaryButton={{
        text: (
          <span className="flex items-center justify-center gap-2">
            <NextImage src="/icon-stats.png" alt="" width={25} height={25} />
            Découvrir Nos Résultats
          </span>
        ),
        href: ""
      }}
      />
      <ValuesSection/>
      <StatsSection/>
      <CommitmentSection/>
      <CTASection
        title="Rejoignez la famille de Boost !"
        subtitle="Découvrez ce qui vous Boost vraiment et faites la différence."
        backgroundClass="bg-transparent"
        primaryButton={{
          text: "Commencez Mainetnant",
          href: ""
        }}/>
      
    </>
  )
}

export default page;
