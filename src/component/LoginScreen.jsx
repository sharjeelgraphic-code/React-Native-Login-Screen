
import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

const LoginScreen = () => {

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleLogin = () => {
    console.log('Email:', email);
    console.log('Password:', password);

    setEmail('');
    setPassword('');
  };

  return (
    <View style={style.container}>

      <Text style={style.title}>Login Screen</Text>

      <TextInput
        placeholder="Enter email"
        value={email}
        onChangeText={setEmail}
        placeholderTextColor="gray"
        style={style.field}
      />

      <TextInput
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        placeholderTextColor="gray"
        style={style.field}
        secureTextEntry
      />

      <TouchableOpacity
        style={style.button}
        onPress={handleLogin}
      >
        <Text style={style.buttonText}>Login</Text>
      </TouchableOpacity>

    </View>
  );
};

const style = StyleSheet.create({

  container: {
    flex: 1,
    // justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    marginTop: 200,
  },

  title: {
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 25,
    color: 'black',
  },

  field: {
    width: '90%',
    height: 50,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 8,
    marginVertical: 10,
    paddingHorizontal: 12,
    color: 'black',
  },

  button: {
    backgroundColor: 'blue',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
    width: '90%',
    height: 50,
  },

  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },

});

export default LoginScreen;
