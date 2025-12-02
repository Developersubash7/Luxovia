import React from 'react'
// import heroImg from '../../assets/rabbit-hero.webp'
import heroImg from '../../assets/hero.jpg'
import superstar from '../../assets/superstar.jpeg'
import { Link } from 'react-router-dom'
const Hero = () => {
    return (
        <section className='relative'>
            <img src={heroImg} className='w-full h-[250px] sm:h-[450px] md:h-[600px] lg:h-[750px] object-cover md:object-fill' alt="HeroImg" />
            <div className='absolute inset-1 bg-opacity-5 flex items-baseline-last justify-center  md:pb-20'>
                <div className='text-center text-white p-6'>
                    {/* <h1 className='text-4xl md:text-9xl font-bold tracking-tighter uppercase mb-4'> Vacation
                        <br /> Ready
                    </h1> */}
                    <p className='text-sm tracking-tighter md:text-xl mb-6'>
                        Explore our vacation-ready outfit with fast worldwide shippping.
                    </p>
                    <button
                        type="submit"
                        className="flex text-black justify-center gap-2 items-center mx-auto shadow-xl 
             text-sm sm:text-base md:text-lg 
             bg-gray-50 backdrop-blur-md 
             font-normal sm:font-medium lg:font-semibold
             isolation-auto border-gray-50
             before:absolute before:w-full before:transition-all before:duration-700 
             before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full 
             before:bg-emerald-500 before:-z-10 before:aspect-square 
             before:hover:scale-150 before:hover:duration-700
             relative z-10 
             px-3 py-2 sm:px-4 sm:py-2 md:px-6 md:py-3 
             overflow-hidden border-2 rounded-full group"
                    >
                        Shop Now
                        <svg
                            className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-9 lg:h-9
               justify-end group-hover:rotate-90 
               ease-linear duration-300 rounded-full border border-gray-700 
               group-hover:border-none p-1 sm:p-1.5 md:p-2 rotate-45"
                            viewBox="0 0 16 19"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
                                className="fill-gray-800 group-hover:fill-gray-800"
                            />
                        </svg>
                    </button>

                </div>
            </div>
        </section>
    )
}

export default Hero
