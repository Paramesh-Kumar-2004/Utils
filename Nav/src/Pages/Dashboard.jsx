import React from 'react'
import Sidebar from '../Components/Sidebar'



const Dashboard = () => {
    return (
        <>
            <Sidebar />
            <div className='w-full bg-[#1B262C] min-h-[calc(100vh-64px)] font-extrabold text-xl flex justify-center items-center text-white'>
                Dashboard
            </div>
        </>
    )
}


export default Dashboard