import React, { useEffect, useState } from 'react';
import { BASE_URL } from '../constants/variables';

function useGetData(skip = 0) {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const limit = 5


    const getData = async function() {
        setLoading(true)
        try{
            const response = await fetch(`${BASE_URL}?skip=${skip}&limit=${limit}`)
            if(!response.ok) {
                throw new Error("Xatolik bor: " + response.status)
            }
            const data = await response.json()
            setData(data)
        } catch(error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(()=> {
        getData()
    }, [skip])

    return {data, error, loading};
}

export default useGetData;