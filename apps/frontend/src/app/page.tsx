import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    message: 'Precision Agriculture API',
    version: '1.0.0',
  })
}