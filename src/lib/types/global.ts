import { Member } from "./member";


export interface GlobalType{
    brand: string;
    basket: any;
    signupOpen: boolean;
    setSignupOpen: (status: boolean)=>void;
    loginOpen: boolean;
    setLoginOpen: (status: boolean)=> void;
    anchor: HTMLElement | null;
    setAnchor: (status: HTMLElement | null)=> void;
    authMember: Member | null;
    setAuthMember: (member: Member | null)=>void;
    orderBuilder: Date;
    setOrderBuilder: (input: Date)=> void;
}