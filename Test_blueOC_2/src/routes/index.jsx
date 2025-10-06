import LayoutDefault from '../layouts/Layoutdefaul'
import Home from '../pages/Home'
import Test1 from '../pages/test1'
import Test2 from '../pages/test2'
import Test3 from '../pages/Test3'

export const router = [
    {
        path: "/",
        element: <LayoutDefault/>,
        children: [
            { path: "/", element: <Home/> },
            { path: "/test1", element: <Test1/>},
            { path: "/test2", element: <Test2/> },
            { path: "/test3", element: <Test3/> },
        ]
    }
]
