import { NextResponse } from 'next/server';
import { createConnection } from '@/lib/db';

export async function GET() {
  const healthCheck = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    service: 'membership-reward-h5',
    checks: {
      server: true,
      database: false
    }
  };

  // Check database connection
  try {
    const connection = await createConnection();
    const [rows] = await connection.execute('SELECT 1');
    await connection.end();
    healthCheck.checks.database = true;
  } catch (error) {
    console.error('Health check DB error:', error);
    healthCheck.checks.database = false;
    healthCheck.status = 'degraded';
  }

  const statusCode = healthCheck.status === 'healthy' ? 200 : 503;

  return NextResponse.json(healthCheck, { status: statusCode });
}