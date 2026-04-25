import { prisma } from '../../../lib/prisma'

export async function GET() {
  const posts = await prisma.post.findMany({
    orderBy: { createdAt: 'desc' }
  })
  return Response.json(posts)
}

export async function POST(req) {
  const body = await req.json()

  const post = await prisma.post.create({
    data: {
      title: body.title,
      content: body.content
    }
  })

  return Response.json(post)
}

export async function DELETE(req) {
  const body = await req.json()

  await prisma.post.delete({
    where: { id: body.id }
  })

  return Response.json({ success: true })
}

