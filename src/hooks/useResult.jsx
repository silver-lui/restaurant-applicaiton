import React, { useState, useEffect } from 'react';
import yelp from '../api/yelp';



export default () => {
    const [restaurants, setRestaurant] = useState([]);
    const [error, setError] = useState('');

    const searchApi = async searchTerm => {
        try{
            const response = await yelp.get('/search', {
                params:{
                    limit: 50,
                    term: searchTerm,
                    location: 'new york'
                }
            });

            setRestaurant(response.data.businesses);
        } catch (err){
            setError(`${err}`);
        }
    }

    useEffect(() => {searchApi('pasta')}, []);

    return [searchApi, restaurants, error];
}