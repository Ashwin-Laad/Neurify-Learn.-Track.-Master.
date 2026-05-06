import { NextResponse } from "next/server";
import {db} from "../../../config/db";
import { eq } from "drizzle-orm";
import Groq from "groq-sdk";
import { coursesTable } from "../../../config/courseSchema";



const PROMPT = `Depends on Chapter name and Topic Generate content for each topic in HTML and give response in JSON format.
Schema:{
chapterName:<> ,
{
topic:<>,
content:<>
}
}
: User Input:`;

export async function POST(req) {

   const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
  //actually passed as a courseLayout which is an object
  const { courseJson, courseTitle, courseId } = await req.json();

  const promises = courseJson?.chapters?.map(async (chapter) => {
  const prompt = PROMPT + JSON.stringify(chapter);

  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
  });

  const text = completion.choices[0]?.message?.content;
  console.log(text);

  let cleanText = text
    ?.replace(/```json/g, "")
    ?.replace(/```/g, "")
    ?.trim();

  let parsed;
  try {
    parsed = JSON.parse(cleanText);
  } catch (e) {
    console.error("Invalid JSON from AI:", cleanText);
   
  }

  return parsed;
});

const courseContent = (await Promise.all(promises));

//save all my course content to the database
const dbResult=await db
  .update(coursesTable)
  .set({
    courseContent:courseContent
  })
  .where(eq(coursesTable.cid, courseId));

return NextResponse.json(courseContent);
}