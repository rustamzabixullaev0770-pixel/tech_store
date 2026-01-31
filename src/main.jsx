import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'

import Home from './Pages/Home.jsx'
import Shop from './Pages/Shop.jsx'
import Basket from './Pages/Basket.jsx'
import Akaunt from './Pages/Akaunt.jsx'
import LogIn from './Pages/Log In/LogIn.jsx'
import ProductOpen from './Modules/ProductOpen.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '', element: <Home /> },
      { path: 'shop', element: <Shop /> },
      { path: 'shop/:productId', element: <ProductOpen /> },
      { path: 'basket', element: <Basket /> },
      { path: 'akaunt', element: <Akaunt /> },
    ],
  },
  { path: '/login', element: <LogIn /> },
])

const client = new QueryClient()

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={client}>
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>
  </QueryClientProvider>
)
