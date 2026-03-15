import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent(`
Convert the following UI description into a complete multi-page website structure including landing, login, and dashboard pages.

Return ONLY JSON.

Example format:

{
  "pages": {
    "landing": [
      { "type": "Navbar" },
      { "type": "Hero" },
      { "type": "Section" },
      { "type": "Footer" }
    ],
    "login": [
      { "type": "Navbar" },
      { "type": "Card" },
      { "type": "Input" },
      { "type": "Button" }
    ],
    "dashboard": [
      { "type": "Navbar" },
      { "type": "Sidebar" },
      { "type": "Card" },
      { "type": "Section" }
    ]
  }
}

Supported components:
Navbar, Hero, Section, Card, Text, Button, Input, Image, Sidebar, Footer

Prompt:
${prompt}
`);

    const text = result.response.text();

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
    console.error("Layout generation failed:", error);

    return NextResponse.json(
      { error: "Failed to generate layout" },
      { status: 500 }
    );
  }
}