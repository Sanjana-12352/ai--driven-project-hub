import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import OpenAI from 'openai'

export async function POST(request) {
  try {
    console.log('=== AI Chat API Called ===')
    
    const { userId } = await auth()
    console.log('User ID:', userId)
    
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    const { messages } = await request.json()
    console.log('Messages received:', messages.length)
    
    // Check if OpenAI API key exists
    if (!process.env.OPENAI_API_KEY) {
      console.error('ERROR: OPENAI_API_KEY not found in environment variables')
      return NextResponse.json(
        { success: false, error: 'OpenAI API key not configured' },
        { status: 500 }
      )
    }
    
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    })
    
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
    
    console.log('Calling OpenAI API...')
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [systemMessage, ...messages],
      max_tokens: 500,
      temperature: 0.7
    })
    
    const aiMessage = completion.choices[0].message.content
    console.log('AI Response received')
    
    return NextResponse.json({
      success: true,
      message: aiMessage
    })
    
  } catch (error) {
    console.error('=== AI Chat Error ===')
    console.error('Error name:', error.name)
    console.error('Error message:', error.message)
    console.error('Full error:', error)
    
    return NextResponse.json(
      { 
        success: false,
        error: error.message || 'Failed to get AI response' 
      },
      { status: 500 }
    )
  }
}