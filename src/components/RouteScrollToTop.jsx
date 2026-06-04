// import { useEffect } from 'react';
// import { useLocation } from 'react-router-dom';

// const RouteScrollToTop = () => {
//     const { pathname } = useLocation();

//     useEffect(() => {
//         window.scrollTo(0, 0);
//     }, [pathname]);

//     return null;
// };

// export default RouteScrollToTop;


import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const RouteScrollToTop = () => {
    const { pathname } = useLocation();
    const action = useNavigationType(); // This hooks tells us HOW the user got here

    useEffect(() => {
        // "POP" means a refresh, or the back/forward buttons.
        // We only scroll to top if it's a new link click ("PUSH" or "REPLACE")
        if (action !== "POP") {
            window.scrollTo(0, 0);
        }
    }, [pathname, action]);

    return null;
};

export default RouteScrollToTop;