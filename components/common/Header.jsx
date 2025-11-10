import { View, Text, StyleSheet, Image } from 'react-native';
import React from 'react';
import headerIcon from '../../assets/header-icon.png'; 

const Header = () => {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.leftSection}>
        <Image
          source={headerIcon} 
          style={styles.avatar}
        />
        <Text style={styles.title}>HealthCast</Text>
      </View>
      <View style={styles.rightSection}>
        <Image
          source={{
            uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeTqohIGaiGQ23D-QlE2ZYlZaUiQETc0uDGg&s',
          }}
          style={styles.avatar}
        />
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 4,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#333',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});