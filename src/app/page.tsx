'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SuccessModal } from '@/components/ui/success-modal'
import { Star, Award, ExternalLink, Clock, Gift,AppleIcon } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

export default function Home() {
  const [isReturningUser, setIsReturningUser] = useState(false)
  const [hasClickedAppStore, setHasClickedAppStore] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const claimButtonRef = useRef<HTMLButtonElement>(null)
  
  useEffect(() => {
    // 注册GSAP插件
    gsap.registerPlugin(ScrollToPlugin)
  }, [])
  
  const handleStartReview = () => {
    // 使用苹果深度链接直接跳转到App Store评论页面
    window.open('itms-apps://itunes.apple.com/app/id6742891573?action=write-review', '_blank')
    // 标记用户已点击前往App Store
    setHasClickedAppStore(true)
  }
  
  const handleBackToHome = () => {
    setIsReturningUser(true)
    
    // 等待DOM更新后滚动到按钮位置
    setTimeout(() => {
      if (claimButtonRef.current) {
        const buttonElement = claimButtonRef.current
        const buttonRect = buttonElement.getBoundingClientRect()
        const windowHeight = window.innerHeight
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop
        
        // 计算按钮相对于页面顶部的位置
        const buttonTop = buttonRect.top + scrollTop
        // 计算滚动到按钮垂直居中的位置
        const scrollToPosition = buttonTop - windowHeight / 2 + buttonRect.height / 2
        
        // 使用GSAP滚动到目标位置
        gsap.to(window, {
          duration: 1.5,
          scrollTo: { y: scrollToPosition, autoKill: false },
          ease: "power2.inOut"
        })
        
        // 添加按钮闪烁动画效果
        gsap.fromTo(buttonElement, 
          { scale: 1 },
          { 
            scale: 1.05,
            duration: 0.6,
            yoyo: true,
            repeat: 3,
            ease: "power2.inOut",
            delay: 1.5
          }
        )
      }
    }, 100)
  }
  
  const handleClaimReward = () => {
    // 显示成功弹窗而不是跳转
    setShowSuccessModal(true)
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* 头部区域 */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-purple-600/90 to-indigo-600/90" />
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative px-4 py-2 sm:py-12 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-2 backdrop-blur-sm">
            <Gift className="w-8 h-8 text-white" />
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 tracking-tight">
            免费获得会员时长
          </h1>
          
          {/* <p className="text-xl sm:text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
            为快连小火箭加速器好评，立即获得免费会员奖励
          </p> */}
          
          <div className="flex items-center justify-center gap-2 text-white/80 mb-2">
            <Star className="w-5 h-5 fill-current" />
            <span className="text-lg">1个5🌟好评 = 10天会员</span>
            <Star className="w-5 h-5 fill-current" />
          </div>
        </div>
      </div>

      <div className="px-4 py-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {!isReturningUser ? (
          <>
            {/* 主要操作区域 - 横向布局 */}
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              {/* 左侧：步骤说明 */}
              <div className="lg:w-1/3 text-center lg:text-left">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                  简单两步，立即获得会员
                </h2>
                <div className="flex flex-row gap-4 justify-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xl font-bold text-blue-600">1</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">前往好评</h3>
                      <p className="text-gray-600">在App Store给5星好评</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xl font-bold text-purple-600">2</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">返回领取</h3>
                      <p className="text-gray-600">完成后返回此页面领取</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 右侧：操作卡片 */}
              <div className="lg:w-2/3 grid gap-6 md:grid-cols-2">
              {/* 第一步：前往好评 */}
              <Card className="bg-white shadow-xl border-2 border-blue-100">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ExternalLink className="w-8 h-8 text-white" />
                  </div>
                  <CardTitle className="text-xl">第一步：前往App Store</CardTitle>
                  <CardDescription>
                    点击下方按钮前往App Store为快连小火箭加速器评分并写完好评后才可以领取奖励
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-blue-800 mb-2">好评要求：</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• 给出5星评分 ⭐⭐⭐⭐⭐</li>
                      <li>• 写下真实使用体验</li>
                      {/* <li>• 评论字数不少于30字</li> */}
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

              {/* 第二步：返回领取 - 只有点击过App Store按钮后才显示 */}
              {hasClickedAppStore && (
                <Card className="bg-white shadow-xl border-2 border-purple-100">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">第二步：领取会员奖励</CardTitle>
                    <CardDescription>
                      完成好评后，点击下方按钮返回领取免费会员时长
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Gift className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-2xl font-bold text-purple-600 mb-1">
                          10天会员
                        </div>
                        <div className="text-sm text-gray-600">
                          无限次使用 • 专属客服 • 优先体验
                        </div>
                      </div>
                    </div>
                    
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full h-12 text-lg font-semibold border-purple-300 text-purple-600 hover:bg-purple-50"
                      onClick={handleBackToHome}
                    >
                      <Clock className="w-5 h-5 mr-2" />
                      我已完成好评，立即领取
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* 当还没点击App Store时显示的提示卡片 */}
              {!hasClickedAppStore && (
                <Card className="bg-white shadow-xl border-2 border-gray-200 opacity-60">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-8 h-8 text-gray-500" />
                    </div>
                    <CardTitle className="text-xl text-gray-500">第二步：领取会员奖励</CardTitle>
                    <CardDescription className="text-gray-400">
                      请先完成第一步后，此处将显示领取奖励按钮
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Gift className="w-6 h-6 text-gray-500" />
                        </div>
                        <div className="text-2xl font-bold text-gray-500 mb-1">
                          10天会员
                        </div>
                        <div className="text-sm text-gray-400">
                          无限次使用 • 专属客服 • 优先体验
                        </div>
                      </div>
                    </div>
                    
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full h-12 text-lg font-semibold bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed"
                      disabled
                    >
                      <Clock className="w-5 h-5 mr-2" />
                      请先完成好评
                    </Button>
                  </CardContent>
                </Card>
              )}
              </div>
            </div>
          </>
        ) : (
          /* 返回用户界面 */
          <div className="max-w-2xl mx-auto text-center">
            <Card className="bg-white shadow-xl border-2 border-green-100">
              <CardHeader>
                <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-3xl mb-4">欢迎回来！</CardTitle>
                <CardDescription className="text-lg">
                  感谢您为快连小火箭加速器好评，现在可以领取您的会员奖励了
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
                  <h3 className="text-xl font-semibold text-green-700 mb-3">您的奖励</h3>
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    10天免费会员
                  </div>
                  <div className="text-green-600">
                    包含：无限次使用、专属客服、优先体验新功能
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <Button
                    size="lg"
                    variant="outline"
                    className="flex-1 h-12 text-gray-600"
                    onClick={() => setIsReturningUser(false)}
                  >
                    返回
                  </Button>
                  <Button
                    ref={claimButtonRef}
                    size="lg"
                    className="flex-1 h-12 text-lg font-semibold bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    onClick={handleClaimReward}
                  >
                    立即领取会员
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* 特色说明 */}
        <div className="mt-16 text-center">
          <h3 className="text-xl font-semibold mb-4">为什么选择我们？</h3>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <h4 className="font-semibold mb-2">即时生效</h4>
              <p className="text-gray-600 text-sm">5星好评后，点击立即领取，会员权益立即生效</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="w-6 h-6 text-purple-600" />
              </div>
              <h4 className="font-semibold mb-2">真实好评</h4>
              <p className="text-gray-600 text-sm">我们只要求真实的使用体验分享</p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Gift className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="font-semibold mb-2">完全免费</h4>
              <p className="text-gray-600 text-sm">无需付费，好评即可获得会员权益</p>
            </div>
          </div>
        </div>
      </div>

      {/* 成功领取弹窗 */}
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={() => {
          setShowSuccessModal(false)
          // 重置状态，用户可以重新开始流程
          setIsReturningUser(false)
          setHasClickedAppStore(false)
        }}
        title="会员领取成功！"
        message="恭喜您成功领取10天免费会员！会员权益已激活，感谢您的支持和好评！"
      />
    </div>
  )
}
