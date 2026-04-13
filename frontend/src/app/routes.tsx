import { createBrowserRouter, Navigate } from 'react-router';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { HomePage } from './pages/HomePage';
import { BalancePage } from './pages/BalancePage';
import { HistoryPage } from './pages/HistoryPage';
import { MobileRechargePage } from './pages/MobileRechargePage';
import { ElectricityPage } from './pages/ElectricityPage';
import { LoansPage } from './pages/LoansPage';
import { BroadbandPage } from './pages/BroadbandPage';
import { CreditCardPage } from './pages/CreditCardPage';
import { DTHPage } from './pages/DTHPage';
import { WaterBillPage } from './pages/WaterBillPage';
import { GasBillPage } from './pages/GasBillPage';
import { PostpaidPage } from './pages/PostpaidPage';
import { GroceriesPage } from './pages/GroceriesPage';
import React from 'react';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const user = localStorage.getItem('user');
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

function RootRedirect() {
  const user = localStorage.getItem('user');
  return <Navigate to={user ? "/home" : "/login"} replace />;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootRedirect />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/home',
    element: (
      <ProtectedRoute>
        <HomePage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/balance',
    element: (
      <ProtectedRoute>
        <BalancePage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/history',
    element: (
      <ProtectedRoute>
        <HistoryPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/mobile-recharge',
    element: (
      <ProtectedRoute>
        <MobileRechargePage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/electricity',
    element: (
      <ProtectedRoute>
        <ElectricityPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/loans',
    element: (
      <ProtectedRoute>
        <LoansPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/broadband',
    element: (
      <ProtectedRoute>
        <BroadbandPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/credit-card',
    element: (
      <ProtectedRoute>
        <CreditCardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/dth',
    element: (
      <ProtectedRoute>
        <DTHPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/water-bill',
    element: (
      <ProtectedRoute>
        <WaterBillPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/gas-bill',
    element: (
      <ProtectedRoute>
        <GasBillPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/postpaid',
    element: (
      <ProtectedRoute>
        <PostpaidPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '/groceries',
    element: (
      <ProtectedRoute>
        <GroceriesPage />
      </ProtectedRoute>
    ),
  },
  {
    path: '*',
    element: <RootRedirect />,
  },
]);