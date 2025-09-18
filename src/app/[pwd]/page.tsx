'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { SuccessModal } from '@/components/ui/success-modal';
import { Star, Award, ExternalLink, Clock, Gift, Zap, Shield, Rocket, Crown, TrendingUp, CheckCircle } from 'lucide-react';

interface UserData {
  user_name: string;
  device_id: string;
  register_date: string;
  accumulated_income: number;
}

export default function MembershipPage() {
  const params = useParams();
  const router = useRouter();
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [hasClickedAppStore, setHasClickedAppStore] = useState(false);
  const [isReturningUser, setIsReturningUser] = useState(false);
  const [isClaiming, setIsClaiming] = useState(false);
  const [hasClaimed, setHasClaimed] = useState(false);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const pwd = params.pwd as string;
        const response = await fetch(`/api/user/${pwd}`);
        const data = await response.json();

        if (response.ok) {
          setUser(data.user);

          // 检查用户是否已经领取过
          if (data.user) {
            const checkResponse = await fetch(`/api/reward/claim?phone=${data.user.user_name}`);
            const checkData = await checkResponse.json();
            if (checkData.claimed) {
              setHasClaimed(true);
            }
          }
        } else {
          setError(data.error || '无法加载用户数据');
        }
      } catch (err) {
        setError('网络连接失败');
      } finally {
        setLoading(false);
      }
    };

    if (params.pwd) {
      fetchUserData();
    }
  }, [params.pwd]);

  const handleStartReview = () => {
    window.open('itms-apps://itunes.apple.com/app/id6742891573?action=write-review', '_blank');
    setHasClickedAppStore(true);
  };

  const handleBackToHome = () => {
    setIsReturningUser(true);
  };

  const handleClaimReward = async () => {
    if (isClaiming || !user || hasClaimed) return;

    try {
      setIsClaiming(true);

      // 先检查并保存领取记录到数据库
      const claimResponse = await fetch('/api/reward/claim', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          phoneNumber: user.user_name,
          userPwd: params.pwd
        })
      });

      const claimData = await claimResponse.json();

      // 如果已经领取过，显示提示
      if (claimData.claimed) {
        alert('您已经参加过该活动，每个用户只能领取一次奖励');
        setHasClaimed(true);
        setIsClaiming(false);
        return;
      }

      // 如果领取成功
      if (claimData.success) {
        // 延迟一下让用户感觉到在处理
        await new Promise(resolve => setTimeout(resolve, 1000));

        // 显示成功弹窗并标记已领取
        setShowSuccessModal(true);
        setHasClaimed(true);
      } else {
        alert('领取失败，请稍后再试');
      }
    } catch (error) {
      console.error('领取会员失败:', error);
      alert('领取失败，请稍后再试');
    } finally {
      setIsClaiming(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-white mb-4"></div>
          <div className="text-white text-xl">加载中...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <p className="text-red-500 text-center text-lg">{error}</p>
            <Button
              className="w-full mt-4"
              onClick={() => router.push('/')}
            >
              返回首页
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!user) return null;

  // 格式化手机号，隐藏中间部分
  const formatPhoneNumber = (phone: string) => {
    if (phone.length === 11) {
      return `${phone.slice(0, 3)}****${phone.slice(7)}`;
    }
    return phone;
  };

  if (!isReturningUser) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        {/* 头部区域 */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-purple-600/90 to-indigo-600/90" />
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          </div>

          <div className="relative px-4 py-8 sm:py-12 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
              <Gift className="w-8 h-8 text-white" />
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
              免费获得会员时长
            </h1>

            <p className="text-xl sm:text-2xl text-white/90 mb-6 max-w-3xl mx-auto">
              尊敬的用户 {formatPhoneNumber(user.user_name)}
            </p>

            <div className="flex items-center justify-center gap-2 text-white/80 mb-2">
              <Star className="w-5 h-5 fill-current" />
              <span className="text-lg">1个5星好评 = 7天会员</span>
              <Star className="w-5 h-5 fill-current" />
            </div>
          </div>
        </div>

        <div className="px-4 py-8 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* 第一步卡片 */}
            <Card className="bg-white shadow-xl border-2 border-blue-100">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ExternalLink className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl">第一步：前往App Store</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">好评要求：</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• 给出5星评分 ⭐⭐⭐⭐⭐</li>
                    <li>• 写下真实使用体验</li>
                  </ul>
                </div>

                <Button
                  size="lg"
                  className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                  onClick={handleStartReview}
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  前往App Store好评
                </Button>
              </CardContent>
            </Card>

            {/* 第二步卡片 */}
            <Card className={`bg-white shadow-xl border-2 ${hasClickedAppStore ? 'border-purple-100' : 'border-gray-200 opacity-60'}`}>
              <CardHeader className="text-center">
                <div className={`w-16 h-16 ${hasClickedAppStore ? 'bg-gradient-to-r from-purple-500 to-purple-600' : 'bg-gray-300'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Award className={`w-8 h-8 ${hasClickedAppStore ? 'text-white' : 'text-gray-500'}`} />
                </div>
                <CardTitle className={`text-xl ${hasClickedAppStore ? '' : 'text-gray-500'}`}>
                  第二步：领取会员奖励
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className={`${hasClickedAppStore ? 'bg-gradient-to-r from-purple-50 to-pink-50' : 'bg-gray-50'} rounded-lg p-4 border ${hasClickedAppStore ? 'border-purple-200' : 'border-gray-200'}`}>
                  <div className="text-center">
                    <div className={`w-12 h-12 ${hasClickedAppStore ? 'bg-gradient-to-r from-purple-500 to-pink-500' : 'bg-gray-300'} rounded-full flex items-center justify-center mx-auto mb-3`}>
                      <Gift className={`w-6 h-6 ${hasClickedAppStore ? 'text-white' : 'text-gray-500'}`} />
                    </div>
                    <div className={`text-2xl font-bold mb-1 ${hasClickedAppStore ? 'text-purple-600' : 'text-gray-500'}`}>
                      7天会员
                    </div>
                    <div className={`text-sm ${hasClickedAppStore ? 'text-gray-600' : 'text-gray-400'}`}>
                      支持多设备 • 专属线路 • 极速体验
                    </div>
                  </div>
                </div>

                <Button
                  size="lg"
                  variant={hasClickedAppStore ? "outline" : "secondary"}
                  className={`w-full h-12 text-lg font-semibold ${hasClickedAppStore ? 'border-purple-300 text-purple-600 hover:bg-purple-50' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                  onClick={hasClickedAppStore ? handleBackToHome : undefined}
                  disabled={!hasClickedAppStore}
                >
                  <Clock className="w-5 h-5 mr-2" />
                  {hasClickedAppStore ? '我已完成好评，前往领取' : '请先完成好评'}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // 返回用户界面
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 pt-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            欢迎回来！
          </h1>
          <p className="text-white/80 text-lg">
            尊敬的用户 {formatPhoneNumber(user.user_name)}
          </p>
        </div>

        <div className="space-y-6">
          {/* 会员信息卡片 */}
          <Card className="bg-white/95 backdrop-blur shadow-2xl">
            <CardHeader>
              <CardTitle className="text-2xl text-center">会员中心</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-6">
                <div className="text-2xl font-bold text-gray-800 mb-2">
                  {formatPhoneNumber(user.user_name)}
                </div>
                <div className="text-gray-500">
                  欢迎使用快连小火箭加速器
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 奖励领取卡片 */}
          <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-2xl">
            <CardHeader>
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-3xl text-center">感谢您的好评！</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <p className="text-xl mb-4">您的7天免费会员奖励已准备就绪</p>
                <div className="inline-flex items-center justify-center px-6 py-3 bg-white/20 rounded-lg backdrop-blur">
                  <Gift className="w-8 h-8 mr-3" />
                  <span className="text-2xl font-bold">7天VIP会员</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <Zap className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm">极速连接</p>
                </div>
                <div className="text-center">
                  <Shield className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm">安全稳定</p>
                </div>
                <div className="text-center">
                  <Rocket className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm">支持多设备</p>
                </div>
              </div>

              <div className="space-y-4">
                <Button
                  size="lg"
                  className={`w-full h-16 text-xl font-bold shadow-lg transform transition-all duration-200 ${
                    hasClaimed
                      ? 'bg-gray-400 cursor-not-allowed opacity-70'
                      : 'bg-gradient-to-r from-yellow-400 via-orange-400 to-orange-500 text-white hover:from-yellow-500 hover:via-orange-500 hover:to-orange-600 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed'
                  }`}
                  onClick={handleClaimReward}
                  disabled={isClaiming || hasClaimed}
                >
                  {hasClaimed ? (
                    <>
                      <CheckCircle className="w-6 h-6 mr-2" />
                      您已领取过奖励
                    </>
                  ) : isClaiming ? (
                    <>
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-2"></div>
                      处理中...
                    </>
                  ) : (
                    <>
                      <Gift className="w-6 h-6 mr-2" />
                      立即领取7天会员
                    </>
                  )}
                </Button>
                <div className="text-center text-white/80 text-sm">
                  {hasClaimed
                    ? '您已经参加过该活动，感谢您的支持！'
                    : isClaiming
                    ? '正在激活会员权益，请稍候...'
                    : '点击按钮即可激活会员权益'}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 会员特权展示 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-white/95 backdrop-blur hover:scale-105 transition-transform">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Crown className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">VIP专属线路</h3>
                  <p className="text-sm text-gray-600">享受更快更稳定的专属线路</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur hover:scale-105 transition-transform">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">支持多设备</h3>
                  <p className="text-sm text-gray-600">同时连接多台设备使用</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur hover:scale-105 transition-transform">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold mb-2">7×24客服</h3>
                  <p className="text-sm text-gray-600">专属客服全天候服务</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <SuccessModal
          isOpen={showSuccessModal}
          onClose={() => setShowSuccessModal(false)}
          title="会员领取成功！"
          message="恭喜您成功领取7天免费会员！会员权益已激活，感谢您的支持和好评！"
        />
      </div>
    </div>
  );
}