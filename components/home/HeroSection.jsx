import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';

const HeroSection = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.topText}>Understand medical conditions with</Text>
      <Text style={styles.bottomText}>doctor-approved audio</Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Browse Library</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HeroSection;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
  },
  topText: {
    fontSize: 30,
    fontWeight: '600',
    color: '#333333',
  },
  bottomText: {
    fontSize: 29,
    fontWeight: '600',
    color: '#007BFF',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#007BFF',
    paddingVertical: 14,
    borderRadius: 30,
    width: '100%', 
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});