import { useState } from 'react'
import { Moon, Sun, Search } from 'lucide-react'

export default function Header() {
  const [darkMode, setDarkMode] = useState(false)

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    document.documentElement.classList.toggle('dark')
  }

  const menuItems = [
    { label: 'Store', links: ['Store Link 1', 'Store Link 2'] },
    { label: 'Mac', links: ['Mac Link 1', 'Mac Link 2'] },
    { label: 'iPad', links: ['iPad Link 1', 'iPad Link 2'] },
    { label: 'iPhone', links: ['iPhone Link 1', 'iPhone Link 2'] },
    { label: 'Watch', links: ['Watch Link 1', 'Watch Link 2'] },
    { label: 'AirPods', links: ['AirPods Link 1', 'AirPods Link 2'] },
    { label: 'TV & Home', links: ['TV Link 1', 'Home Link 2'] },
    { label: 'Accessories', links: ['Accessories Link 1', 'Accessories Link 2'] },
    { label: 'Support', links: ['Support Link 1', 'Support Link 2'] },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="font-bold text-xl text-gray-900 dark:text-white"></div>

        <nav className="hidden md:flex gap-6 text-sm text-gray-800 dark:text-gray-200">
          {menuItems.map((item) => (
            <div key={item.label} className="relative group">
              <button className="hover:text-blue-600">{item.label}</button>
              <div className="absolute left-0 top-full mt-2 hidden group-hover:flex flex-col bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded shadow-lg p-2 w-48">
                {item.links.map((link, index) => (
                  <a key={index} href="#" className="px-4 py-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">{link}</a>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search"
              className="hidden md:block px-3 py-1.5 rounded-md bg-gray-100 dark:bg-gray-700 text-sm outline-none focus:ring-2 ring-blue-400 text-gray-900 dark:text-white"
            />
            <Search className="absolute right-2 top-1.5 h-4 w-4 text-gray-500" />
          </div>

          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <Sun className="h-5 w-5 text-yellow-400" /> : <Moon className="h-5 w-5 text-gray-800 dark:text-white" />}
          </button>
        </div>
      </div>
    </header>
  )
}

