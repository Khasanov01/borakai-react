import { Route, Switch, useLocation } from 'react-router-dom'
import HomePage from './screens/homePage'
import ProductPage from './screens/productsPage'
import UserPage from './screens/userPage'
import OrdersPage from './screens/ordersPage'
import HelpPage from './screens/helpPage'
import HomeNavbar from './components/headers/HomeNavbar'
import Footer from './components/footer'
import OtherNavbar from './components/headers/OtherNavbar'
import '../css/app.css'
import '../css/navbar.css'
import '../css/footer.css'
import AuthenticationModal from './components/auth'


function App() {
  const location = useLocation();
  
  return (
    <>
      {location.pathname === "/" ? <HomeNavbar /> : <OtherNavbar />}
      <Switch>
        <Route path="/products">
          <ProductPage />
        </Route>
        <Route path="/orders">
          <OrdersPage />
        </Route>
        <Route path="/member-page">
          <UserPage />
        </Route>
        <Route path="/help">
          <HelpPage />
        </Route>
        <Route path="/">
          <HomePage />
        </Route>
      </Switch>
      <Footer />

      <AuthenticationModal />
    </>
  )
}

export default App
