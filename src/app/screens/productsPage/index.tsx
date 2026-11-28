import { Route, Switch, useRouteMatch } from 'react-router-dom'
import ChosenProduct from './ChosenProduct';
import Products from './Products';
import '../../../css/products.css';

export default function ProductsPage(){
    const {path}=useRouteMatch();
    
    return (
        <div className="products-page">
          <Switch>
            <Route path={`${path}/:product_id`}>
              <ChosenProduct />
            </Route>
            <Route path={`${path}`}>
              <Products />
            </Route>
          </Switch>
        </div>
    )
}