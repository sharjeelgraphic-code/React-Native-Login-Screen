import { View, Text } from 'react-native'
import React from 'react'

const UserCard = (props) => {
  return (
    <View>
      {/* <Text>UserCard</Text> */}
      <Text>Name: {props.name}</Text>
      <Text>Role: {props.role}</Text>
      <Text>Count: {props.count}</Text>
    </View>
  )
}

export default UserCard