
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Laptops() {

    const [laptops, setLaptops] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {

        const fetchLaptops = async () => {
            try {
                const response = await fetch(
                    "http://localhost:5100/api/laptops"
                );

                const data = await response.json();

                setLaptops(data.laptops);

            } catch (error) {
                console.log("Error fetching laptops", error);
            }
        };

        fetchLaptops();

    }, []);

    return (
        <div className="laptops-pages">
            <h1>Explore Laptops</h1>
            <p>Find Your perfect laptop at Asus LapZone.</p>

            <div className="laptop-container">

                {laptops.map((laptop) => (

                    <div className="laptop-card" key={laptop._id}>

                        <img src={laptop.image} alt={laptop.name} />

                        <h2>{laptop.name}</h2>

                        <p>{laptop.brand}</p>

                        <h3>₹{laptop.price}</h3>

                        <button
                            onClick={() => navigate(`/laptops/${laptop._id}`)}
                        >
                            View Details
                        </button>

                    </div>

                ))}

            </div>
        </div>
    );
}

export default Laptops;
