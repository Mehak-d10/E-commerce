
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {

    const [isOpen, setIsOpen] = useState(false)

    return (
        <div>
            <nav className="bg-neutral-primary fixed w-full z-20 top-0 start-0 border-b border-default">

                <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

                    <Link to="/" className="flex items-center space-x-3">
                        <img
                            src="https://flowbite.com/docs/images/logo.svg"
                            className="h-7"
                            alt="Flowbite Logo"
                        />

                        <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">
                            Flowbite
                        </span>
                    </Link>

                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        type="button"
                        className="inline-flex items-center p-2 w-10 h-10 justify-center md:hidden"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeWidth="2"
                                d="M5 7h14M5 12h14M5 17h14"
                            />
                        </svg>
                    </button>

                    <div className={`${isOpen ? 'block' : 'hidden'} w-full md:block md:w-auto`}>

                        <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 md:flex-row md:space-x-8 md:mt-0">

                            <li>
                                <Link to="/" onClick={() => setIsOpen(false)}>
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link to="/about" onClick={() => setIsOpen(false)}>
                                    About
                                </Link>
                            </li>

                            <li>
                                <a href="#">Services</a>
                            </li>

                            <li>
                                <a href="#">Pricing</a>
                            </li>

                            <li>
                                <a href="#">Contact</a>
                            </li>

                        </ul>
                    </div>
                </div>
            </nav>
        </div>
    )
}
