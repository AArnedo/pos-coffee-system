import { useState } from 'react'
import './App.css'
import { Header } from './components/layout/Header'
import { Sidebar } from './components/layout/Sidebar'
import { CategoryFilter } from './components/products/CategoryFilter'

function App() {

  const [activeCategory, setActiveCategory] = useState('all')

  return (
    <div className='flex h-screen'>
      <Sidebar/>
      <main className='w-3/4'>
        <Header/>
        <CategoryFilter activeCategory={activeCategory} onCategoryChange={setActiveCategory}/>
      </main>
    </div>
  )
}

export default App
