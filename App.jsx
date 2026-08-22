import React from 'react';
import {Text, View, Button} from 'react-native';

const App = () => {
  return (
    <View>
      <Text style={{fontSize: 30, color: 'orange'}}>
        Mobile Application Developer
      </Text>

      <Text style={{fontSize: 20, color: 'blue'}}>
        React Native Developer
      </Text>
      <Button title="press me" />
    </View>
  );
};

export default App;