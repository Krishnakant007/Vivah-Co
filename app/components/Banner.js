
// // 'use client'

// // import { useState } from 'react'
// // import { Search } from 'lucide-react'

// // export default function Banner() {
// //   const [searchTerm, setSearchTerm] = useState('')

// //   return (
// //     <div className="relative w-full h-[500px] md:h-[600px]">
// //       {/* Background Image */}
// //       <div
// //         className="absolute inset-0 bg-cover bg-center"
// //         style={{
// //           backgroundImage: 'url("https://i.pinimg.com/originals/bd/f9/52/bdf952fe521f1232076d029ec75890d0.jpg")',
// //         }}
// //       >
// //         {/* Overlay */}
// //         <div className="absolute inset-0 bg-black bg-opacity-50"></div>
// //       </div>

// //       {/* Content */}
// //       <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4">
// //         <h1 className="text-4xl md:text-6xl font-bold text-center mb-4">
// //           Find Your Perfect Hindu Life Partner
// //         </h1>
// //         <p className="text-xl md:text-2xl text-center mb-8 max-w-3xl">
// //           Trusted by millions of families for authentic matrimonial matches
// //         </p>

// //         {/* Search Bar */}
// //         <div className="w-full max-w-4xl mx-auto">
// //           <div className="bg-white rounded-lg p-2 flex flex-col md:flex-row gap-2">
// //             <div className="flex-1">
// //               <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
// //                 <Search className="text-gray-500 mr-3" />
// //                 <input
// //                   type="text"
// //                   placeholder="Search by profession, location, community..."
// //                   className="bg-transparent w-full focus:outline-none text-gray-800"
// //                   value={searchTerm}
// //                   onChange={(e) => setSearchTerm(e.target.value)}
// //                 />
// //               </div>
// //             </div>
// //             <div className="flex gap-2">
// //               <select className="bg-gray-100 rounded-lg px-4 py-3 text-gray-800 focus:outline-none flex-1">
// //                 <option>Age</option>
// //                 <option>18-25</option>
// //                 <option>26-30</option>
// //                 <option>31-35</option>
// //                 <option>36+</option>
// //               </select>
// //               <button className="bg-red-700 hover:bg-red-800 text-white px-8 py-3 rounded-lg font-semibold transition">
// //                 Search
// //               </button>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Stats */}
// //         <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 text-center">
// //           <div>
// //             <div className="text-3xl md:text-4xl font-bold">500K+</div>
// //             <div className="text-sm md:text-base">Active Profiles</div>
// //           </div>
// //           <div>
// //             <div className="text-3xl md:text-4xl font-bold">100K+</div>
// //             <div className="text-sm md:text-base">Success Stories</div>
// //           </div>
// //           <div>
// //             <div className="text-3xl md:text-4xl font-bold">150+</div>
// //             <div className="text-sm md:text-base">Communities</div>
// //           </div>
// //           <div>
// //             <div className="text-3xl md:text-4xl font-bold">24/7</div>
// //             <div className="text-sm md:text-base">Support</div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   )
// // }




// 'use client'

// import { useState } from 'react'
// import { Search } from 'lucide-react'
// import Image from 'next/image'

// export default function Banner() {
//   const [searchTerm, setSearchTerm] = useState('')

//   return (
//     <div className="relative w-full h-[500px] md:h-[600px]">
//       {/* Background Image from public folder */}
//       <div className="absolute inset-0">
//         <Image
//           src="/Banner.jpg"
//           alt="Hindu Matrimony Banner"
//           fill
//           priority
//           className="object-cover"
//           sizes="100vw"
//         />
//         {/* Overlay */}
//         <div className="absolute inset-0 bg-black bg-opacity-50"></div>
//       </div>

//       {/* Content */}
//       <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4">
//         <h1 className="text-4xl md:text-6xl font-bold text-center mb-4">
//           Find Your Perfect Hindu Life Partner
//         </h1>
//         <p className="text-xl md:text-2xl text-center mb-8 max-w-3xl">
//           Trusted by millions of families for authentic matrimonial matches
//         </p>

//         {/* Search Bar */}
//         <div className="w-full max-w-4xl mx-auto">
//           <div className="bg-white rounded-lg p-2 flex flex-col md:flex-row gap-2">
//             <div className="flex-1">
//               <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
//                 <Search className="text-gray-500 mr-3" />
//                 <input
//                   type="text"
//                   placeholder="Search by profession, location, community..."
//                   className="bg-transparent w-full focus:outline-none text-gray-800"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//               </div>
//             </div>
//             <div className="flex gap-2">
//               <select className="bg-gray-100 rounded-lg px-4 py-3 text-gray-800 focus:outline-none flex-1">
//                 <option>Age</option>
//                 <option>18-25</option>
//                 <option>26-30</option>
//                 <option>31-35</option>
//                 <option>36+</option>
//               </select>
//               <button className="bg-red-700 hover:bg-red-800 text-white px-8 py-3 rounded-lg font-semibold transition">
//                 Search
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Stats */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 text-center">
//           <div>
//             <div className="text-3xl md:text-4xl font-bold">500K+</div>
//             <div className="text-sm md:text-base">Active Profiles</div>
//           </div>
//           <div>
//             <div className="text-3xl md:text-4xl font-bold">100K+</div>
//             <div className="text-sm md:text-base">Success Stories</div>
//           </div>
//           <div>
//             <div className="text-3xl md:text-4xl font-bold">150+</div>
//             <div className="text-sm md:text-base">Communities</div>
//           </div>
//           <div>
//             <div className="text-3xl md:text-4xl font-bold">24/7</div>
//             <div className="text-sm md:text-base">Support</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }











// 'use client'

// import { useState } from 'react'
// import { Search } from 'lucide-react'
// import Image from 'next/image'

// export default function Banner() {
//   const [searchTerm, setSearchTerm] = useState('')

//   return (
//     <div className="relative w-full" style={{ height: '600px' }}>
//       {/* Background Image with inline styles to ensure it displays */}
//       <div
//         className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//         style={{
//           backgroundImage: 'url("/banner.jpg")',
//           backgroundSize: 'cover',
//           backgroundPosition: 'center',
//           backgroundRepeat: 'no-repeat',
//           width: '100%',
//           height: '100%'
//         }}
//       >
//         {/* Dark overlay */}
//         <div
//           className="absolute inset-0 bg-black"
//           style={{ opacity: 0.4 }}
//         ></div>
//       </div>

//       {/* Content */}
//       <div
//         className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4"
//         style={{
//           position: 'relative',
//           zIndex: 10,
//           height: '100%',
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//           justifyContent: 'center',
//           color: 'white',
//           padding: '0 1rem'
//         }}
//       >
//         <h1 className="text-4xl md:text-6xl font-bold text-center mb-4">
//           Find Your Perfect Hindu Life Partner
//         </h1>
//         <p className="text-xl md:text-2xl text-center mb-8 max-w-3xl">
//           Trusted by millions of families for authentic matrimonial matches
//         </p>

//         {/* Search Bar */}
//         <div className="w-full" style={{ maxWidth: '64rem', margin: '0 auto' }}>
//           <div
//             className="bg-white rounded-lg p-2 flex flex-col md:flex-row gap-2"
//             style={{
//               backgroundColor: 'white',
//               borderRadius: 'var(--radius-lg)',
//               padding: '0.5rem',
//               display: 'flex',
//               flexDirection: 'column',
//               gap: '0.5rem'
//             }}
//           >
//             <div className="flex-1">
//               <div
//                 className="flex items-center bg-gray-100 rounded-lg px-4 py-3"
//                 style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   backgroundColor: 'var(--gray-100)',
//                   borderRadius: 'var(--radius-lg)',
//                   padding: '0.75rem 1rem'
//                 }}
//               >
//                 <Search className="text-gray-500 mr-3" style={{ color: 'var(--gray-500)', marginRight: '0.75rem' }} />
//                 <input
//                   type="text"
//                   placeholder="Search by profession, location, community..."
//                   className="bg-transparent w-full focus:outline-none text-gray-800"
//                   style={{
//                     background: 'transparent',
//                     width: '100%',
//                     border: 'none',
//                     outline: 'none',
//                     color: 'var(--gray-800)'
//                   }}
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//               </div>
//             </div>
//             <div className="flex gap-2">
//               <select
//                 className="bg-gray-100 rounded-lg px-4 py-3 text-gray-800 focus:outline-none flex-1"
//                 style={{
//                   backgroundColor: 'var(--gray-100)',
//                   borderRadius: 'var(--radius-lg)',
//                   padding: '0.75rem 1rem',
//                   color: 'var(--gray-800)',
//                   border: 'none',
//                   outline: 'none',
//                   flex: 1
//                 }}
//               >
//                 <option>Age</option>
//                 <option>18-25</option>
//                 <option>26-30</option>
//                 <option>31-35</option>
//                 <option>36+</option>
//               </select>
//               <button
//                 className="bg-red-700 hover:bg-red-800 text-white px-8 py-3 rounded-lg font-semibold transition"
//                 style={{
//                   backgroundColor: 'var(--primary-color)',
//                   color: 'white',
//                   padding: '0.75rem 2rem',
//                   borderRadius: 'var(--radius-lg)',
//                   fontWeight: 600,
//                   border: 'none',
//                   cursor: 'pointer'
//                 }}
//               >
//                 Search
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Stats */}
//         <div
//           className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 text-center"
//           style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(2, 1fr)',
//             gap: '1.5rem',
//             marginTop: '3rem',
//             textAlign: 'center'
//           }}
//         >
//           <div>
//             <div className="text-3xl md:text-4xl font-bold">500K+</div>
//             <div className="text-sm md:text-base">Active Profiles</div>
//           </div>
//           <div>
//             <div className="text-3xl md:text-4xl font-bold">100K+</div>
//             <div className="text-sm md:text-base">Success Stories</div>
//           </div>
//           <div>
//             <div className="text-3xl md:text-4xl font-bold">150+</div>
//             <div className="text-sm md:text-base">Communities</div>
//           </div>
//           <div>
//             <div className="text-3xl md:text-4xl font-bold">24/7</div>
//             <div className="text-sm md:text-base">Support</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }










'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'

export default function Banner() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="relative w-full" style={{ height: '600px' }}>
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/banner.jpg")',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black" style={{ opacity: '0.4' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-4">
          Find Your Perfect Hindu Life Partner
        </h1>
        <p className="text-xl md:text-2xl text-center mb-8 max-w-3xl">
          Trusted by millions of families for authentic matrimonial matches
        </p>

        {/* Search Bar */}
        <div className="w-full max-w-4xl mx-auto">
          <div className="bg-white rounded-lg p-2 flex flex-col md:flex-row gap-2">
            <div className="flex-1">
              <div className="flex items-center bg-gray-100 rounded-lg px-4 py-3">
                <Search className="text-gray-500 mr-3" />
                <input
                  type="text"
                  placeholder="Search by profession, location, community..."
                  className="bg-transparent w-full focus:outline-none text-gray-800"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select className="bg-gray-100 rounded-lg px-4 py-3 text-gray-800 focus:outline-none flex-1">
                <option>Age</option>
                <option>18-25</option>
                <option>26-30</option>
                <option>31-35</option>
                <option>36+</option>
              </select>
              <button className="bg-red-700 hover:bg-red-800 text-white px-8 py-3 rounded-lg font-semibold transition">
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 text-center">
          <div>
            <div className="text-3xl md:text-4xl font-bold">500K+</div>
            <div className="text-sm md:text-base">Active Profiles</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold">100K+</div>
            <div className="text-sm md:text-base">Success Stories</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold">150+</div>
            <div className="text-sm md:text-base">Communities</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold">24/7</div>
            <div className="text-sm md:text-base">Support</div>
          </div>
        </div>
      </div>
    </div>
  )
}