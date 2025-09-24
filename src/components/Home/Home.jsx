import React from 'react'
import Hero from '../HeroSection/Hero'
import BannerOne from '../Banner/BannerOne'
import Section from '../Section/Section'
import BannerTwo from '../Banner/BannerTwo'
import ClientsBanner from '../Stats/ClientsBanner'
import InTheNews from '../Stats/InTheNews'

const Home = () => {
  const bannerOneData = [
    {
      variant: 'dark',
      title: 'Augment your team with\nhighly-skilled iOS Developers',
      btnText: 'View Profiles',
    },
    {
      variant: 'blue',
      title: 'Start your outsourcing\njourney today',
      btnText: 'View Profiles',
      titleItems: ['Independent', 'Secure', 'Transparent'],
    },
  ]

  const bannerTwoFeatureCards = [
    {
      mainTitle: "Talrn is the world’s largest network of top iOS talent.",
      desc: "Save 70% on staff costs, while driving innovation & growth. Guaranteed.",
      itemList: [
        {
          title: 'Featured works on Talrn',
          itemDesc: 'Explore the best works delivered by developers',
          cta: '→',
        }, {
          title: 'See all profiles on Talrn',
          desc: 'Discover top developer profiles available on Talrn',
          cta: '→',
        }, {
          title: 'Apply as a developer',
          desc: 'Start your journey as a developer with Talrn',
          cta: '→',
        },]
    },
    {
      mainTitle: "Talrn is the world’s largest network of top iOS talent.",
      desc: "Save 70% on staff costs, while driving innovation & growth. Guaranteed.",
      plans: [
        { title: 'Premium Plan', desc: '$160', unit: '/mo', cta: 'Know More' },
        { title: 'Standard Plan', desc: '$0', unit: '/mo', cta: 'Know More' },
        { title: 'Customized Plan', desc: 'Get in touch with our team', unit: '', cta: 'Contact Us' },
      ]
    },
  ]

  return (
    <>
      <Hero />
      <BannerOne variant={bannerOneData[0].variant} title={bannerOneData[0].title} btnText={bannerOneData[0].btnText} />
      <Section />
      <BannerTwo data={bannerTwoFeatureCards[0]} />
      <ClientsBanner />
      <BannerTwo data={bannerTwoFeatureCards[1]} />
      <InTheNews />
      <BannerOne variant={bannerOneData[1].variant} title={bannerOneData[1].title} btnText={bannerOneData[1].btnText} titleItems={bannerOneData[1].titleItems} />
    </>
  )
}

export default Home


