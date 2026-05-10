import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  Image,
  KeyboardAvoidingView,
   Platform
} from 'react-native';
import {  FontAwesome } from '@expo/vector-icons';


export default function index() {
  
  return (

    <KeyboardAvoidingView  style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}>

    <View style={styles.container}>

      <View style={styles.logoContainer}>
        <Image  source={require('../../assets/images/login.png')}
         style={styles.logo} />
      </View>

      <Text style={styles.title}>Sign In</Text>

      <Text style={styles.subtitle}>
        Let’s experience the joy of telecare AI.
      </Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email Address</Text>

        <TextInput
          style={styles.input}
         
          placeholder="Enter your email..."
          keyboardType="email-address"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password</Text>

        <TextInput
          style={styles.input}
        
          placeholder="Enter your password..."
          secureTextEntry
        />
      </View>


      <Pressable style={styles.button}>
        <Text style={styles.buttonText}>Sign In →</Text>
      </Pressable>

      <View style={styles.socialContainer}>
        <TouchableOpacity style={styles.socialBtn}>
         <FontAwesome  name="facebook" size={24} color="#091d8d" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
          <FontAwesome name="google" size={24} color="red" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialBtn}>
         <FontAwesome name="instagram" size={24} color="#8f0da0" />
        </TouchableOpacity>
      </View>

      <Text style={styles.footerText}>
        Don’t have an account?{' '}
        <Text style={styles.signupText}>Sign Up.</Text>
      </Text>

      <TouchableOpacity>
        <Text style={styles.forgotText}>Forgot your password?</Text>
      </TouchableOpacity>

    </View>
    </KeyboardAvoidingView>
  );
}

const PRIMARY = '#8CD300';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 24,
    justifyContent: 'center',
    
  },

  logo:{
    width: 64,
    height: 64,
  }
,
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },


  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
  },

  subtitle: {
    textAlign: 'center',
    color: '#999',
    marginTop: 8,
    marginBottom: 40,
    fontSize: 16,
  },

  inputContainer: {
    marginBottom: 20,
  },

  label: {
    marginBottom: 8,
    color: '#444',
    fontWeight: '700',
    fontSize: 16,
  },

  input: {
    backgroundColor: '#FFF',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 14,
    fontSize: 15,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },

  
  button: {
    backgroundColor: PRIMARY,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },

  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 35,
    gap: 16,
  },

  socialBtn: {
    width: 48,
    height: 48,
    backgroundColor: '#FFF',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EAEAEA',
  },

  socialText: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#333',
  },

  footerText: {
    textAlign: 'center',
    marginTop: 28,
    color: '#888',
     fontSize: 16,
  },

  signupText: {
    color: PRIMARY,
    fontWeight: '700',
  },

  forgotText: {
    textAlign: 'center',
    marginTop: 12,
    color: PRIMARY,
    fontWeight: '600',
  },
});