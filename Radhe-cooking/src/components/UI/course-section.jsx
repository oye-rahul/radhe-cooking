import { useEffect, useState } from 'react'
import courses from '../../data/courses.json'
import CourseCard from './courseCard'

const CourseSection = ({ selectedCategory }) => {
  const [showAll, setShowAll] = useState(false)
  const filteredCourses =
    selectedCategory === 'All'
      ? courses
      : courses.filter((course) => course.category === selectedCategory)
  const displayedCourses = showAll ? filteredCourses : filteredCourses.slice(0, 10)

  useEffect(() => {
    setShowAll(false)
  }, [selectedCategory])

  return (
    <section className="coursenamett bg-white px-5 py-8 sm:px-8" aria-label="Cooking classes">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 className="text-4xl font-semibold text-[#2a1d16]">
          {selectedCategory === 'All' ? 'Upcoming Classes' : `${selectedCategory} Classes`}
        </h2>
        <span className="shrink-0 text-md text-[#46464c]">View ALL
        </span>
      </div>

      <div className="course-carousel relative">
        <div className="course-carousel__track flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-hidden pb-5">
          {displayedCourses.map((course) => (
            <div className="snap-start" key={`${course.category}-${course.courseName}`}>
              <CourseCard {...course} />
            </div>
          ))}
          {filteredCourses.length > 10 && (
            <button
              type="button"
              onClick={() => setShowAll((current) => !current)}
              className="flex min-w-[170px] shrink-0 snap-start items-center justify-center gap-2 rounded-[28px] bg-[#090909] px-6 text-lg font-semibold text-white transition-colors hover:bg-[#242424]"
            >
              {showAll ? 'Show less' : 'View all'}
              <span aria-hidden="true">{showAll ? '↖' : '↗'}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

export default CourseSection