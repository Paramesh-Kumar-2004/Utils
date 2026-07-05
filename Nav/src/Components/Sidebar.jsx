import React, { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'



const Sidebar = () => {

    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)
    const [group1Open, setGroup1Open] = useState(false)
    const [group2Open, setGroup2Open] = useState(false)
    const [oneDesktopOpen, setOneDesktopOpen] = useState(false)
    const [twoDesktopOpen, setTwoDesktopOpen] = useState(false)


    const goDashboard = useCallback(() => { navigate("/dashboard"); setMenuOpen(false) }, [navigate])
    const goHome = useCallback(() => { navigate("/"); setMenuOpen(false) }, [navigate])

    const goOne = useCallback(() => { navigate("/one"); setMenuOpen(false) }, [navigate])
    const goTwo = useCallback(() => { navigate("/two"); setMenuOpen(false) }, [navigate])
    const goThree = useCallback(() => { navigate("/three"); setMenuOpen(false) }, [navigate])
    
    const goFour = useCallback(() => { navigate("/four"); setMenuOpen(false) }, [navigate])
    const goFive = useCallback(() => { navigate("/five"); setMenuOpen(false) }, [navigate])
    const goSix = useCallback(() => { navigate("/six"); setMenuOpen(false) }, [navigate])

    const goProfile = useCallback(() => { navigate("/profile"); setMenuOpen(false) }, [navigate])


    return (
        <nav className="bg-[#06344d] sticky top-0 z-50 text-white w-full">

            {/* ── Desktop layout (600px and above) ── */}
            <div className="hidden min-[600px]:flex min-h-16 gap-3 flex-wrap justify-around items-center px-0">

                {/* <div
                    onClick={goHome}
                    className="flex items-center gap-2 cursor-pointer hover:scale-105 transition-all duration-300"
                >
                    <img
                        src="https://cdn-icons-png.flaticon.com/512/5968/5968705.png"
                        alt="Logo"
                        className="w-8 h-8"
                    />
                    <span className="text-xl font-extrabold">VP</span>
                </div> */}

                <div>
                    <img
                        // src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                        // src="https://picsum.photos/200/300"
                        src="https://picsum.photos/200"
                        alt="VP Logo"
                        className="w-10 h-10 mx-auto cursor-pointer hover:scale-110 rounded-full transition-all duration-300"
                        onClick={goHome}
                    />
                </div>



                <div
                    onClick={goDashboard}
                    className='font-semibold text-lg cursor-pointer hover:scale-110 duration-300 transition-all'
                >
                    Dashboard
                </div>


                {/* Tournament desktop dropdown — click based */}
                <div className='relative inline-flex items-center'>
                    <button
                        onClick={() => { setOneDesktopOpen(prev => !prev); setTwoDesktopOpen(false) }}
                        className='font-semibold text-lg cursor-pointer hover:scale-105 duration-300 transition-all'
                    >
                        Group 1
                    </button>
                    {oneDesktopOpen && (
                        <div className='absolute left-1/2 -translate-x-1/2 top-full flex items-center flex-col gap-2 bg-sky-900 border-2 border-sky-950 p-4 rounded-md min-w-[220px] max-w-[90vw] z-50'>

                            <div
                                onClick={() => {
                                    goOne();
                                    setOneDesktopOpen(false)
                                }}
                                className='font-semibold text-lg cursor-pointer hover:scale-110 duration-300 transition-all'>
                                One
                            </div>

                            <div
                                onClick={() => {
                                    goTwo();
                                    setOneDesktopOpen(false)
                                }}
                                className={`font-semibold text-[16px] cursor-pointer hover:scale-105 duration-300 transition-all`}
                            >
                                Two
                            </div>

                            <div
                                onClick={() => {
                                    goThree();
                                    setOneDesktopOpen(false)
                                }}
                                className={`font-semibold text-[16px] cursor-pointer hover:scale-105 duration-300 transition-all`}
                            >
                                Three
                            </div>
                        </div>
                    )}
                </div>

                {/* Follow To Win desktop dropdown — click based */}
                <div className='relative inline-flex items-center'>
                    <button
                        onClick={() => { setTwoDesktopOpen(prev => !prev); setOneDesktopOpen(false) }}
                        className='font-semibold text-lg cursor-pointer hover:scale-105 duration-300 transition-all'
                    >
                        Group 2
                    </button>
                    {twoDesktopOpen && (
                        <div className='absolute left-1/2 -translate-x-1/2 top-full flex items-center flex-col gap-2 bg-sky-900 border-2 border-sky-950 p-4 rounded-md min-w-[220px] max-w-[90vw] z-50'>

                            <div
                                onClick={() => {
                                    goAllF2WTournaments();
                                    setTwoDesktopOpen(false)
                                }}
                                className='font-semibold text-lg cursor-pointer hover:scale-110 duration-300 transition-all'>
                                One
                            </div>

                            <div
                                onClick={() => {
                                    goAllF2WTournaments();
                                    setTwoDesktopOpen(false)
                                }}
                                className='font-semibold text-lg cursor-pointer hover:scale-110 duration-300 transition-all'>
                                Two
                            </div>

                            <div
                                onClick={() => {
                                    goAllF2WTournaments();
                                    setTwoDesktopOpen(false)
                                }}
                                className='font-semibold text-lg cursor-pointer hover:scale-110 duration-300 transition-all'>
                                Three
                            </div>

                        </div>
                    )}
                </div>

                <div onClick={goProfile} className='font-semibold text-lg cursor-pointer hover:scale-110 duration-300 transition-all'>
                    Profile
                </div>
            </div>

            {/* ── Mobile layout (below 600px) ── */}
            <div className="flex min-[600px]:hidden min-h-16 items-center justify-between px-4">
                <h1
                    className='text-center cursor-pointer text-xl font-extrabold hover:scale-110 duration-300 transition-all'
                    onClick={goHome}
                >
                    VP
                </h1>

                <button
                    onClick={() => setMenuOpen((prev) => !prev)}
                    className="flex flex-col justify-center items-center gap-1.5 w-8 h-8 focus:outline-none"
                    aria-label="Toggle menu"
                >
                    <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                    <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                    <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
                </button>
            </div>

            {/* Mobile drawer */}
            {menuOpen && (
                <div className="flex min-[600px]:hidden flex-col bg-[#06344d] border-t border-sky-900 pb-4 px-4 gap-1">


                    <div
                        onClick={goDashboard}
                        className='font-semibold text-lg cursor-pointer py-2 border-b border-sky-900'
                    >
                        Dashboard
                    </div>


                    <div>
                        <button
                            onClick={() => setGroup1Open((prev) => !prev)}
                            className='w-full text-left font-semibold text-lg cursor-pointer py-2 border-b border-sky-900 flex justify-between items-center'
                        >
                            Group 1
                            <span className={`transition-transform duration-300 ${group1Open ? 'rotate-180' : ''}`}>▾</span>
                        </button>
                        {group1Open && (
                            <div className='flex flex-col gap-2 pl-4 pt-2 pb-1'>
                                <div onClick={goOne} className='font-semibold text-[16px] cursor-pointer py-1'>One</div>

                                <div onClick={goTwo} className={`font-semibold text-[16px] cursor-pointer py-1`}>Two</div>

                                <div onClick={goThree} className='font-semibold text-[16px] cursor-pointer py-1'>Three</div>
                            </div>
                        )}
                    </div>

                    <div>
                        <button
                            onClick={() => setGroup2Open((prev) => !prev)}
                            className='w-full text-left font-semibold text-lg cursor-pointer py-2 border-b border-sky-900 flex justify-between items-center'
                        >
                            Follow To Win
                            <span className={`transition-transform duration-300 ${group2Open ? 'rotate-180' : ''}`}>▾</span>
                        </button>
                        {group2Open && (
                            <div className='flex flex-col gap-2 pl-4 pt-2 pb-1'>
                                {canViewDashboard && (
                                    <div onClick={goAllF2WTournaments} className='font-semibold text-[16px] cursor-pointer py-1'>All</div>
                                )}
                                {creatorAccess && (
                                    <div onClick={goTwoFTW} className={`font-semibold text-[16px] cursor-pointer py-1`}>Create</div>
                                )}
                                <div onClick={goFollowToWinMatches} className='font-semibold text-[16px] cursor-pointer py-1'>F2W Tournaments</div>
                                <div onClick={goF2WJoined} className={`font-semibold text-[16px] cursor-pointer py-1`}>Joined Tournaments</div>
                                {creatorAccess && (
                                    <div onClick={goF2WMyTournaments} className={`font-semibold text-[16px] cursor-pointer py-1`}>My Tournaments</div>
                                )}
                                <div onClick={HandleLogout} className={`font-semibold text-[16px] cursor-pointer py-1 ${isAuth && "hidden"}`}>Login</div>
                            </div>
                        )}
                    </div>

                    <div onClick={goProfile} className='font-semibold text-lg cursor-pointer py-2 border-b border-sky-900'>
                        Profile
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Sidebar