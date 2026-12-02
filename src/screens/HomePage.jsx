import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import SearchBar from '../components/SearchBar';
import useResult from '../hooks/useResult';
import RestaurantField from '../components/RestaurantField';

const HomePage = () => {
    const [term, setTerm] = useState('');
    const [searchText, setSearchText] = useState('');
    const [searchApi, restaurants, error] = useResult();

    const handleSearchSubmit = (enterTerm) => {
        setSearchText(`You searched for: ${enterTerm}`);
        setTerm('');
        searchApi(enterTerm);
        return;
    }

    const restaurantsByPrice = (price) => {
        return restaurants.filter(res => {
            return res.price === price;
        });
    }

    return(
        <View style={{flex: 1}}>
            <SearchBar 
                term={term}
                setTerm={newTerm => setTerm(newTerm)}
                onSubmit={enterTerm => handleSearchSubmit(enterTerm)}
            />
            {error ? 
                <Text>{error}</Text> :
                <ScrollView showsVerticalScrollIndicator={false} > 
                    <RestaurantField title='Low Price' restaurants={restaurantsByPrice('$')}/>
                    <RestaurantField title='Medium Price' restaurants={restaurantsByPrice('$$')}/>
                    <RestaurantField title='High Price' restaurants={restaurantsByPrice('$$$')}/>
                </ScrollView>
            }
        </View>
    );
}

export default HomePage;