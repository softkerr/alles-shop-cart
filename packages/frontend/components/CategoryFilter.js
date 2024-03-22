import PropTypes from 'prop-types'

const categories = [
  { value: 'all', label: 'Alle Produkte', icon: '🧴' },
  { value: 'color', label: 'Color', icon: '🌈' },
  { value: 'universal', label: 'Universal', icon: '⚡' },
  { value: 'sensitive', label: 'Sensitiv', icon: '🌿' },
  { value: 'stain-remover', label: 'Fleckentferner', icon: '✨' },
  { value: 'softener', label: 'Weichspüler', icon: '🌸' },
  { value: 'sport', label: 'Sport', icon: '💪' },
]

export default function CategoryFilter({ selectedCategory, onCategoryChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {categories.map(category => (
        <button
          key={category.value}
          onClick={() => onCategoryChange(category.value)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
            selectedCategory === category.value
              ? 'bg-allesgut-primary text-white shadow-md'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          <span>{category.icon}</span>
          <span className="font-medium">{category.label}</span>
        </button>
      ))}
    </div>
  )
}

CategoryFilter.propTypes = {
  selectedCategory: PropTypes.string.isRequired,
  onCategoryChange: PropTypes.func.isRequired,
}
