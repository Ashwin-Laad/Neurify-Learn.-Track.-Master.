
import { NextResponse } from "next/server";
import { db } from "../../../config/db";
import { coursesTable } from "../../../config/courseSchema";
import { currentUser } from "@clerk/nextjs/server";
import Groq from "groq-sdk";
import axios from "axios";




export async function POST(req) {
  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });


  try {
    const user = await currentUser();
    const formData = await req.json();

    //  get current user
    // const { userId, sessionClaims } = auth();
    const userEmail = user?.emailAddresses?.[0]?.emailAddress;

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }



    const PROMPT = `
Generate Learning Course depends on following details. In which make sure to add Course Name, Description, Course Banner Image Prompt (Create a modern, flat-style 2D digital illustration representing user topic. Include UI/UX elements such as mockup screens, text blocks, icons, buttons, and creative workspace tools. Add symbolic elements related to user course, like sticky notes, design components, and visual aids. Use a vibrant color palette (blues, purples, oranges) with a clean, professional look. The illustration should feel creative, tech-savvy, and educational, ideal for visualizing concepts in user course), for course banner in 3D format. Chapter name, topic under each chapters, duration for each chapters etc., in JSON format only.

Schema:
{
  "course": {
    "name": "string",
    "description": "string",
    "category": "string",
    "level": "string",
    "includeVideo": "boolean",
    "noOfChapters": "number",
    "bannerImagePrompt": "string",
    "chapters": [
      {
        "chapterName": "string",
        "duration": "string",
        "topics": ["string"]
      }
    ]
  }
}

User Input:
`;
    const prompt = PROMPT + JSON.stringify(formData);


    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
    });

    const text = completion.choices[0]?.message?.content;




    //  parse AI output safely
    //converts string into real objects
    const courseJson = JSON.parse(text);
    const cid = crypto.randomUUID();
  

    //add an image
    //image based on prompt
    const imagePrompt = courseJson.course.bannerImagePrompt;

    //generate image is an aysnc operation so wait till result else undefined

    const imageURL = await generateImage(imagePrompt);

    //  save to DB
    const inserted = await db.insert(coursesTable).values({
      userEmail: userEmail,
      cid: cid,
      imageURL: imageURL,
      title: courseJson.course.name,
      description: courseJson.course.description,
      chapters: courseJson.course.noOfChapters,
      includeVideo: courseJson.course.includeVideo,
      difficulty: courseJson.course.level,
      categories: courseJson.course.category,
      createdAt: new Date().toISOString(),
      courseJson: text, // full AI response stored here //text is a string "{ \"course\": { \"name\": \"...\" } }"
    }).returning();

    return NextResponse.json(inserted[0]);




  }

  catch (error) {


    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }

}

const generateImage = async (imagePrompt) => {
  const BASE_URL = 'https://aigurulab.tech';
  const result = await axios.post(BASE_URL + '/api/generate-image',
    {
      width: 1024,
      height: 1024,
      input: imagePrompt,
      model: 'sdxl',//'flux'
      aspectRatio: "1:1"//Applicable to Flux model only
    },
    {
      headers: {
        'x-api-key': process.env.IMAGE_API_KEY, // Your API Key
        'Content-Type': 'application/json', // Content Type
      },
    })
  console.log(result.data.image) //Output Result: Base 64 Image
  return result.data.image;

}
