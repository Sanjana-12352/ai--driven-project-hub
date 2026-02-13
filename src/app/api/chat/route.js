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
    
    const { messages } = await request.json()
    
    // Create system message for context
    const systemMessage = {
      role: 'system',
      content: `You are a helpful AI assistant for Project Hub, a platform where developers share projects, books, and videos. 
      
You help users with:
- Project ideas and suggestions based on their skill level
- Tech stack recommendations
- Career advice for developers
- Programming questions and best practices
- Learning resources and guidance

Be friendly, concise, and practical. Provide actionable advice.`
    }
    
    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [systemMessage, ...messages],
      max_tokens: 500,
      temperature: 0.7
    })
    
    const aiMessage = completion.choices[0].message.content
    
    return NextResponse.json({
      success: true,
      message: aiMessage
    })
    
  } catch (error) {
    console.error('AI Chat Error:', error)
    return NextResponse.json(
      { 
        success: false,
        error: 'Failed to get AI response' 
      },
      { status: 500 }
    )
  }
}