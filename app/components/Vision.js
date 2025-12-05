// import React from 'react'

// function Vision() {
//   return (
//     <div>
      
//     </div>
//   )
// }

// export default Vision






import { Target, Globe, HandHeart, Star } from 'lucide-react'

export default function Vision() {
  const visionPoints = [
    {
      icon: <Target className="h-10 w-10" />,
      title: "Our Mission",
      description: "To create meaningful, lifelong partnerships rooted in Hindu traditions while embracing modern values"
    },
    {
      icon: <Globe className="h-10 w-10" />,
      title: "Global Reach",
      description: "Connecting Hindu families across the world while maintaining cultural authenticity"
    },
    {
      icon: <HandHeart className="h-10 w-10" />,
      title: "Our Values",
      description: "Trust, respect, tradition, and innovation guide everything we do"
    },
    {
      icon: <Star className="h-10 w-10" />,
      title: "Excellence",
      description: "Delivering exceptional service and successful matches for every family"
    }
  ]

  return (
    <section className="py-16 px-4 bg-gradient-to-r from-red-50 to-amber-50">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our Vision & Mission
          </h2>
          <div className="w-24 h-1 bg-red-700 mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Creating happy families by preserving traditions while embracing the future
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Vision Statement */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-red-700 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                To be the most trusted platform for Hindu matrimony worldwide, where technology meets tradition to create lifelong partnerships. We envision a world where every Hindu individual finds a compatible life partner who shares their values, dreams, and cultural heritage.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h3 className="text-2xl font-bold text-red-700 mb-4">
                Complete Wedding Solutions
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                From matchmaking to wedding planning, we provide end-to-end solutions. Our services include venue booking, catering, decoration, photography, priest services, and all traditional rituals - making your wedding journey seamless and memorable.
              </p>
            </div>
          </div>

          {/* Vision Points */}
          <div className="space-y-6">
            {visionPoints.map((point, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-red-100 p-3 rounded-lg text-red-700">
                    {point.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-800 mb-2">
                      {point.title}
                    </h4>
                    <p className="text-gray-600">
                      {point.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <div className="text-3xl font-bold text-red-700 mb-2">99.7%</div>
            <div className="text-gray-600">Profile Accuracy</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <div className="text-3xl font-bold text-red-700 mb-2">150+</div>
            <div className="text-gray-600">Cities Covered</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <div className="text-3xl font-bold text-red-700 mb-2">15+</div>
            <div className="text-gray-600">Years Experience</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-md">
            <div className="text-3xl font-bold text-red-700 mb-2">4.9/5</div>
            <div className="text-gray-600">User Rating</div>
          </div>
        </div>
      </div>
    </section>
  )
}