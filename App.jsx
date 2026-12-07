import { View, Text , StyleSheet} from 'react-native';
import React from 'react';
import UserCard from './src/component/UserCard';
import Input from './src/component/Input';
// import Flatlist from './src/component/Flatlist';
import LoginScreen from './src/component/LoginScreen';
//  import First from './src/component/First';
//  import Onpress from './src/component/Onpress';
//  import UseState from './src/component/UseState';
//  import Child from './src/component/Child';

const App = () => {


  return (
    <View>
      {/* <Text style= {{fontSize : 20 }}> welcome </Text> */}
       {/* <Text style= {style.text}> my name is </Text>
       <Text style= {style.text}> my name is </Text> */}
    {/* <Flatlist /> */}
    <LoginScreen />
     </View>
  )
}


// const style = StyleSheet.create({
//   text : {
//     fontSize : 20, 
//     color : 'blue',
//     backgroundColor : 'yellow',
//     borderColor : 'red',
//     borderWidth : 2,
//     marginVertical : 10,
//     padding : 10,
//   }
// })

export default App