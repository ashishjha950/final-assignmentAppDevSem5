import { View, Text, StyleSheet, ScrollView } from 'react-native'
import React from 'react'
import Header from '../components/common/Header'
import LibraryMain from '../components/library/LibraryMain'

const LibraryScreen = () => {
  return (
    <ScrollView style={styles.container}> 
      <Header/>
      <LibraryMain/>
    </ScrollView>
  )
}

export default LibraryScreen

const styles = StyleSheet.create({
  container: {
    flexGrow: 1, 
    backgroundColor: "#e2e8edff",
    padding: 20,
  },
});