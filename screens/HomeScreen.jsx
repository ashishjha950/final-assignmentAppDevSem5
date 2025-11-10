import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from "react-native";
import React from 'react';
import Header from "../components/common/Header";
import HeroSection from "../components/home/HeroSection";
import HomeMain from "../components/home/HomeMain";

const HomeScreen = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Header/>
      <HeroSection/>
      <HomeMain/>
    </ScrollView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1, 
    backgroundColor: "#e2e8edff",
    padding: 20,
  },
});