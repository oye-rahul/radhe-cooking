import React, { useState } from 'react'
import Navbar from './UI/navbar'
import HeroCard from './UI/hero-card'
import CtgButtonGlass from './UI/ctg-button'
import CourseSection from './UI/course-section'

const HomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  return (
    <div>
        <Navbar/>
        <HeroCard/>
        <CtgButtonGlass
          selectedCategory={selectedCategory}
          onSelect={setSelectedCategory}
        />
        <CourseSection selectedCategory={selectedCategory} />
    </div>
  )
}

export default HomePage