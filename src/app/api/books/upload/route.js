import { auth } from '@clerk/nextjs/server'
import { PrismaClient } from '@prisma/client'
import { NextResponse } from 'next/server'

const prisma = new PrismaClient()

export async function POST(request) {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }
    
    const { title, author, description, fileUrl, coverImage, category } = await request.json()
    
    const book = await prisma.book.create({
      data: {
        title: title || 'Untitled Book',
        author: author || '',
        description: description || '',
        fileUrl: fileUrl || '',
        coverImage: coverImage || '',
        category: category || '',
        userId: userId,
        views: 0
      }
    })
    
    return NextResponse.json({
      success: true,
      book: book,
      message: 'Book uploaded successfully!'
    })
    
  } catch (error) {
    console.error('Upload Error:', error)
    return NextResponse.json(
      { error: 'Failed to upload book' },
      { status: 500 }
    )
  }
}