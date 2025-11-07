import { createBrowserRouter } from 'react-router-dom'
import Layout from '../components/Layout'
import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'
import ResetPassword from '../pages/auth/ResetPassword'
import Dashboard from '../pages/Dashboard'
import DecisionList from '../pages/DecisionList'
import Decision from '../pages/Decision'
import Results from '../pages/Results'
import Profile from '../pages/Profile'
import Activities from '../pages/Activities'
import Forum from '../pages/Forum'
import ProtectedRoute from '../components/ProtectedRoute'
import Help from '../pages/Help'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/reset-password',
    element: <ResetPassword />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: '',
        element: <Dashboard />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      {
        path: 'decisions',
        element: <DecisionList />,
      },
      {
        path: 'decision/:type',
        element: <Decision />,
      },
      {
        path: 'results',
        element: <Results />,
      },
      {
        path: 'profile',
        element: <Profile />,
      },
      {
        path: 'activities',
        element: <Activities />,
      },
      {
        path: 'forum/:type',
        element: <Forum />,
      },
      {
        path: 'help',
        element: <Help />,
      },
    ],
  },
])
