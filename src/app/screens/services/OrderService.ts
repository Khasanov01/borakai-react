import axios from "axios"
import { serverApi } from "../../../lib/config"
import { newOrderInput, Order, OrderInquiry, UpdateOrderInput } from "../../../lib/types/order"
import { CartItem } from "../../../lib/types/common"


class OrderService {
   private readonly domain: string

   constructor() {
      this.domain = serverApi
   }

   public async createOrder(input: CartItem[]): Promise<Order> {
      try {
         const url: string = this.domain + '/order/create'
         const orderitems: newOrderInput[] = input.map((cartItem: CartItem) => {
            const { id, price, quantity } = cartItem
            return {
               product_id: id,
               item_price: price,
               item_quantity: quantity,
            }
         })

         const response = await axios.post(url, orderitems, { withCredentials: true })
         const { data, status } = response
         console.log("createOrder:", data, status)

         return data;
      } catch (err) {
         console.log("error, createOrder", err)
         throw err
      }
   }

   public async getMyOrders(input: OrderInquiry): Promise<Order[]> {
      try {
         const { page, limit, order_status } = input
         const path: string = `${this.domain}/order/all`
         const queryParams: string = `?page=${page}&limit=${limit}&order_status=${order_status}`
         const url: string = path + queryParams

         const response = await axios.get(url, { withCredentials: true })
         const { data, status } = response
         console.log("getMyOrders:", status, data)
         return data;
      } catch (err) {
         console.log("getMyOrders", err)
         throw err
      }
   }

   public async updateOrder(input: UpdateOrderInput): Promise<Order>{
      try{
         const url: string=this.domain+"/order/update";
         const response=await axios.post(url, input, {withCredentials: true})

         const { data, status } = response
         console.log("updateOrder:", status, data)
         return data;
      }catch(err){
         console.log("updateOrder error:", err)
         throw err
      }
   }
}

export default OrderService;