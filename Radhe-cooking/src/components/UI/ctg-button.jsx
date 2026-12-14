import courses from '../../data/courses.json'
import LiquidGlassButton from './LiquidGlassBtn'

const categories = ['All', ...new Set(courses.map((course) => course.category))]

const CtgButtonGlass = ({ selectedCategory, onSelect }) => {
  return (
    <div className="btg-btn flex gap-4 overflow-x-auto p-5  pb-4 no-scrollbar">
      {categories.map((cat) => (
        <LiquidGlassButton
          key={cat}
          active={selectedCategory === cat}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </LiquidGlassButton>
      ))}
    </div>
  )
}

export default CtgButtonGlass