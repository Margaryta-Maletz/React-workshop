import AppRoutes from '../AppRoutes/AppRoutes'
import './App.css'

function App() {
  // С data-router'ом BrowserRouter больше не нужен:
  // RouterProvider внутри AppRoutes уже сам предоставляет роутер.
  return <AppRoutes />
}

export default App
