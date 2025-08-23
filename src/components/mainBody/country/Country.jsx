import React, { useState } from 'react'

const Country = ({ country }) => {

    const { name, flag, iso3 } = country;
    const [visited, setVisited] = useState(false);
    const [color, setColor] = useState(false);
    const handleVisite = () => {
        setVisited(!visited);
        setColor(!color);

    }


    return (
        <>
            <div
                className={`border rounded-md px-3 py-2 ${color ? 'bg-gray-700': ''}`}>
                <h1
                    className='font-semibold text-md mb-4 text-center'
                >{name}</h1>
                <img
                    className='w-70 h-40'
                    src={flag}
                    alt="country Image" />
                <div className='flex justify-between items-center px-2 mt-4'>
                    <div>
                        <button
                            className='btn bg-blue-400 px-4 py-1 rounded font-bold cursor-pointer'
                            onClick={handleVisite}
                        >
                            {
                                visited ? 'visite' : 'Not Visite'
                            }
                        </button>
                    </div>
                    <div>

                        <p>{iso3}</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Country