import { MemberStatus, MemberType } from "../enums/member.enum";

export interface Member {
    id: string;
    member_type: MemberType;
    member_status: MemberStatus;
    member_nick: string;
    member_phone: string;
    member_points: number;
    member_image?: string;
    member_address?: string;
    member_desc: string;
    accessJWT: string;
    created_at: Date;
    updated_at: Date;
}

export interface LoginInput {
    member_nick: string;
    member_password: string;
}

export interface SignupInput {
    member_nick: string;
    member_phone: string;
    member_password: string;
}

export interface MemberUpdateInput {
    member_nick: string;
    member_phone: string;
    member_address: string;
    member_desc: string;
    image?: File | undefined;
}