import { Route, Switch, useRouteMatch } from 'react-router-dom'
import ChosenProduct from './ChosenProduct';
import Products from './Products';
import '../../../css/products.css';
import { CartItem } from '../../../lib/types/common';

interface ProductsPageType{
  onAdd:(item:CartItem) => void;
}

export default function ProductsPage(props: ProductsPageType){
    const {path}=useRouteMatch();
    const {onAdd}=props;
    
    return (
        <div className="products-page">
          <Switch>
            <Route path={`${path}/:product_id`}>
              <ChosenProduct onAdd={onAdd}/>
            </Route>
            <Route path={`${path}`}>
              <Products onAdd={onAdd}/>
            </Route>
          </Switch>
        </div>
    )
}