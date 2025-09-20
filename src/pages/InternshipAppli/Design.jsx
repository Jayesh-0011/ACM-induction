import React from 'react'
import { useEffect, useRef, useState } from 'react'
import CompInternshipbox from './CompInternshipbox';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';

const Design = () => {
    const { token } = useContext(AuthContext)
    const containerRef = useRef(null);
    const [data, setData] = useState([])

    useEffect(() => {
        const createStar = () => {
            if (!containerRef.current) return;

            const containerHeight = containerRef.current.offsetHeight;
            const containerWidth = containerRef.current.offsetWidth;

            const star = document.createElement("div");
            star.className = "star absolute text-white top-[-20px]";

            // Random horizontal position inside container
            const leftPos = Math.random() * (containerWidth - 20);
            star.style.left = leftPos + "px";

            // Random size & duration
            const size = Math.random() * 12 + 8;
            const duration = Math.random() * 3 + 2;
            star.style.fontSize = size + "px";
            star.style.animationDuration = duration + "s";

            // Animate to container height instead of 100vh
            star.style.setProperty("--fall-distance", containerHeight + "px");

            containerRef.current.appendChild(star);

            setTimeout(() => {
                star.remove();
            }, duration * 1000); // remove after animation duration
        };

        const interval = setInterval(createStar, 100);
        return () => clearInterval(interval);
    }, []);
    const getData = async () => {
        try {
            const res = await fetch("http://localhost:4000/get-internships", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },

            })

            const json = await res.json()
            setData(json)
        }
        catch (err) {
            console.log(err)
        }
    }
    useEffect(() => {
        getData()
    }, [])

    return (
        <div ref={containerRef} className='w-full  min-h-screen bg-[#0d0c0c] overflow-hidden relative border-2 border-white' >
            <h1 className="text-white z-10 text-4xl text-center pt-10 relative">
                Internships
            </h1>
            <div className='internshipboxes grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 py-8'>
                {data.map((internship, i) => (
                    <CompInternshipbox
                        key={i}
                        id={internship._id}
                        company={internship.comp}
                        role={internship.role}
                        stipend={internship.stipend}
                        duration={internship.duration}
                        requirements={internship.roledesc}
                    />

                ))}
            </div>
        </div>
    )
}

export default Design
