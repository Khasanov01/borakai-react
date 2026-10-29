import ActiveUsers from "./ActiveUsers";
import Advertisement from "./Advertisement";
import Events from "./Events";
import NewDishes from "./NewDishes";
import PopularDishes from "./PopularDishes";
import Statistics from "./Statistics";
import "../../../css/home.css"

interface HomePageType{
  group: string;
  success: number;
}

export default function HomePage(props:HomePageType){
  const {group, success}=props;
  return (
        <div className="homepage">
          <Statistics group={group} success={success}/>
          <PopularDishes />
          <NewDishes />
          <Advertisement />
          <ActiveUsers />
          <Events />
        </div>
    )
}