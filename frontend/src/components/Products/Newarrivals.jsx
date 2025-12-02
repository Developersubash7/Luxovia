import React, { useEffect, useRef, useState } from 'react'
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import axios from "axios";
import { Link } from 'react-router-dom';

const Newarrivals = () => {
    const scroolRef = useRef(null);
    const [isDragging, setisDragging] = useState(false);
    const [startX, setstartX] = useState(0);
    const [scrollLeft, setscrollLeft] = useState(0);
    const [canscrollLeft, setcanscrollLeft] = useState(false);
    const [canscrollRight, setcanscrollRight] = useState(true);

    const scroll = (direction) => {
        const container = scroolRef.current;
        const scrollAmount = direction === "left" ? -300 : 300;
        container.scrollBy({ left: scrollAmount, behavior: "smooth" });
    };

    const updateScrollButtons = () => {
        const container = scroolRef.current;
        if (container) {
            const scrollLeft = container.scrollLeft;
            const scrollRight = container.scrollWidth > scrollLeft + container.clientWidth;
            setcanscrollLeft(scrollLeft > 0);
            setcanscrollRight(scrollRight);
        }
    };
    const [newArrivals , setnewArrivals]=useState([])
    useEffect(() => {
        const container = scroolRef.current;
        if (container) {
            container.addEventListener("scroll", updateScrollButtons);
            updateScrollButtons();
        }
        return () => {
            if (container) {
                container.removeEventListener("scroll", updateScrollButtons);
            }
        };
    }, [newArrivals]);

    
    useEffect(()=>{
        const fetchnewArrivals = async () =>{
            try{
                const responce= await axios.get(
                    `${import.meta.env.VITE_BACKEND_URL}/api/products/new-arrivals`
                );
                setnewArrivals(responce.data)
            }catch(error){
                console.error(error)
            }
        }
        fetchnewArrivals()
    }, [])

    const handleMouseDown = (e) => {
        setisDragging(true);
        setstartX(e.pageX - scroolRef.current.offsetLeft);
        setscrollLeft(scroolRef.current.scrollLeft);
    };

    const handleMouseMove = (e) => {
        if (!isDragging) return;
        const x = e.pageX - scroolRef.current.offsetLeft;
        const walk = x - startX;
        scroolRef.current.scrollLeft = scrollLeft - walk;
    };

    const handleMouseUpOrLeave = () => {
        setisDragging(false);
    };

    return (
        <div className="section py-3 md:py-12">
            {/* Heading */}
            <div className="container mx-auto text-center mb-10 relative px-4">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Explore New Arrivals
                </h2>
                <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                    Discover the latest styles straight off the runway, freshly added to keep your wardrobe on the cutting edge of fashion
                </p>

                {/* Scroll Buttons */}
                <div className="absolute right-4 bottom-[-30px] flex space-x-2">
                    <button
                        disabled={!canscrollLeft}
                        onClick={() => scroll("left")}
                        className={`p-2 rounded-full shadow-md border transition 
                            ${canscrollLeft ? "bg-white text-black hover:bg-gray-100" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                    >
                        <FaChevronLeft />
                    </button>
                    <button
                        disabled={!canscrollRight}
                        onClick={() => scroll("right")}
                        className={`p-2 rounded-full shadow-md border transition 
                            ${canscrollRight ? "bg-white text-black hover:bg-gray-100" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
                    >
                        <FaChevronRight />
                    </button>
                </div>
            </div>

            {/* Carousel */}
            <div
                ref={scroolRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUpOrLeave}
                onMouseLeave={handleMouseUpOrLeave}
                className={`container mx-auto overflow-x-scroll flex space-x-3 md:space-x-6 px-4 relative select-none scroll-smooth hide-scrollbar
                ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
            >
                {newArrivals.map((product) => (
                    <div
                        key={product._id}
                        className="min-w-[50%] md:min-w-[40%] lg:min-w-[30%] xl:min-w-[25%] relative rounded-lg shadow hover:shadow-lg transition-transform duration-300 hover:-translate-y-2 bg-white"
                    >
                        <Link to={`/product/${product._id}`} className="block">
                        <img
                            src={product.images[0].url}
                            alt={product.images[0].altText || product.name}
                            className=" w-full md:w-full h-64 sm:h-80 md:h-96 lg:h-[500px] object-bottom md:object-cover rounded-t-lg"
                        />
                        <div className="w-full  md:w-full absolute bottom-0 left-0 right-0 bg-black/40 backdrop-blur-md text-white px-4 py-2 rounded-b-lg">
                            
                                <h4 className="font-semibold text-xs md:text-lg">{product.name}</h4>
                                <p className="mt-1 text-xs md:text-sm sm:text-base">${product.price}</p>
                            
                        </div>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Newarrivals;
