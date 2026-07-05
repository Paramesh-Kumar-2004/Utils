import React from 'react';
import Sidebar from '../../Components/Sidebar';



const NotFound = () => {
    return (
        <div>
            <Sidebar />

            <div className='w-full bg-[#1B262C] min-h-[calc(100vh-64px)] font-extrabold text-xl flex justify-center items-center text-white'>
                Page Not Found
            </div>
        </div>
    );
};

export default React.memo(NotFound);