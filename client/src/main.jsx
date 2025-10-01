import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './pages/App.jsx'
import ArticleList from './pages/ArticleList.jsx'
import ArticleView from './pages/ArticleView.jsx'
import ArticleForm from './pages/ArticleForm.jsx'
import SignIn from './pages/SignIn.jsx'
import SignUp from './pages/SignUp.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import Categories from './pages/Categories.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <ArticleList /> },
      { path: 'article/new', element: <ArticleForm /> },
      { path: 'article/:slug', element: <ArticleView /> }
      ,{ path: 'signin', element: <SignIn /> }
      ,{ path: 'signup', element: <SignUp /> }
      ,{ path: 'categories', element: <Categories /> }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
)


