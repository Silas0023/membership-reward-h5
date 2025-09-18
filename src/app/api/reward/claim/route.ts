import { NextResponse } from 'next/server';
import { checkRewardClaimed, saveRewardClaim, getUserByPwd } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { phoneNumber, userPwd } = body;

    if (!phoneNumber || !userPwd) {
      return NextResponse.json(
        { error: '缺少必要参数' },
        { status: 400 }
      );
    }

    // 检查用户是否已经领取过
    const hasClaimed = await checkRewardClaimed(phoneNumber);

    if (hasClaimed) {
      return NextResponse.json(
        {
          error: '您已经参加过该活动',
          message: '每个用户只能领取一次奖励',
          claimed: true
        },
        { status: 200 }
      );
    }

    // 获取用户信息
    const user = await getUserByPwd(userPwd) as any;
    if (!user) {
      return NextResponse.json(
        { error: '用户不存在' },
        { status: 404 }
      );
    }

    // 获取客户端IP
    const forwarded = request.headers.get("x-forwarded-for");
    const claimIp = forwarded ? forwarded.split(',')[0] : request.headers.get("x-real-ip");

    // 保存领取记录
    await saveRewardClaim(
      phoneNumber,
      userPwd,
      user.device_id,
      claimIp || undefined
    );

    // 调用外部API发放奖励
    try {
      const email = encodeURIComponent(`${phoneNumber}@phone.com`);
      const py = encodeURIComponent('7天');
      const apiUrl = `https://23456787.xyz/me/clickPass/ap?e=${email}&py=${py}`;

      // 调用外部API
      const externalResponse = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; RewardSystem/1.0)'
        }
      });

      console.log(`外部API调用成功: ${phoneNumber}, 状态: ${externalResponse.status}`);
    } catch (error) {
      // 即使外部API失败也不影响领取流程
      console.error('调用外部API失败，但领取记录已保存:', error);
    }

    return NextResponse.json({
      success: true,
      message: '领取成功',
      claimed: false
    });

  } catch (error) {
    console.error('领取奖励失败:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const phoneNumber = url.searchParams.get('phone');

    if (!phoneNumber) {
      return NextResponse.json(
        { error: '缺少手机号参数' },
        { status: 400 }
      );
    }

    const hasClaimed = await checkRewardClaimed(phoneNumber);

    return NextResponse.json({
      claimed: hasClaimed,
      message: hasClaimed ? '您已经参加过该活动' : '您可以领取奖励'
    });

  } catch (error: any) {
    console.error('查询失败:', error);
    // 如果是表不存在的错误，返回未领取状态
    if (error.code === 'ER_NO_SUCH_TABLE') {
      return NextResponse.json({
        claimed: false,
        message: '您可以领取奖励'
      });
    }
    return NextResponse.json(
      { error: '服务器错误', details: error.message },
      { status: 500 }
    );
  }
}