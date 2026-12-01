import axios from "axios"
import { serverApi } from "../../../lib/config"
import { Order, OrderInquiry } from "../../../lib/types/order"


class OrderService {
    private readonly domain: string

    constructor() {
       this.domain=serverApi
    }

    public async getMyOrders(input: OrderInquiry): Promise<Order[]>{
       try{
        const {page, limit, order_status}=input
        const path: string=`${this.domain}/order/all`
        const queryParams: string=`?page=${page}&limit=${limit}&order_status=${order_status}`
        const url: string =path+queryParams

        const response=await axios.get(url, {withCredentials: true})
        const {data, status}=response
        console.log("getMyOrders:", status, data)
        return data;
        } catch(err){
        console.log("getMyOrders", err)
       }
    }
}

export default OrderService;