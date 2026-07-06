import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Loader from './Components/Loader'



// ⚡ Lazy loaded — each page is a separate chunk, not bundled at startup
const Home = lazy(() => import('./Pages/Home'))
const Dashboard = lazy(() => import('./Pages/Dashboard'))
const Profile = lazy(() => import('./Pages/Profile'))

const One = lazy(() => import('./Pages/One'))
const Two = lazy(() => import('./Pages/Two'))
const Three = lazy(() => import('./Pages/Three'))
const Four = lazy(() => import('./Pages/Four'))
const Five = lazy(() => import('./Pages/Five'))
const Six = lazy(() => import('./Pages/Six'))

const NotFound = lazy(() => import('./Pages/NotFound'))


const App = () => {
    return (

        <BrowserRouter>
            {/* ⚡ Suspense required for lazy — shows Loader while chunk downloads */}
            <Suspense fallback={
                <div className='bg-[#1B262C] text-white min-h-screen font-[Poppins,sans-serif] w-full'>
                    <Loader />
                </div>
            }>

                <Routes>

                    <Route path='/' element={<Home />} />
                    <Route path='/dashboard' element={<Dashboard />} />
                    <Route path='/profile' element={<Profile />} />

                    <Route path='/one' element={<One />} />
                    <Route path='/two' element={<Two />} />
                    <Route path='/three' element={<Three />} />
                    <Route path='/four' element={<Four />} />
                    <Route path='/five' element={<Five />} />
                    <Route path='/six' element={<Six />} />

                    <Route path="*" element={<NotFound />} />

                </Routes>


            </Suspense>

        </BrowserRouter>

    )
}

export default App