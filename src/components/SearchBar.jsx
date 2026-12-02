import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
const styles = StyleSheet.create({
    container: {
        margin: 10,
        marginHorizontal: 15,
        backgroundColor: '#e8e5e5',
        height: 50,
        borderRadius: 5,
        flexDirection: 'row',
    },
    inputStl: {
        flex: 1,
        fontSize: 18
    },

});

const SearchBar = ({ term, setTerm, onSubmit }) => {
    return (
        <View style={styles.container}>
            <MaterialIcons name="search" size={30} color="#000" style={{ marginHorizontal: 10, alignSelf: 'center' }} />
            <TextInput
                style={styles.inputStl}
                placeholder="Search"
                autoCapitalize='none'
                autoCorrect={false}
                value={term}
                onChangeText={newTerm => setTerm(newTerm)}
                onSubmitEditing={({ nativeEvent }) => onSubmit(nativeEvent.text)}
            />
        </View>
    );
}

export default SearchBar;