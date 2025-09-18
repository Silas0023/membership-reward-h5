import { NextResponse } from 'next/server';
import { getUserByPwd } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ pwd: string }> }
) {
  try {
    const { pwd: userPwd } = await params;

    if (!userPwd) {
      return NextResponse.json(
        { error: 'Invalid user password parameter' },
        { status: 400 }
      );
    }

    const user = await getUserByPwd(userPwd);

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}