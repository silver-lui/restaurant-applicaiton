import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native'

const styles = StyleSheet.create({
    container:{
        marginRight: 10
    },
    title:{
        fontSize: 16,
        fontWeight: 'bold'
    },
    detailTxt:{
        color: 'grey'
    }
});

const RestaurantObj = ( {restaurant } ) => {
    const navigation = useNavigation();
    return(
        <TouchableOpacity style={styles.container} onPress={() => navigation.navigate('RestaurantDetail', {id: restaurant.id})}>
            <Image source={{ uri: restaurant.image_url }} style={{width: 300, height: 250, borderRadius: 5}}/>
            <Text style={styles.title}>{restaurant.name}</Text>
            <Text style={styles.detailTxt}> {restaurant.rating} Stars, {restaurant.review_count} Reviews. </Text>
        </TouchableOpacity>
    );
}

export default RestaurantObj;