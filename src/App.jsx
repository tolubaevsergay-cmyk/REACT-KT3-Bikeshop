import React from 'react';
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  redirect,
  Link,
} from 'react-router-dom';
import { useAuthStore } from './store/auth';

import { BikeShop } from './pages/BikeShop';
import { Saved } from './pages/Saved';
import { Login } from './pages/Login';
import { BookingConfirm } from './pages/BookingConfirm';

const authLoader = () => {
  const { isAuth } = useAuthStore.getState();
  if (!isAuth) {
    return redirect('/login');
  }
  return null;
};

const Layout = () => {
  const isAuth = useAuthStore((state) => state.isAuth);
  const logout = useAuthStore((state) => state.logout);

  return (
    <>
      <header style={{ 
        display: 'flex', gap: 16, padding: 12, 
        borderBottom: '1px solid #ccc', alignItems: 'center' 
      }}>
        <Link to="/">Прокат</Link>
        <Link to="/saved">Избранное</Link>
        <Link to="/confirm">Подтвердить заявку</Link>
        
        {isAuth ? (
          <button onClick={logout}>Выйти</button>
        ) : (
          <Link to="/login">Войти</Link>
        )}
      </header>
      
      <main>
        <Outlet />
      </main>
    </>
  );
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <BikeShop /> },
      { path: 'saved', element: <Saved /> },
      { path: 'login', element: <Login /> },
      { 
        path: 'confirm', 
        element: <BookingConfirm />, 
        loader: authLoader
      },
    ],
  },
]);

export const App = () => <RouterProvider router={router} />;
