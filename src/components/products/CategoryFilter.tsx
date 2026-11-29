import { categories, type CategoryId } from '../../data/categories'

type CategoryFilterProps = {
  activeCategory: CategoryId,
  onCategoryChange: (id: CategoryId) => void,
}

export const CategoryFilter = ({activeCategory, onCategoryChange}: CategoryFilterProps) => {
  return (
    <div className='w-full flex flex-wrap gap-6 p-2'>
        {categories.map((category) =>(
          <button 
          key={category.id}
          type='button' 
          className={`border border-ink px-4 py-2 rounded-4xl ${category.id === activeCategory ? 'bg-ink text-canvas' : 'bg-surface'}`} 
          onClick={() => onCategoryChange(category.id)}
          >
            {category.label}
          </button>
        ))}
    </div>
  )
}
