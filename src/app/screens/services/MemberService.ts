import axios from "axios";
import { serverApi } from "../../../lib/config";
import { Member } from "../../../lib/types/member";

class MemberService {
    private readonly domain: string;

    constructor() {
        this.domain = serverApi;
    }

    public async getTopUsers(): Promise<Member[]> {
        try {
            const url = this.domain + "/member/top-users";

            const response = await axios.get(url);
            console.log("axiosResponse:", response);

            const { data, status } = response;
            console.log("getTopUsers:", status, data);

            return data;
        } catch (err) {
            console.log("Error, getTopUsers:", err);
            throw err;
        }
    }

    public async getRestaurant(): Promise<Member>{
       try {
         const url: string=this.domain + "/member/restaurant";
         const response = await  axios.get(url);
         console.log("axiosResponse:", response);

         const { data, status } = response;
         console.log("getRestaurant:", status, data);

         return data;
       } catch(err){
        console.log("error, getRestaurant:", err)
        throw err
       }
    }
}

export default MemberService;