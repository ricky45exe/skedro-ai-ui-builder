import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const base64Image = Buffer.from(bytes).toString("base64");

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `
Analyze this low fidelity wireframe.

Return ONLY valid JSON.

Format:

{
 "components":[
   {"type":"Navbar"},
   {"type":"Hero"},
   {"type":"Image"},
   {"type":"Text"},
   {"type":"Button"},
   {"type":"Section"}
 ]
}

Allowed components:
Navbar, Hero, Image, Text, Button, Section, Card, Input

Order components from top to bottom in the layout.
`,
            },
            {
              inlineData: {
                mimeType: file.type,
                data: base64Image,
              },
            },
          ],
        },
      ],
    });

    const text = result.response.text();

    // Extract JSON safely
    const match = text.match(/\{[\s\S]*\}/);

    if (!match) {
      return NextResponse.json(
        { error: "Gemini returned invalid JSON", raw: text },
        { status: 500 }
      );
    }

    const json = JSON.parse(match[0]);

    return NextResponse.json(json);
  } catch (error) {
    console.error("Wireframe analysis failed:", error);
    return NextResponse.json(
      { error: "Wireframe analysis failed" },
      { status: 500 }
    );
  }
}