//this connect is used to connect to the db and brought from the dbconfig file
import { connect } from "@/dbConfig/dbconfig";
//this below line imports the user model to understand the user requirement
import User from "@/models/userModel";
//need these imports to catch the req and  res coming from the server which api shows 
import { NextRequest, NextResponse } from "next/server";
//import bcryptjs library for password hashing .the purpose is to store them befor hashing
import bcrypt from "bcryptjs";

//calls connect immeditely when this module loads
connect()

export async function POST(request: NextRequest) {
    try {
        //to enter the inputs write POST function
        const reqBody = await request.json();
        //pull the inputs from the reqBody object
        const { name, email, password } = reqBody;
        //to check how the above one is working
        console.log(reqBody);
        //check if user already exists with the email
        const existinguser = await User.findOne({ email: email });
        if (existinguser) {
            return NextResponse.json({ message: "user already existsss" }, { status: 400 });
        }
        //hash the password before saving to db
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newuser = new User({
            name,
            email,
            password: hashedPassword
        });

        const saveduser = await newuser.save();
        console.log(saveduser);

        return NextResponse.json({message:"User created successfully",status:201,success:true});
    }
    catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 })
    }

}