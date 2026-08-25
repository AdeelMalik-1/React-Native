import React, { useState } from 'react';
import {Text, View, Button, Alert, TextInput} from 'react-native';

const App = () => {
  // let name = "Arham"
  const [name, setname] = useState("Developer"); // useState Hook
  const [user, setUser] = useState("");
  let handlePress = () => {
  // name = "Naveed"
  setname("Faisal")
  }
  console.log(name)
  return (
    <View>
      <Text style={{fontSize: 30, color: 'orange'}}>
        Mobile Application Developer {name}
      </Text>

      <Text style={{fontSize: 20, color: 'blue'}}>
        React Native Developer
      </Text>

      
      <Text style={{fontSize: 20, color: 'pink'}}>
        Username is : {user}
      </Text>

<TextInput placeholder="Enter Your Name"  style={{
  borderWidth : 2,
  borderColor : 'green',
  margin : 10,
}}  onChangeText={(data)=> setUser(data)} />

{/* <Button title="clear" onPress={()=> setUser("")}/> */} // for clear input

      <Button title="press me" onPress={handlePress} />
       <Text style={{fontSize: 20, color: 'green'}}>
        App Developer
      </Text>

   

    </View>
  );

}

export default App;