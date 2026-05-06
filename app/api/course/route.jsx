
//i have to export this function to create a valid end point

import { coursesTable } from "../../../config/courseSchema";
import { eq } from "drizzle-orm";
import { db } from "../../../config/db";
import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";

export async function GET(req){
//will fetch all details from the database for the course
//get has to only recieve a req object
//received from ? hasx to be same name

//params does not works for query string


const {searchParams}= new URL(req.url);
const courseId= searchParams.get("course_id");
if(courseId){
//get result form db
const result= await db.select().from(coursesTable).where(eq(coursesTable.cid, courseId));



return NextResponse.json(result[0])
} else{

  //now get the user via email
  const user=await currentUser();
  const email=user.emailAddresses[0].emailAddress;  
  //for eq it is column , value to search
  const result= await db.select().from(coursesTable).where(eq( coursesTable.userEmail,email));

//display all courses
return NextResponse.json(result)
}

}