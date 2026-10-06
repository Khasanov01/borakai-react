import { Link, Route, Switch } from 'react-router-dom'
import '../css/app.css'
import HomePage from './screens/homePage'
import ProductPage from './screens/ProductPage'
import UserPage from './screens/UserPage'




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
              <Link to="/users">Users</Link>
            </li>
          </ul>
        </nav>

        
        <Switch>
          <Route path="/products">
            <ProductPage />
          </Route>
          <Route path="/users">
            <UserPage />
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
