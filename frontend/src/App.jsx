import { BrowserRouter } from 'react-router-dom'
import { seedIfEmpty } from './assets/store'
import AppRoutes from './routes/AppRoutes'

seedIfEmpty()

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}