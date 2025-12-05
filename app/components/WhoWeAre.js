// import React from 'react'

// function WhoWeAre() {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default WhoWeAre




// import { Heart, Shield, Users, Calendar } from 'lucide-react'

// export default function WhoWeAre() {
//   const features = [
//     {
//       icon: <Heart className="h-8 w-8" />,
//       title: "Authentic Matches",
//       description: "Verified profiles with detailed horoscope matching"
//     },
//     {
//       icon: <Shield className="h-8 w-8" />,
//       title: "Safe & Secure",
//       description: "Privacy-focused platform with verified identities"
//     },
//     {
//       icon: <Users className="h-8 w-8" />,
//       title: "Community Focused",
//       description: "Connect within your community and sub-community"
//     },
//     {
//       icon: <Calendar className="h-8 w-8" />,
//       title: "Complete Planning",
//       description: "End-to-end wedding planning solutions"
//     }
//   ]

//   return (
//     <section className="py-16 px-4 bg-gray-50">
//       <div className="container mx-auto">
//         {/* Title */}
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
//             Who We Are
//           </h2>
//           <div className="w-24 h-1 bg-red-700 mx-auto mb-6"></div>
//           <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
//             We are Hindu Matrimony - your trusted partner in finding the perfect life partner according to Hindu traditions and values.
//           </p>
//         </div>

//         {/* Main Content */}
//         <div className="grid md:grid-cols-2 gap-12 items-center">
//           {/* Left Side - Text */}
//           <div>
//             <div className="bg-white p-8 rounded-xl shadow-lg">
//               <h3 className="text-2xl font-bold text-red-700 mb-6">
//                 We Offer Complete Wedding Planning Solutions
//               </h3>
              
//               <div className="space-y-4 text-gray-700">
//                 <p className="text-lg">
//                   At Hindu Matrimony, we understand that marriage is not just a union of two individuals, but a sacred bond between two families. Our platform is designed to respect and uphold the rich traditions and cultural values of Hindu matrimony.
//                 </p>
                
//                 <p className="text-lg">
//                   We provide comprehensive solutions that go beyond matchmaking - from horoscope matching to wedding planning, venue selection, pandit services, and everything you need for a perfect Hindu wedding.
//                 </p>

//                 <ul className="space-y-3 mt-6">
//                   <li className="flex items-start">
//                     <div className="text-red-700 mr-3">✓</div>
//                     <span>Horoscope matching with expert astrologers</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="text-red-700 mr-3">✓</div>
//                     <span>Community-specific matchmaking</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="text-red-700 mr-3">✓</div>
//                     <span>Verified profiles with background checks</span>
//                   </li>
//                   <li className="flex items-start">
//                     <div className="text-red-700 mr-3">✓</div>
//                     <span>Complete wedding planning services</span>
//                   </li>
//                 </ul>
//               </div>
//             </div>
//           </div>

//           {/* Right Side - Features */}
//           <div className="grid grid-cols-2 gap-6">
//             {features.map((feature, index) => (
//               <div
//                 key={index}
//                 className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
//               >
//                 <div className="text-red-700 mb-4">
//                   {feature.icon}
//                 </div>
//                 <h4 className="text-lg font-semibold text-gray-800 mb-2">
//                   {feature.title}
//                 </h4>
//                 <p className="text-gray-600">
//                   {feature.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* CTA Section */}
//         <div className="mt-16 text-center">
//           <div className="inline-flex flex-col sm:flex-row gap-4">
//             <button className="bg-red-700 hover:bg-red-800 text-white px-8 py-3 rounded-lg font-semibold text-lg transition">
//               Start Your Journey
//             </button>
//             <button className="border-2 border-red-700 text-red-700 hover:bg-red-50 px-8 py-3 rounded-lg font-semibold text-lg transition">
//               View Success Stories
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   )
// }










import { Heart, Shield, Users, Calendar } from 'lucide-react'

export default function WhoWeAre() {
  const features = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Authentic Matches",
      description: "Verified profiles with detailed horoscope matching"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Safe & Secure",
      description: "Privacy-focused platform with verified identities"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community Focused",
      description: "Connect within your community and sub-community"
    },
    {
      icon: <Calendar className="h-8 w-8" />,
      title: "Complete Planning",
      description: "End-to-end wedding planning solutions"
    }
  ]

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Who We Are
          </h2>
          <div className="w-24 h-1 bg-red-700 mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            We are Hindu Matrimony - your trusted partner in finding the perfect life partner according to Hindu traditions and values.
          </p>
        </div>

        {/* Main Content */}
        <div className="md:grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side - Text */}
          <div>
            <div className="bg-white p-8 rounded-xl shadow-lg mb-8 md:mb-0">
              <h3 className="text-2xl font-bold text-red-700 mb-6">
                We Offer Complete Wedding Planning Solutions
              </h3>
              
              <div className="space-y-4 text-gray-700">
                <p className="text-lg">
                  At Hindu Matrimony, we understand that marriage is not just a union of two individuals, but a sacred bond between two families. Our platform is designed to respect and uphold the rich traditions and cultural values of Hindu matrimony.
                </p>
                
                <p className="text-lg">
                  We provide comprehensive solutions that go beyond matchmaking - from horoscope matching to wedding planning, venue selection, pandit services, and everything you need for a perfect Hindu wedding.
                </p>

                <ul className="space-y-3 mt-6">
                  <li className="flex items-start">
                    <div className="text-red-700 mr-3">✓</div>
                    <span>Horoscope matching with expert astrologers</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-red-700 mr-3">✓</div>
                    <span>Community-specific matchmaking</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-red-700 mr-3">✓</div>
                    <span>Verified profiles with background checks</span>
                  </li>
                  <li className="flex items-start">
                    <div className="text-red-700 mr-3">✓</div>
                    <span>Complete wedding planning services</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Side - Features */}
          <div className="grid grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100"
              >
                <div className="text-red-700 mb-4">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <button className="bg-red-700 hover:bg-red-800 text-white px-8 py-3 rounded-lg font-semibold text-lg transition">
              Start Your Journey
            </button>
            <button className="border-2 border-red-700 text-red-700 hover:bg-red-50 px-8 py-3 rounded-lg font-semibold text-lg transition">
              View Success Stories
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}