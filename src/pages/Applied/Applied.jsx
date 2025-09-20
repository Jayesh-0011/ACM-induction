import React, { useContext, useEffect, useState } from 'react'
import InternNavbar from '../Intern-Dashboard/InternNavbar'
import { AuthContext } from '../../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import FallingStars from '../InternshipsView/FallingStar'
import Background from './Background'
import Footer from '../home/footer/Footer'

const Applied = () => {
    const navigate = useNavigate();
    const { token } = useContext(AuthContext)
    const [data, setData] = useState({})
    const getData = async () => {
        try {
            const res = await fetch("http://localhost:4000/intern-dashboard", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`,
                },
            });

            // Redirect to login if token invalid
            if (!res.ok) {
                navigate('/intern-login');
                return;
            }

            const json = await res.json();
            setData(json.user);


        } catch (err) {
            console.error(err);
            navigate('/intern-login');
        }
    };
    useEffect(() => {
        if (!token) {
            navigate('/intern-login');
            return;
        }

        getData()
    }, [token])
    return (
        <div className='flex flex-col'>
            <InternNavbar data={data} />
            <main className='flex-1'>
                <Background />
            </main>
            <Footer/>

        </div>
    )
}

export default Applied
