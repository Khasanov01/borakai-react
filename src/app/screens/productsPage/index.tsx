import { Route, Switch, useRouteMatch } from 'react-router-dom'
import ChosenProduct from './ChosenProduct';
import Products from './Products';
export default function ProductsPage(){
    const {path}=useRouteMatch();
    return (
        <div className="product-page">
          <Switch>
            <Route path={`${path}/:productId`}>
              <ChosenProduct />
            </Route>
            <Route path={`${path}`}>
              <Products />
            </Route>
          </Switch>
        </div>
    )
}