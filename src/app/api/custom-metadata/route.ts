import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { username, userDid } = await request.json();

    if (!username || !userDid) {
      return NextResponse.json(
        { error: 'Username and userDid are required' },
        { status: 400 }
      );
    }

    // Privy API configuration
    const privyAppId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;
    const privyAppSecret = process.env.PRIVY_APP_SECRET;

    if (!privyAppId || !privyAppSecret) {
      console.error('Missing Privy credentials');
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      );
    }

    // Create basic auth header
    const authHeader = `Basic ${Buffer.from(`${privyAppId}:${privyAppSecret}`).toString('base64')}`;

    // Call Privy REST API to set custom metadata
    const response = await fetch(
      `https://auth.privy.io/api/v1/users/${userDid}/custom_metadata`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': authHeader,
          'privy-app-id': privyAppId,
        },
        body: JSON.stringify({
          custom_metadata: {
            username: username,
            isVerified: true,
            createdAt: new Date().toISOString(),
          },
        }),
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Privy API error:', errorData);
      return NextResponse.json(
        { error: 'Failed to update user metadata' },
        { status: response.status }
      );
    }

    const result = await response.json();

    return NextResponse.json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error('Error updating custom metadata:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
