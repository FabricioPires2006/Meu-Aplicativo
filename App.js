import React, { useState, useEffect } from 'react';
import { Animated, Text, KeyboardAvoidingView, TextInput, View, Image, TouchableOpacity, StyleSheet, Keyboard } from 'react-native';

export default function App() {
 
const [offset] = useState (new Animated.ValueXY({x: 0, y: 88}));
const [opacity] = useState(new Animated.Value(0)); 
const [logo] = useState ( new Animated.ValueXY({x: 100, y: 100}));

useEffect(()=> {


Animated.parallel([

 Animated.spring(offset.y,{

    toValue: 0,
    speed: 4,
    bounciness: 20

}),
Animated.timing(opacity, {

toValue: 1,
duration: 200, 


})
]).start();
 

}, []);





  return (
  
 <KeyboardAvoidingView style={styles.background}>

<View style={styles.imgContainer}>

    <Animated.Image 
  style={{

      width: logo.x,
      height: logo.y,
      borderRadius: 50
}} 
    source={require("./assets/mylogo.png")} />

</View>


<Animated.View style={[
  styles.Container,
{
  opacity: opacity,  
transform: [

    {translateY: offset.y } 


]

}



]}>

    <TextInput
      style= {styles.input}
      placeholder="Email"
      autoCorrect= {false}
      onChangeText={()=> {}}
    />

    <TextInput
      style= {styles.input}
      placeholder="Senha"
      autoCorrect= {false}
      onChangeText={()=> {}}
    />
<TouchableOpacity style={styles.btnSubmit}>

<Text style={styles.SubmitText}>Acessar</Text>
</TouchableOpacity>


<TouchableOpacity style={styles.btnRegister}>

<Text style={styles.registerText}>Crie sua conta</Text>

</TouchableOpacity>


</Animated.View>
</KeyboardAvoidingView>
  );
  
}

const styles = StyleSheet.create({


    background:{

        flex:1, 
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#000000ef'

    },

    

    imgContainer: {

        flex: 1,
        justifyContent:'center',
        alignItems: 'center',
      
        

    },

    Container: {

      flex:1,
      alignItems: 'center',
      justifyContent: 'top',
      width: '90%',

    },

    input:{
      
      backgroundColor: '#ffff',
      width: '100%',
      height: '10%',
      marginBottom: 12,
      color: '#222',
      fontSize: 17,
      borderRadius: 7,  
      padding: 10,
    },
  
btnSubmit: {


    backgroundColor: '#1df602',
    width: '90%',
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 7
},

SubmitText: {


color: 'white',
fontSize: 18,

},
btnRegister:{

marginTop: 25,


},
registerText:{


    color: '#ffff',
    
},

  });