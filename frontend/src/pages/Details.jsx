
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function Details() {

    const { id } = useParams();
    const [laptop, setLaptop] = useState(null);

    useEffect(() => {

        const fetchLaptop = async () => {
            try {
                const response = await fetch(
                    `http://localhost:5100/api/laptops/${id}`
                );

                const data = await response.json();

                setLaptop(data.laptop);

            } catch (error) {
                console.log("Error fetching laptop:", error);
            }
        };

        fetchLaptop();

    }, [id]);

    if (!laptop) {
        return <h2>Loading Laptop Details...</h2>;
    }

    return (
        <div className="details-page">

            <img src={laptop.image} alt={laptop.name} />

            <div className="details-info">

                <h1>{laptop.name}</h1>

                <h3>Brand: {laptop.brand}</h3>

                <h2>₹{laptop.price}</h2>

                <h3>Product Specifications</h3>

                <p>Processor: {laptop.processor || "Not available"}</p>

                <p>RAM: {laptop.ram || "Not available"}</p>

                <p>Storage: {laptop.storage || "Not available"}</p>

                <h3>Description</h3>

                <p>{laptop.description || "No description available"}</p>

                <button>Buy Now</button>

            </div>

        </div>
    );
}

export default Details;
