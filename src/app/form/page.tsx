'use client'

import React, { useState } from 'react'
import SlideshowBanner from '@/components/slideshow-banner/slideshow-banner'
import MoreCloudComponent from '@/components/common/cloud/clouds'

const INQUIRY_OPTIONS = [
  'ダナン市への進出が「確定」している',
  'ダナン市への進出を「検討」している',
] as const

export default function FormPage() {
  const [result, setResult] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [otherText, setOtherText] = useState('')
  const [selectedInquiry, setSelectedInquiry] = useState('')
  const [agreed, setAgreed] = useState(false)

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setResult('')

    const formData = new FormData(e.currentTarget)
    formData.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY!)
    formData.append('subject', 'サポートデスクコンソーシアムへのお問合せ')
    formData.append('from_name', 'ダナンビジネス支援コンソーシアム')

    // Set inquiry value
    const inquiryValue =
      selectedInquiry === 'other' ? `その他: ${otherText}` : selectedInquiry
    formData.set('inquiry_type', inquiryValue)

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (data.success) {
        setResult('success')
        ;(e.target as HTMLFormElement).reset()
        setSelectedInquiry('')
        setOtherText('')
        setAgreed(false)
      } else {
        setResult('error')
      }
    } catch {
      setResult('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div>
      <SlideshowBanner />
      <div className='relative noise-background flex flex-col items-center py-16 md:py-24 gap-10'>
        <MoreCloudComponent />
        <p className='text-[#2F2F2F] text-[32px]/[146%] md:text-5xl font-bold text-center z-10'>
          お問合せフォーム
        </p>
        <p className='text-[#2F2F2F] text-[14px] md:text-base font-semibold text-center z-10 px-4'>
          サポートデスクコンソーシアムへのお問合せありがとうございます。
          <br />
          以下に必要事項をご入力の上、「送信」ボタンをクリックしてください。
          <br />
          入力いただいた『メールアドレス』宛に、担当者より連絡させていただきます。
        </p>

        <form
          onSubmit={onSubmit}
          className='z-10 bg-white rounded-3xl w-[90%] max-w-[720px] p-8 md:p-12 flex flex-col gap-6 shadow-sm'
        >
          {/* 企業・団体名 */}
          <label className='flex flex-col gap-2'>
            <span className='text-[#2F2F2F] text-sm md:text-base font-bold'>
              企業・団体名（カナ）<span className='text-[#E0130B]'>*</span>
            </span>
            <input
              type='text'
              name='company_name'
              required
              className='border border-gray-300 rounded-lg px-4 py-3 text-sm md:text-base outline-none focus:border-[#E0130B] transition-colors'
              placeholder='例：カブシキガイシャ〇〇'
            />
          </label>

          {/* 企業・団体サイトURL */}
          <label className='flex flex-col gap-2'>
            <span className='text-[#2F2F2F] text-sm md:text-base font-bold'>
              企業・団体サイトURL
            </span>
            <input
              type='url'
              name='company_url'
              className='border border-gray-300 rounded-lg px-4 py-3 text-sm md:text-base outline-none focus:border-[#E0130B] transition-colors'
              placeholder='https://'
            />
          </label>

          {/* ご担当者様名 */}
          <label className='flex flex-col gap-2'>
            <span className='text-[#2F2F2F] text-sm md:text-base font-bold'>
              ご担当者様名（カナ）<span className='text-[#E0130B]'>*</span>
            </span>
            <input
              type='text'
              name='contact_name'
              required
              className='border border-gray-300 rounded-lg px-4 py-3 text-sm md:text-base outline-none focus:border-[#E0130B] transition-colors'
              placeholder='例：ヤマダ タロウ'
            />
          </label>

          {/* ご担当者様の部署名 */}
          <label className='flex flex-col gap-2'>
            <span className='text-[#2F2F2F] text-sm md:text-base font-bold'>
              ご担当者様の部署名<span className='text-[#E0130B]'>*</span>
            </span>
            <input
              type='text'
              name='department'
              required
              className='border border-gray-300 rounded-lg px-4 py-3 text-sm md:text-base outline-none focus:border-[#E0130B] transition-colors'
              placeholder='例：海外事業部'
            />
          </label>

          {/* メールアドレス */}
          <label className='flex flex-col gap-2'>
            <span className='text-[#2F2F2F] text-sm md:text-base font-bold'>
              ご担当者様のメールアドレス
              <span className='text-[#E0130B]'>*</span>
            </span>
            <input
              type='email'
              name='email'
              required
              className='border border-gray-300 rounded-lg px-4 py-3 text-sm md:text-base outline-none focus:border-[#E0130B] transition-colors'
              placeholder='example@company.co.jp'
            />
          </label>

          {/* お問合せ内容 */}
          <fieldset className='flex flex-col gap-3'>
            <legend className='text-[#2F2F2F] text-sm md:text-base font-bold mb-1'>
              お問合せ内容<span className='text-[#E0130B]'>*</span>
            </legend>
            {INQUIRY_OPTIONS.map(option => (
              <label
                key={option}
                className='flex items-center gap-3 cursor-pointer'
              >
                <input
                  type='radio'
                  name='inquiry_type'
                  value={option}
                  checked={selectedInquiry === option}
                  onChange={() => setSelectedInquiry(option)}
                  required
                  className='w-4 h-4 accent-[#E0130B]'
                />
                <span className='text-sm md:text-base text-[#2F2F2F]'>
                  {option}
                </span>
              </label>
            ))}
            <label className='flex items-center gap-3 cursor-pointer'>
              <input
                type='radio'
                name='inquiry_type'
                value='other'
                checked={selectedInquiry === 'other'}
                onChange={() => setSelectedInquiry('other')}
                className='w-4 h-4 accent-[#E0130B]'
              />
              <span className='text-sm md:text-base text-[#2F2F2F]'>
                その他:
              </span>
              {selectedInquiry === 'other' && (
                <input
                  type='text'
                  value={otherText}
                  onChange={e => setOtherText(e.target.value)}
                  required
                  className='flex-1 border-b border-gray-300 px-2 py-1 text-sm md:text-base outline-none focus:border-[#E0130B] transition-colors'
                />
              )}
            </label>
          </fieldset>

          {/* プライバシーポリシー同意 */}
          <label className='flex items-start gap-3 cursor-pointer'>
            <input
              type='checkbox'
              checked={agreed}
              onChange={e => setAgreed(e.target.checked)}
              required
              className='w-4 h-4 mt-1 accent-[#E0130B]'
            />
            <span className='text-sm md:text-base text-[#2F2F2F]'>
              本コンソーシアムの
              <span className='font-bold'>
                サイトポリシー＆プライバシーポリシー
              </span>
              について同意します
              <span className='text-[#E0130B]'>*</span>
            </span>
          </label>

          {/* 送信ボタン */}
          <button
            type='submit'
            disabled={isSubmitting || !agreed}
            className='mt-4 bg-[#E0130B] text-white font-bold text-base md:text-lg py-3 px-8 rounded-full mx-auto hover:bg-[#c01009] disabled:opacity-50 disabled:cursor-not-allowed transition-colors'
          >
            {isSubmitting ? '送信中...' : '送信'}
          </button>

          {/* 結果メッセージ */}
          {result === 'success' && (
            <p className='text-green-600 text-center text-sm font-semibold'>
              お問合せを送信しました。ありがとうございます。
            </p>
          )}
          {result === 'error' && (
            <p className='text-[#E0130B] text-center text-sm font-semibold'>
              送信に失敗しました。もう一度お試しください。
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
