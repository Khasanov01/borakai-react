import axios from "axios";
import { DETAIL, serverApi } from "../../../lib/config";
import { LoginInput, Member, MemberUpdateInput, SignupInput } from "../../../lib/types/member";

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

    public async login(input: LoginInput): Promise<Member>{
        try{
          const url : string=this.domain + "/member/login";

          const response=await axios.post(url, input, {withCredentials: true})
          console.log(response)

          const { data, status } = response;
          console.log("login:", status, data);

          return data;
        } catch(err){
         console.log("error login", err)
         throw err
        }
    }

    public async signup(input: SignupInput): Promise<Member>{
        try{
          const url : string=this.domain + "/member/signup";

          const response=await axios.post(url, input, {withCredentials: true})
          console.log(response)

          const { data, status } = response;
          console.log("signup:", status, data);

          return data;
        }catch(err){
            console.log("error login", err)
            throw new Error(DETAIL.ALREADY_EXIST)
        }
    }

    public async logout():Promise<void>{
        try{
           const url : string=this.domain + "/member/logout";
           
           const response=await axios.post(url, {}, {withCredentials: true})
           console.log(response)

           const { data, status } = response;
           console.log("logout:", status, data);

        }catch(err){
            console.log("error logout", err)
            throw err
        }
    }

    public async updateMember(input: MemberUpdateInput): Promise<Member>{
        try{
          const url: string=this.domain+"/member/update"

          const {member_nick, member_address, member_desc, member_phone}=
            input
           
          const formData=new FormData()
          formData.append("member_nick", member_nick) 
          formData.append('member_phone', member_phone)
          formData.append("member_desc", member_desc) 
          formData.append("member_address", member_address)   
          if(input.image) formData.append("image", input.image)
        
          const response= await axios(url, {
            method: "POST",
            data: formData,
            withCredentials:true,
            headers: {
                "Content-Type": "multiport/form-data",
            },
          })
          console.log("AxiosResponse:", response)

          const { data, status } = response;
          console.log("updateMember:", status, data);

          return data;
        } catch(err){
          console.log('error, updateMember:', err);
          throw err;
        }
    }
}

export default MemberService;