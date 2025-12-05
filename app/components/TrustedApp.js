// import React from 'react'

// function TrustedApp() {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default TrustedApp







'use client'

import { useState } from 'react'
import { Smartphone, Download, Shield, Award, CheckCircle } from 'lucide-react'

export default function TrustedApp() {
  const [activeTab, setActiveTab] = useState('features')

  const features = [
    "Verified Profiles Only",
    "Secure Chat & Calling",
    "Horoscope Matching",
    "Instant Notifications",
    "Offline Access",
    "24/7 Support"
  ]

  const reviews = [
    {
      name: "Priya Sharma",
      text: "Found my perfect match within 2 months! The app made it so easy to connect."
    },
    {
      name: "Raj Patel",
      text: "Excellent security features. Felt safe sharing family details."
    },
    {
      name: "Anjali Reddy",
      text: "The horoscope matching feature is incredibly accurate. Highly recommended!"
    }
  ]

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full mb-4">
            <Shield className="h-5 w-5" />
            <span className="font-semibold">Trusted App</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Download Our Trusted App
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience seamless matchmaking on the go with our secure and user-friendly mobile application
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Phone Mockup */}
          <div className="relative flex justify-center">
            <div className="relative w-72 h-[500px]">
              {/* Phone Frame */}
              <div className="absolute inset-0 bg-gradient-to-b from-red-700 to-red-900 rounded-[40px] shadow-2xl">
                {/* Phone Screen */}
                <div className="absolute top-4 left-4 right-4 bottom-4 bg-white rounded-[30px] overflow-hidden">
                  {/* Screen Content */}
                  <div className="h-full flex flex-col">
                    {/* Header */}
                    <div className="bg-red-700 text-white p-4">
                      <div className="flex items-center gap-2">
                        <HeartIcon />
                        <span className="font-bold">Hindu Matrimony</span>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 p-4">
                      <div className="text-center mb-6">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <HeartIcon className="text-red-700" />
                        </div>
                        <h3 className="font-bold text-lg">Welcome Back!</h3>
                        <p className="text-gray-600 text-sm">Find your perfect match</p>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="bg-gray-100 rounded-lg p-3">
                          <div className="text-sm text-gray-500">New Matches</div>
                          <div className="font-bold">12+</div>
                        </div>
                        <div className="bg-red-50 rounded-lg p-3">
                          <div className="text-sm text-red-600">Messages</div>
                          <div className="font-bold text-red-700">5 Unread</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Power Button */}
              <div className="absolute top-32 -right-2 w-1 h-12 bg-gray-300 rounded"></div>
            </div>
          </div>

          {/* Right Side - App Info */}
          <div className="space-y-8">
            {/* Tabs */}
            <div className="flex border-b border-gray-200">
              <button
                className={`px-4 py-3 font-medium ${
                  activeTab === 'features'
                    ? 'text-red-700 border-b-2 border-red-700'
                    : 'text-gray-600'
                }`}
                onClick={() => setActiveTab('features')}
              >
                Features
              </button>
              <button
                className={`px-4 py-3 font-medium ${
                  activeTab === 'reviews'
                    ? 'text-red-700 border-b-2 border-red-700'
                    : 'text-gray-600'
                }`}
                onClick={() => setActiveTab('reviews')}
              >
                Reviews
              </button>
              <button
                className={`px-4 py-3 font-medium ${
                  activeTab === 'security'
                    ? 'text-red-700 border-b-2 border-red-700'
                    : 'text-gray-600'
                }`}
                onClick={() => setActiveTab('security')}
              >
                Security
              </button>
            </div>

            {/* Tab Content */}
            <div className="min-h-[200px]">
              {activeTab === 'features' && (
                <div className="grid grid-cols-2 gap-4">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  {reviews.map((review, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg shadow border">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                          <span className="text-red-700 font-bold text-sm">
                            {review.name.charAt(0)}
                          </span>
                        </div>
                        <span className="font-semibold">{review.name}</span>
                      </div>
                      <p className="text-gray-600 text-sm">{review.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'security' && (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Shield className="h-6 w-6 text-red-700 mt-1" />
                    <div>
                      <h4 className="font-bold text-lg mb-1">Bank-Level Security</h4>
                      <p className="text-gray-600">Your data is protected with 256-bit encryption</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Award className="h-6 w-6 text-red-700 mt-1" />
                    <div>
                      <h4 className="font-bold text-lg mb-1">Verified Profiles</h4>
                      <p className="text-gray-600">Every profile undergoes strict verification</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Download Buttons */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-gray-800">Download Now</h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center gap-3 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition">
                  <Smartphone className="h-5 w-5" />
                  <div className="text-left">
                    <div className="text-xs">Get it on</div>
                    <div className="font-bold">Google Play</div>
                  </div>
                </button>
                <button className="flex items-center justify-center gap-3 bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition">
                  <Smartphone className="h-5 w-5" />
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="font-bold">App Store</div>
                  </div>
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-700">4.8★</div>
                <div className="text-sm text-gray-600">App Store</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-700">4.9★</div>
                <div className="text-sm text-gray-600">Play Store</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-700">5M+</div>
                <div className="text-sm text-gray-600">Downloads</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function HeartIcon({ className = "h-6 w-6" }) {
  return (
    <svg 
      className={className} 
      fill="currentColor" 
      viewBox="0 0 24 24"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>
  )
}