import { View, Text, TextInput, Button } from 'react-native'
import React from 'react'

const Input = () => {

  const [text, setText] = React.useState('');
  return (
    <View>
      <Text style={{ fontSize: 30 }}>Input : {text}</Text>
      <TextInput style={{ fontSize: 16, borderWidth: 2, borderColor: 'green', margin: 10 }}
       placeholder= "Enter text here" 
       value={text}
       onChangeText={setText}/>

     <Button title='Clear' onPress={() => setText('')}/>
    </View>
  )
}

export default Input