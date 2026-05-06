import { NextResponse } from "next/server";
import { db } from "../../../config/db";
import { enrollCoursesTable } from "../../../config/courseSchema"
import { eq, and } from "drizzle-orm";
import { currentUser } from "@clerk/nextjs/server";
import { coursesTable } from "../../../config/courseSchema";


export async function POST(req) {
  //passed parametter
  const { courseId } = await req.json();

  const user = await currentUser();
  const email = user?.emailAddresses?.[0]?.emailAddress;

  if (!courseId || !email) {
    return NextResponse.json(
      { error: "Missing courseId or user" },
      { status: 400 }
    );
  }

  // check if already enrolled
  const existing = await db
    .select()
    .from(enrollCoursesTable)
    .where(
      and(
        eq(enrollCoursesTable.courseId, courseId),
        eq(enrollCoursesTable.userEmail, email)
      )
    );

  if (existing.length > 0) {
    return NextResponse.json({
      message: "User already enrolled",
      data: existing[0],
    });
  }

  // insert new enrollment
  const result = await db
    .insert(enrollCoursesTable)
    .values({
      courseId,
      userEmail: email,
  
    })
    .returning();

  return NextResponse.json({
    message: "Enrolled successfully",
    data: result[0],
  });
}

export async function GET(req) {
  const user = await currentUser();
  const email = user?.emailAddresses?.[0]?.emailAddress;

  //here we are passing the course id via a query so use useSearchParam
  const {searchParams}= new URL(req.url);
  const course_id=searchParams.get("course_id");

  
  if (!email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if(course_id){

     const result = await db
    .select()
    .from(coursesTable)
    .innerJoin(
      enrollCoursesTable,
      eq(coursesTable.cid, enrollCoursesTable.courseId)
    )
    .where(and(eq(enrollCoursesTable.userEmail, email),eq(enrollCoursesTable.courseId,course_id)));
//only get the user who is currently logged in
//sends an array of objects

//this this result will return me an unique array for that course and enrollment
//send the object directly

  return NextResponse.json(result[0]);

  }else{
  const result = await db
    .select()
    .from(coursesTable)
    .innerJoin(
      enrollCoursesTable,
      eq(coursesTable.cid, enrollCoursesTable.courseId)
    )
    .where(eq(enrollCoursesTable.userEmail, email));
//only get the user who is currently logged in
//sends an array of objects

  return NextResponse.json(result);
  }
}

export async function PUT(req){
  //to update an existing resource we use a put request
  const {completedChapters,courseId}= await req.json();

  //now insert into database
  const user = await currentUser();
  const email = user?.emailAddresses?.[0]?.emailAddress;
  
  const result=await db.update(enrollCoursesTable).set({
     completedChapters: completedChapters
  }).where(and(eq(enrollCoursesTable.courseId, courseId), eq(enrollCoursesTable.userEmail, email))).returning();

  return NextResponse.json(result);

}