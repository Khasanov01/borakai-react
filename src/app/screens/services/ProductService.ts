import axios from "axios"
import { Product, ProductInquiry } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";


class ProductService{
    private readonly domain: string;

    constructor(){
        this.domain=serverApi;
    }

    public async getProducts(input:ProductInquiry): Promise<Product[]>{
        
        try {
            const {page, limit, order, product_collection, search}=input
            let url: string=`${this.domain}/product/all?page=${page}&limit=${limit}&order=${order}`
            if(product_collection) url+=`&product_collection=${product_collection}`
            if(search) url+=`&search=${search}`
            const response= await axios.get(url);
            console.log("axiosResponse:", response)

            const {data, status}=response
            console.log("getProducts:", status, data)
            return data;
        } catch (err) {
          console.log("getProducts error:", err);
          throw err;
        }

    }
    
    public async getProduct(product_id:string): Promise<Product> {
        try{
           const url: string=`${this.domain}/product/${product_id}`
           const response= await axios.get(url, {withCredentials: true})
           console.log("axiosResponse:", response)

           const {data, status}=response
           console.log("getProduct:", status, data)
            
           return data;
        } catch(err){
          console.log("getProduct error:", err);
          throw err;
        }
    }
}

export default ProductService;