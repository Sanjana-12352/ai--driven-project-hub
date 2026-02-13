import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

export async function POST(request) {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    const { skillLevel, techStack, projectType } = await request.json()
    
    const prompt = `Generate 3 unique project ideas for a ${skillLevel} developer who wants to build a ${projectType} using ${techStack}.

For each project, provide:
1. A catchy title
2. A brief description (2-3 sentences)
3. 3-4 key features to implement
4. Relevant technologies to use
5. An emoji that represents the project
6. Difficulty level

Format the response as a JSON array with this structure:
[
  {
    "title": "Project Name",
    "description": "Brief description",
    "features": ["Feature 1", "Feature 2", "Feature 3"],
    "technologies": ["Tech1", "Tech2", "Tech3"],
    "emoji": "🚀",
    "difficulty": "Beginner/Intermediate/Advanced"
  }
]

Make the projects practical, achievable, and relevant to current industry needs.`
    
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are a helpful coding mentor who suggests practical project ideas." },
        { role: "user", content: prompt }
      ],
      max_tokens: 1500,
      temperature: 0.8
    })
    
    let suggestions = []
    try {
      const responseText = completion.choices[0].message.content
      // Try to extract JSON from the response
      const jsonMatch = responseText.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        suggestions = JSON.parse(jsonMatch[0])
      }
    } catch (parseError) {
      console.error('JSON parse error:', parseError)
    }
    
    return NextResponse.json({
      success: true,
      suggestions: suggestions
    })
    
  } catch (error) {
    console.error('AI Suggestions Error:', error)
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to generate suggestions' 
      },
      { status: 500 }
    )
  }
}