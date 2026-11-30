import { useState } from 'react'
import './App.css'
import { Header } from './components/layout/Header'
import { Sidebar } from './components/layout/Sidebar'
import { CategoryFilter } from './components/products/CategoryFilter'
import type { CategoryId } from './data/categories'
import { ProductGrid } from './components/products/ProductGrid'
import { ModifierPanel } from './components/products/ModifierPanel'
import { OrderPanel } from './components/order/OrderPanel'
 
function App() {

  const [activeCategory, setActiveCategory] = useState<CategoryId>('all')

  return (
    <div className='flex h-screen overflow-hidden'>
      <Sidebar/>
      <main className='flex-1 min-w-0 flex flex-col px-4'>
        <Header/>
        <CategoryFilter activeCategory={activeCategory} onCategoryChange={setActiveCategory}/>
      <div className='flex-1 min-h-0 overflow-auto'>
        <ProductGrid activeCategory={activeCategory}/>
      </div>
      <section className='py-5'>
        <ModifierPanel />
      </section>
      </main>
      <aside className='w-96 shrink-0 p-4 bg-surface shadow-panel rounded-2xl m-4'>
        <OrderPanel/>
      </aside>
    </div>
  )
}

export default App
