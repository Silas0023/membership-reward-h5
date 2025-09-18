"use client"

import React, { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SuccessModal } from "@/components/ui/success-modal"
import { Crown, Gift, Star, Sparkles, Clock, Check, Upload, ExternalLink, Award } from "lucide-react"



export default function MembershipPage() {
  const [currentStep, setCurrentStep] = useState<'review' | 'upload'>('review')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [uploadedImages, setUploadedImages] = useState<string[]>([])
  
  // 固定使用月度会员奖励（1个好评获得1个月会员）
  const rewardPlan = {
    id: "monthly",
    title: "月度会员",
    duration: "1个月",
    reviewsRequired: 1,
    features: ["无限次使用", "专属客服", "优先体验新功能"]
  }


  const handleOpenAppStore = () => {
    window.open('https://apps.apple.com/us/app/%E5%BF%AB%E8%BF%9E%E5%B0%8F%E7%81%AB%E7%AE%AD%E5%8A%A0%E9%80%9F%E5%99%A8/id6742891573?l=zh-Hans-CN', '_blank')
    setCurrentStep('upload')
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      const newImages: string[] = []
      Array.from(files).forEach(file => {
        const reader = new FileReader()
        reader.onload = (e) => {
          if (e.target?.result) {
            newImages.push(e.target.result as string)
            if (newImages.length === files.length) {
              setUploadedImages(prev => [...prev, ...newImages])
            }
          }
        }
        reader.readAsDataURL(file)
      })
    }
  }

  const handleSubmitReward = async () => {
    if (uploadedImages.length < rewardPlan.reviewsRequired) {
      alert(`请上传至少 ${rewardPlan.reviewsRequired} 张好评截图`)
      return
    }

    setIsProcessing(true)
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // 这里应该调用实际的API
    console.log('提交好评奖励:', uploadedImages)
    
    setIsProcessing(false)
    setShowSuccess(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-80 right-20 w-48 h-48 bg-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-20 w-40 h-40 bg-pink-200/20 rounded-full blur-3xl"></div>
      </div>
      {/* 头部区域 */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 via-purple-600/90 to-indigo-600/90" />
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
        </div>
        
        <div className="relative px-4 py-8 sm:py-10 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-white/20 rounded-full mb-4 backdrop-blur-sm">
            <Award className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight">
            好评奖励会员
          </h1>
          
          <p className="text-lg sm:text-xl text-white/90 mb-3 max-w-2xl mx-auto">
            为快连小火箭加速器好评，免费获得会员时长
          </p>
          
          <div className="flex items-center justify-center gap-2 text-white/80">
            <Star className="w-4 h-4" />
            <span className="text-sm">好评越多，会员时长越长</span>
            <Star className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* 简单两步获得会员 */}
      <div className="px-4 py-12 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* 标题 */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            简单两步，立即获得会员
          </h2>
          <p className="text-lg text-gray-600">按照步骤操作，轻松获得会员权益</p>
        </div>
        
        {/* 步骤卡片 */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto relative">
          {/* 连接线（桌面端显示） */}
          <div className="hidden md:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="w-12 h-0.5 bg-gradient-to-r from-blue-300 to-purple-300"></div>
            <div className="absolute right-0 top-1/2 transform translate-x-1 -translate-y-1/2 w-2 h-2 bg-purple-400 rounded-full"></div>
          </div>
          
          {/* 步骤1：前往好评 */}
          <div className="relative">
            <div className={`relative overflow-hidden rounded-3xl p-8 h-full transition-all duration-300 ${
              currentStep === 'review' 
                ? 'bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-blue-200 shadow-lg scale-105' 
                : 'bg-white border-2 border-gray-100 shadow-md hover:shadow-lg'
            }`}>
              {/* 步骤圆圈 */}
              <div className={`absolute -top-4 left-8 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold ${
                currentStep === 'review'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-400'
              }`}>
                1
              </div>
              
              {/* 装饰圆圈 */}
              <div className="absolute top-4 right-4 w-16 h-16 bg-blue-100 rounded-full opacity-20" />
              <div className="absolute bottom-4 right-8 w-8 h-8 bg-blue-200 rounded-full opacity-30" />
              
              <div className="pt-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">前往好评</h3>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  在App Store给5星好评
                </p>
                
                {/* 特性列表 */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">打开App Store应用</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">找到快连小火箭加速器</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">给出5星评分和好评</span>
                  </div>
                </div>
                
                {/* 状态指示 */}
                {currentStep === 'review' && (
                  <div className="flex items-center gap-2 text-blue-600 font-medium">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></div>
                    <span>当前步骤</span>
                  </div>
                )}
                {currentStep === 'upload' && (
                  <div className="flex items-center gap-2 text-green-600 font-medium">
                    <Check className="w-4 h-4" />
                    <span>已完成</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 移动端连接箭头 */}
          <div className="md:hidden flex justify-center my-4">
            <div className="flex flex-col items-center">
              <div className="w-0.5 h-8 bg-gradient-to-b from-blue-300 to-purple-300"></div>
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
            </div>
          </div>

          {/* 步骤2：返回领取 */}
          <div className="relative">
            <div className={`relative overflow-hidden rounded-3xl p-8 h-full transition-all duration-300 ${
              currentStep === 'upload' 
                ? 'bg-gradient-to-br from-purple-50 to-pink-100 border-2 border-purple-200 shadow-lg scale-105' 
                : 'bg-white border-2 border-gray-100 shadow-md hover:shadow-lg'
            }`}>
              {/* 步骤圆圈 */}
              <div className={`absolute -top-4 left-8 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold ${
                currentStep === 'upload'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-400'
              }`}>
                2
              </div>
              
              {/* 装饰圆圈 */}
              <div className="absolute top-4 right-4 w-16 h-16 bg-purple-100 rounded-full opacity-20" />
              <div className="absolute bottom-4 right-8 w-8 h-8 bg-purple-200 rounded-full opacity-30" />
              
              <div className="pt-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">返回领取</h3>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  完成后返回此页面领取
                </p>
                
                {/* 特性列表 */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">上传好评截图</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">等待系统审核</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-purple-500 rounded-full flex-shrink-0"></div>
                    <span className="text-gray-700">自动开通会员权限</span>
                  </div>
                </div>
                
                {/* 状态指示 */}
                {currentStep === 'review' && (
                  <div className="flex items-center gap-2 text-gray-500 font-medium">
                    <Clock className="w-4 h-4" />
                    <span>等待中</span>
                  </div>
                )}
                {currentStep === 'upload' && (
                  <div className="flex items-center gap-2 text-purple-600 font-medium">
                    <div className="w-2 h-2 bg-purple-600 rounded-full animate-pulse"></div>
                    <span>当前步骤</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* 好评引导 */}
      {currentStep === 'review' && (
        <div className="px-4 py-12 sm:px-6 lg:px-8 max-w-2xl mx-auto">
          <Card className="bg-white shadow-xl border-2 border-purple-100">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <ExternalLink className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-2xl">前往App Store好评</CardTitle>
              <CardDescription className="text-base">
                点击下方按钮前往App Store，为快连小火箭加速器评分并写下好评
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* 奖励说明 */}
              <div className="text-center p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Gift className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-purple-700 mb-2">好评奖励</h3>
                <div className="text-2xl font-bold text-purple-600 mb-1">
                  1个好评 = 1个月会员
                </div>
                <div className="text-sm text-gray-600">
                  包含：无限次使用、专属客服、优先体验新功能
                </div>
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-semibold text-yellow-800 mb-2">好评要求：</h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• 给出5星评分</li>
                  <li>• 写下真实使用体验</li>
                  <li>• 评论字数不少于30字</li>
                  <li>• 完成后截图上传审核</li>
                </ul>
              </div>
              
              <Button
                size="lg"
                className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                onClick={handleOpenAppStore}
              >
                <div className="flex items-center gap-2">
                  <ExternalLink className="w-5 h-5" />
                  打开App Store好评
                </div>
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* 截图上传 */}
      {currentStep === 'upload' && (
        <div className="px-4 py-12 sm:px-6 lg:px-8 max-w-2xl mx-auto">
          <Card className="bg-white shadow-xl border-2 border-purple-100">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-white" />
              </div>
              <CardTitle className="text-2xl">上传好评截图</CardTitle>
              <CardDescription className="text-base">
                请上传您好评成功的截图，我们会在1-3个工作日内审核
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-400 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-600 mb-2">点击上传截图</p>
                  <p className="text-sm text-gray-500">
                    支持 JPG、PNG 格式，最多上传 10 张图片
                  </p>
                </label>
              </div>
              
              {uploadedImages.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-3">已上传截图 ({uploadedImages.length})：</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {uploadedImages.map((image, index) => (
                      <div key={index} className="relative">
                        <Image 
                          src={image} 
                          alt={`截图 ${index + 1}`} 
                          className="w-full h-32 object-cover rounded-lg border"
                          width={200}
                          height={128}
                        />
                        <button
                          onClick={() => setUploadedImages(prev => prev.filter((_, i) => i !== index))}
                          className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-xs hover:bg-red-600"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-700">
                  <strong>进度：</strong>
                  已上传 {uploadedImages.length}/{rewardPlan.reviewsRequired} 张截图
                </p>
              </div>
              
              <Button
                size="lg"
                className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:opacity-50"
                disabled={uploadedImages.length < rewardPlan.reviewsRequired || isProcessing}
                onClick={handleSubmitReward}
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    提交审核中...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    提交获取会员奖励
                  </div>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* 特色功能介绍 */}
      <div className="bg-white py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">会员专享特权</h2>
            <p className="text-base sm:text-lg text-gray-600">成为会员，享受更多精彩体验</p>
          </div>
          
          <div className="grid gap-6 sm:gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">专属标识</h3>
              <p className="text-gray-600">获得独特的会员标识，彰显尊贵身份</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">优先体验</h3>
              <p className="text-gray-600">抢先体验最新功能，享受前沿科技</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">专属礼品</h3>
              <p className="text-gray-600">不定期获得精美礼品和专属福利</p>
            </div>
          </div>
        </div>
      </div>

      {/* 成功模态框 */}
      <SuccessModal
        isOpen={showSuccess}
        onClose={() => {
          setShowSuccess(false)
          setCurrentStep('review')
          setUploadedImages([])
        }}
        title="好评奖励提交成功！"
        message={`您的好评截图已提交审核，我们会在1-3个工作日内为您开通${rewardPlan.title}。感谢您的支持！`}
      />
    </div>
  )
}