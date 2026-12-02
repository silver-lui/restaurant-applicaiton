import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import RestaurantObj from "./RestaurantObj";

const styles = StyleSheet.create({
    containerStl:{
        padding: 15
    },
    titleStl:{
        fontSize: 20,
        fontWeight: 'bold'
    }
});

const RestaurantField = ( { title, restaurants } ) => {
    if (restaurants.length === 0){
        return null;
    }

    return(
        <View style={styles.containerStl}>
            <Text style={styles.titleStl}>{title}</Text>
            <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={restaurants}
                keyExtractor={(res) => res.id}
                renderItem={({item}) => <RestaurantObj restaurant={item}/>}
            />
        </View>
    );
}

export default RestaurantField;