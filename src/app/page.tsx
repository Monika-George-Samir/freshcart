import Categories from '@/components/home/Categories/Categories'
import MainSlider from '@/components/home/MainSlider/MainSlider'
import Products from '@/components/home/Products/Products'
import React from 'react'

export default function HomePage() {
  return (
    <>
      {/* Main slider  */}
      <MainSlider />

      {/* categories  */}
        <Categories />

      {/* products  */}
      <Products />
    </>
  )
}
