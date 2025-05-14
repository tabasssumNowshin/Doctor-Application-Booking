import { createBrowserRouter } from 'react-router';

import Home from '../pages/Home.jsx';
import Mainlayout from '../layout/Mainlayout.jsx';
import Error from '../pages/Error.jsx';
import Blogs from '../pages/Blogs.jsx';
import Mybooking from '../pages/Mybooking.jsx';
import Doctordetailes from '../pages/Doctordetailes.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    Component: Mainlayout,
    errorElement:<Error/>,
    children:[
        {
            path:'/',
            element: <Home/>,
            hydrateFallbackElement: <p>Loading, please wait....</p>,
            loader: ()=> fetch('doctor.json'),
        },
        {
        path: "/blogs",
        Component:Blogs,
        

        },
        {
            path: "/mybooking",
            element:<Mybooking/>
        },
        {
            path: "/doctordetails",
            element:<Doctordetailes/>
        },
        {
            path: "/error",
            element:<Error/>
        },

    ]
  },
  
]);
export default router;