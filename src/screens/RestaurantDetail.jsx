import React, {useState, useEffect} from "react";
import { View, Text, Image, FlatList, StyleSheet } from 'react-native'
import yelp from "../api/yelp";

const RestaurantDetail = ({ route }) => {
    const [restaurant, setRestaurant] = useState([]);
    const id = route.params.id;

    const getRestaurant = async (id) => {
        const res = await yelp.get(`/${id}`);
        setRestaurant(res.data);
        return;
    }

    useEffect(() =>{getRestaurant(id)}, []);

    if(restaurant.length === 0)
        return null;

    return(
        <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold', margin: 15 }}> {restaurant.name} </Text>

            <FlatList
                showsVerticalScrollIndicator={false} 
                data={restaurant.photos}
                keyExtractor={(photo) => photo}
                renderItem={({item}) => <Image source={{ uri: item }} style={{ width: 300, height: 250, margin: 15 }}/>}
            />
        </View>
    );
}

export default RestaurantDetail;