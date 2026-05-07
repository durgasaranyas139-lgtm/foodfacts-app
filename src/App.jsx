import { useReducer, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'

import NavBar from './components/NavBar'
import HomePage from './pages/HomePage'
import DetailPage from './pages/DetailPage'
import SavedPage from './pages/SavedPage'

// Reducer function
function savedReducer(state, action) {
  switch (action.type) {
    case 'ADD_PRODUCT': {
      // avoid duplicates
      const exists = state.some(
        (item) => item.code === action.payload.code
      )

      if (exists) return state

      const updatedState = [...state, action.payload]

      // save to localStorage
      localStorage.setItem(
        'savedProducts',
        JSON.stringify(updatedState)
      )

      return updatedState
    }

    case 'REMOVE_PRODUCT': {
      const updatedState = state.filter(
        (item) => item.code !== action.payload
      )

      // update localStorage
      localStorage.setItem(
        'savedProducts',
        JSON.stringify(updatedState)
      )

      return updatedState
    }

    case 'LOAD_PRODUCTS':
      return action.payload || []

    default:
      return state
  }
}

function App() {
  const [saved, dispatch] = useReducer(savedReducer, [])

  // Load saved products from localStorage on app start
  useEffect(() => {
    const storedProducts =
      JSON.parse(localStorage.getItem('savedProducts')) || []

    dispatch({
      type: 'LOAD_PRODUCTS',
      payload: storedProducts,
    })
  }, [])

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
      }}
    >
      <NavBar />

      <main
        style={{
          padding: '20px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <Routes>
          {/* Home Page */}
          <Route path="/" element={<HomePage />} />

          {/* Product Detail Page */}
          <Route
            path="/product/:barcode"
            element={
              <DetailPage
                saved={saved}
                dispatch={dispatch}
              />
            }
          />

          {/* Saved Products Page */}
          <Route
            path="/saved"
            element={
              <SavedPage
                saved={saved}
                dispatch={dispatch}
              />
            }
          />
        </Routes>
      </main>
    </div>
  )
}

export default App