import { Link, Route, Switch } from 'react-router-dom'
import '../css/app.css'
import HomePage from './screens/homePage'
import ProductPage from './screens/productsPage'
import UserPage from './screens/userPage'
import OrdersPage from './screens/ordersPage'
import HelpPage from './screens/helpPage'




function App() {
  
  return (
    <>
           <div>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/orders">Orders</Link>
            </li>
            <li>
              <Link to="/member-page">MyPage</Link>
            </li>
            <li>
              <Link to="/help">Help</Link>
            </li>
          </ul>
        </nav>

        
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
      </div>
     
    </>
  )
}

export default App
