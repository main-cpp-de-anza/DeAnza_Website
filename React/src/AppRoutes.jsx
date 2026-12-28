import { Route, Routes } from 'react-router-dom'
import SiteLayout from './components/layout/SiteLayout'
import { ROUTE_PATHS } from './config/siteNavigation'
import AboutPage from './pages/about/AboutPage'
import CampusMapPage from './pages/campus-map/CampusMapPage'
import HomePage from './pages/home/HomePage'
import RegistrationPage from './pages/registration/RegistrationPage'
import StudentJobsPage from './pages/student-jobs/StudentJobsPage'
import StudentResourcesPage from './pages/student-resources/StudentResourcesPage'
import TransferringPage from './pages/transferring/TransferringPage'
import VtaCardPage from './pages/vta-card/VtaCardPage'

// URL -> page component. Every page is wrapped in SiteLayout (header, footer, chatbot).
const PAGES_BY_PATH = [
  [ROUTE_PATHS.home, HomePage],
  [ROUTE_PATHS.registration, RegistrationPage],
  [ROUTE_PATHS.transferring, TransferringPage],
  [ROUTE_PATHS.studentResources, StudentResourcesPage],
  [ROUTE_PATHS.vtaCard, VtaCardPage],
  [ROUTE_PATHS.campusMap, CampusMapPage],
  [ROUTE_PATHS.studentJobs, StudentJobsPage],
  [ROUTE_PATHS.about, AboutPage],
]

export default function AppRoutes() {
  return (
    <Routes>
      {PAGES_BY_PATH.map(([path, PageComponent]) => (
        <Route
          key={path}
          path={path}
          element={
            <SiteLayout>
              <PageComponent />
            </SiteLayout>
          }
        />
      ))}
    </Routes>
  )
}
