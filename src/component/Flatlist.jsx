import { View, Text, FlatList, StyleSheet } from 'react-native';
import React from 'react'

const Flatlist = () => {

    const data = [
        { id: 1, name: 'sharjeel' },
        { id: 2, name: 'ali' },
        { id: 3, name: 'ahmed' },
        { id: 4, name: 'umer' },
        { id: 5, name: 'hassan' },
        { id: 6, name: 'hassan' },
        { id: 6, name: 'hassan' },
        { id: 7, name: 'hassan' },
        { id: 8, name: 'hassan' },
        { id: 8, name: 'hassan' },
        { id: 8, name: 'hassan' },
    ]

 

  const renderItem = ({ item }) => (
    <View style={style.item}>
      <Text style={style.list}>{item.name}</Text>
    </View>
  );
    
  return (
    <View style={style.container}>
      <Text>Flatlist</Text>
      <FlatList
        data={data}
        renderItem={renderItem}
       keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={style.list}
      />

    </View>
    
  );
};



const style = StyleSheet.create({
   
    container: {

   backgroundColor: 'black',
     paddingTop: 20,
    },
    list: {
        paddingHorizontal : 20,
        // c,

    },
    item: {
        fontSize: 20,
        backgroundColor: 'lightgray',
        padding: 20,
        marginVertical: 20,
        borderWidth: 3,
        borderColor: 'green',
        borderRadius: 8,
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.8,
        shadowRadius: 2,
        elevation: 5,
    }
})




export default Flatlist