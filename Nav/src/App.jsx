import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Loader from './Components/Loader'



// ⚡ Lazy loaded — each page is a separate chunk, not bundled at startup
const Home = lazy(() => import('./Pages/Home'))
const Dashboard = lazy(() => import('./Pages/Dashboard'))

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

                    <Route path="*" element={<NotFound />} />

                </Routes>


            </Suspense>

        </BrowserRouter>

    )
}

export default App