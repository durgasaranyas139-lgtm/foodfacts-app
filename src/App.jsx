import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import HomePage from './pages/HomePage'
import DetailPage from './pages/DetailPage'
import SavedPage from './pages/SavedPage'

function App() {

  const [savedItems, setSavedItems] = useState([])

  return (
    <div>

      <NavBar />

      <main>

        <Routes>

          <Route
            path="/"
            element={
              <HomePage
                savedItems={savedItems}
                setSavedItems={setSavedItems}
              />
            }
          />

          <Route
            path="/product/:barcode"
            element={
              <DetailPage
                savedItems={savedItems}
                setSavedItems={setSavedItems}
              />
            }
          />

          <Route
            path="/saved"
            element={<SavedPage savedItems={savedItems} />}
          />

        </Routes>

      </main>

    </div>
  )
}

export default App