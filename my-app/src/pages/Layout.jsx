import { useState } from "react";
import { Outlet, NavLink, Link } from "react-router";

export default function Layout({ isSignIn, user }){
    const [toggle, setToggle] = useState(false);

    return(
        <div className="w-dvw h-screen flex flex-col items-center overflow-x-hidden">
            <header className="max-sm:px-4 w-full px-20 py-4 bg-neutral-700">
                <nav className="w-full flex flex-row justify-between
                 items-center">
                    <div  className=" flex items-center">
                        <img 
                            src="https://cdn-icons-png.flaticon.com/512/4697/4697260.png" 
                            alt="toDoList"
                            width={60}
                            height={60} 
                        />
                        <h1 className="font-bold text-xl">To Do List</h1>
                    </div>
                    <ul className="max-md:hidden flex justify-end gap-3">
                        <li className="font-bold">
                            <NavLink to='home'> 
                                首頁
                            </NavLink>
                        </li>
                        <li className="font-bold">
                            <NavLink to='mission'>
                                任務清單
                            </NavLink>
                        </li>
                        <li className="font-bold">
                            <NavLink to={isSignIn? 'user': 'signIn'}>
                                {isSignIn? '使用者': '登入'}
                            </NavLink>
                        </li>
                    </ul>
                    <div className="md:hidden inline-block">
                        <button 
                            className="px-1.5 border-2 rounded-md border-gray-500 inline-flex w-full justify-center text-sm font-semibold text-white hover:bg-white/20"
                            onClick={()=>{
                                setToggle(!toggle);
                            }}
                        >
                            ≡
                        </button>
                        <menu className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-gray-800 outline-1 -outline-offset-1 outline-white/10 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"> 
                            <div className={toggle? '': 'hidden'}>
                                <NavLink to='home' className='block px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white hover:outline-hidden'>首頁</NavLink>
                                <NavLink to='mission' className='block px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white hover:outline-hidden'>任務清單</NavLink>
                                {/* 更改登入後的反應 */}
                                <NavLink to={isSignIn? `${isSignIn}`: 'signIn'} className='block px-4 py-2 text-sm text-gray-300 hover:bg-white/5 hover:text-white hover:outline-hidden'>{isSignIn? '使用者': '登入'}</NavLink>
                            </div>
                        </menu>
                    </div>
                </nav>
            </header>
            <main className="w-full">
                <Outlet/>
            </main>
            <footer className="bg-neutral-700 w-full flex flex-col items-center">
                <h2 className="font-bold text-lg">聯絡我</h2>
                <div>
                    <div>E-mail: a770885544@gmail.com</div>
                    <div>LinkedIn: <Link target="_blank" to='https://www.linkedin.com/feed/'>小歐</Link></div>
                </div>
            </footer>
        </div>
    );
}