"use client"

import React from 'react'
import { CheckCircle, X, Sparkles } from 'lucide-react'
import { Button } from './button'

interface SuccessModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  message: string
}

export function SuccessModal({ isOpen, onClose, title, message }: SuccessModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* 背景遮罩 */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* 模态框内容 */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-sm w-full transform transition-all duration-300 scale-100 animate-in zoom-in-95">
        {/* 关闭按钮 */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors z-10"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
        
        <div className="p-8 text-center">
          {/* 成功动画图标 */}
          <div className="relative mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10 text-white animate-pulse" />
            </div>
            
            {/* 装饰性星星动画 */}
            <div className="absolute -top-2 -left-2">
              <Sparkles className="w-6 h-6 text-yellow-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
            </div>
            <div className="absolute -top-1 -right-3">
              <Sparkles className="w-4 h-4 text-pink-400 animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
            <div className="absolute -bottom-2 -right-1">
              <Sparkles className="w-5 h-5 text-purple-400 animate-bounce" style={{ animationDelay: '0.6s' }} />
            </div>
          </div>
          
          {/* 文本内容 */}
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            {title}
          </h3>
          
          <p className="text-gray-600 mb-8 leading-relaxed">
            {message}
          </p>
          
          {/* 确认按钮 */}
          <Button
            onClick={onClose}
            className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            ✨ 开始畅享
          </Button>
        </div>
        
        {/* 底部装饰 */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-b-3xl" />
      </div>
    </div>
  )
}