import { createBrowserRouter } from 'react-router-dom'
import Login from './pages/Login'
import RegisterType from './pages/RegisterType'
import RegisterMorador from './pages/RegisterMorador'
import RegisterFuncionario from './pages/RegisterFuncionario'
import MoradorHome from './pages/MoradorHome'
import SindicoHome from './pages/SindicoHome'

export default createBrowserRouter([
  { path: '/', element: <Login /> },
  { path: '/login', element: <Login /> },
  { path: '/register-type', element: <RegisterType /> },
  { path: '/register/morador', element: <RegisterMorador /> },
  { path: '/register/funcionario', element: <RegisterFuncionario /> },
  { path: '/home/morador', element: <MoradorHome /> },
  { path: '/home/sindico', element: <SindicoHome /> },
])
