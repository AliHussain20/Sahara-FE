// import React, { useEffect, useState } from 'react';
// import api from '../services/api';
// import Hero from '../components/Hero';
// import AboutSection from '../components/AboutSection';
// import ServicesSection from '../components/ServicesSection';
// import AppealsSection from '../components/AppealsSection';
// import StatsSection from '../components/StatsSection';
// import WaysToDonate from '../components/WaysToDonate';
// import VolunteersSection from '../components/VolunteersSection';
// import GallerySection from '../components/GallerySection';

// const Home = () => {
//     const [appeals, setAppeals] = useState([]);

//     useEffect(() => {
//         api.get('/appeals')
//             .then(res => setAppeals(res.data))
//             .catch(err => console.error(err));
//     }, []);

//     return (
//                     <div className="pt-[112px]">
//                         <Hero />

//                    <AboutSection />
//                    <ServicesSection />
//                     <AppealsSection />
//                     <StatsSection />
//                     <WaysToDonate />
//                     <VolunteersSection />
// <GallerySection />
                
//                 <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Our Appeals</h2>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                     {appeals.map(appeal => (
//                         <div key={appeal.id} className="bg-white rounded-lg shadow-md overflow-hidden">
//                             <div className="p-6">
//                                 <h3 className="text-xl font-bold text-gray-800 mb-2">{appeal.title}</h3>
//                                 <p className="text-gray-600 text-sm mb-4">{appeal.description}</p>
//                                 {/* Progress Bar */}
//                                 <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
//                                     <div
//                                         className="bg-blue-950 h-2 rounded-full"
//                                         style={{ width: `${Math.min((appeal.raised_amount / appeal.goal_amount) * 100, 100)}%` }}
//                                     />
//                                 </div>
//                                 <div className="flex justify-between text-xs text-gray-500 mb-4">
//                                     <span>Raised: PKR {Number(appeal.raised_amount).toLocaleString()}</span>
//                                     <span>Goal: PKR {Number(appeal.goal_amount).toLocaleString()}</span>
//                                 </div>
//                                 <button className="w-full bg-blue-950 text-white py-2 rounded hover:bg-blue-800 font-semibold">
//                                     Donate Now
//                                 </button>
//                             </div>
//                         </div>
//                     ))}
//                 </div>
        
//         </div>
//     );
// };

// export default Home;



import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import AppealsSection from '../components/AppealsSection';
import StatsSection from '../components/StatsSection';
import WaysToDonate from '../components/WaysToDonate';
import VolunteersSection from '../components/VolunteersSection';
import GallerySection from '../components/GallerySection';

const Home = () => {
    return (
        <div className="pt-[112px]">
            <Hero />
            <AboutSection />
            <ServicesSection />
            <AppealsSection />
            <StatsSection />
            <WaysToDonate />
            <VolunteersSection />
            <GallerySection />
        </div>
    );
};

export default Home;    