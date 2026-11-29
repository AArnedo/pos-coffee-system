import { useState } from 'react'
import './App.css'
import { Header } from './components/layout/Header'
import { Sidebar } from './components/layout/Sidebar'
import { CategoryFilter } from './components/products/CategoryFilter'
import type { CategoryId } from './data/categories'
import { ProductGrid } from './components/products/ProductGrid'
 
function App() {

  const [activeCategory, setActiveCategory] = useState<CategoryId>('all')

  return (
    <div className='flex h-screen'>
      <Sidebar/>
      <main className='w-3/4 px-4'>
        <Header/>
        <CategoryFilter activeCategory={activeCategory} onCategoryChange={setActiveCategory}/>
        <ProductGrid activeCategory={activeCategory}/>
      </main>
    </div>
  )
}

export default App
