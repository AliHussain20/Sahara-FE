
// import React, { useEffect, useState } from 'react';
// import api from '../services/api';
// import { STORAGE_URL } from '../services/config';
// import Hero from '../components/Hero';
// import AboutSection from '../components/AboutSection';
// import ServicesSection from '../components/ServicesSection';
// import AppealsSection from '../components/AppealsSection';
// import StatsSection from '../components/StatsSection';
// import WaysToDonate from '../components/WaysToDonate';
// import VolunteersSection from '../components/VolunteersSection';
// import GallerySection from '../components/GallerySection';

// const Home = () => {
//     return (
//         <div className="pt-[112px]">
//             <Hero />
//             <AboutSection />
//             <ServicesSection />
//             <AppealsSection />
//             <StatsSection />
//             <WaysToDonate />
//             <VolunteersSection />
//             <GallerySection />
//         </div>
//     );
// };

// export default Home;    


import React from 'react';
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