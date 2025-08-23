import React, { use } from 'react'
import Country from '../country/Country'

const Countries = ({ fetchPromise }) => {
    const countries = use(fetchPromise)
    return (
        <main>
            <section className='mb-4'>
                <h1 className='text-center text-2xl font-bold'>Country List</h1>
            </section>
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 px-8">
                {
                    countries.data.map(country => <Country key={country.iso2} country={country}></Country>)
                }
            </section>
        </main>
    )
}

export default Countries