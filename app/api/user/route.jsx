
//i am going to handle various routes using nextjs

import { NextResponse } from "next/server";
import {db} from "../../../config/db.jsx"
import { usersTable } from "../../../config/schema.js";
import { eq } from "drizzle-orm"; 

export async function POST(req) {
  //to store our user to db 
  //onec registered get and store his info
  const { email, name } = await req.json();

  //if user exits
  //checks if the email exist in the db or not
  const user = await db.select().from(usersTable).where(eq(usersTable.email, email));

  //gives me an array of object 
  if (user.length == 0) {
    const result = await db.insert(usersTable).values({
      name: name,
      email: email
    }).returning(usersTable);

    console.log(result); //server side component
    
    return NextResponse.json(result);
  }
  //is user exits
  return NextResponse.json(user[0]);
}