import { createBrowserRouter } from 'react-router';

import Home from '../pages/Home.jsx';
import Mainlayout from '../layout/Mainlayout.jsx';
import Error from '../pages/Error.jsx';
import Blogs from '../pages/Blogs.jsx';
import Mybooking from '../pages/Mybooking.jsx';
import Doctordetailes from '../pages/Doctordetailes.jsx';
import Nodoctor from '../Component/Nodoctor.jsx';
import Spinnerloader from '../Component/Spinnerloader.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    Component: Mainlayout,
    errorElement: <Error/>,
    children:[
        {
            path:'/',
            element: <Home/>,
            hydrateFallbackElement: <Spinnerloader/>,
            loader: ()=> fetch('../doctor.json'),
        },
        
        {
                path: "blogs",
                Component: Blogs,
                hydrateFallbackElement: <Spinnerloader/>,
                loader: () => fetch('../blogs.json'),
        },
        

       
        {
            path: "/mybooking",
            element:<Mybooking/>
        },
       
        {
        path: '/doctordetails/:id',
        errorElement:<Nodoctor/>,
        element: <Doctordetailes />,
        hydrateFallbackElement: <Spinnerloader/>,
        loader: () => fetch('../doctor.json'),
      },
          
        

    ]
  },
  
]);
export default router;