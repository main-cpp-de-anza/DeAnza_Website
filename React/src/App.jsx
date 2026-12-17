import { HashRouter } from 'react-router-dom'
import AppRoutes from './AppRoutes'

// HashRouter (URLs like /#/registration) is used so the site works on static
// hosts (GitHub Pages) without server rewrites.
export default function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  )
}
