import React from 'react'
import { Hero } from '../hero/Hero'
import { Offers } from '../components/Offer/Offers'
import { NewCollection } from '../components/NewCollection/NewCollection'
import { NewsLetter } from '../components/NewLetter/NewsLetter'
import RelatedProducts from '../components/RelatedProducts/RelatedProducts'

export const Shop = () => {
  return (
    <div>
      <Hero/>
      <RelatedProducts/>
      <Offers/> 
      <NewCollection/>
      <NewsLetter/>
      </div>
  )
}

