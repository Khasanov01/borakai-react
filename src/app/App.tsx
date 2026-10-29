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
import { useEffect, useState } from 'react'

function App() {
  const location = useLocation();

  const [group, setGroup]=useState<string>("");
  const [success, setSuccess]=useState<number>(1);

  useEffect(()=>{
    console.log("backend data fetch> (MIT-1000)");
    setGroup("MIT");
    setSuccess(1000);
  }, [])

  return (
    <>
      {location.pathname === "/" ? <HomeNavbar /> : <OtherNavbar />}
      <h1>{group}-{success}</h1>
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
          <HomePage group={group} success={success}/>
        </Route>
      </Switch>
      <Footer />
    </>
  )
}

export default App
