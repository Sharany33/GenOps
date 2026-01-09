import {connect} from "@/dbConfig/dbconfig";
import User from "@/models/userModel";
import {NextRequest, NextResponse} from "next/server";
import bcrypt from "bcryptjs";

connect()

export async function POST(request: NextRequest){
    try{
const reqBody= await request.json();
const {name, email, password}= reqBody;
    }

    catch(error: any){
return NextResponse.json({message: error.message}, {status: 500})
    }
}
