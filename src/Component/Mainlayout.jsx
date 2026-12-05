
import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from 'react-router-dom'
import Counter from './Counter'

function Mainlayout() {
    return (
        <div>
            <Navbar />
            <main className='pt-20 min-h-screen'>
                <Outlet />
                <Counter />
            </main>
            <Footer />
        </div>
    )
}
export default Mainlayout;
