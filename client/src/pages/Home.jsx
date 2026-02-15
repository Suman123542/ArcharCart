import React from 'react'
import MainBanner from '../components/MainBanner'
import Categories from '../components/Categories'
import BestSeller from '../components/BestSeller'
import BottomBanner from '../components/BottomBanner'
import NewLatter from '../components/NewLatter'

const Home = () => {
  return (
    <div className='mt-4'>
      <MainBanner/>
      <Categories/>
      <BestSeller/>
      <BottomBanner/>
      <NewLatter/>
    </div>
  )
}

export default Home