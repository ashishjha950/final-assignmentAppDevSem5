import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import HomeScreen from "../screens/HomeScreen";
import ProfileScreen from "../screens/ProfileScreen";
import LibraryScreen from "../screens/LibraryScreen";
import PlaylistsScreen from "../screens/PlaylistsScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const screenOptions = ({ route }) => ({
    headerShown: false,
    tabBarShowLabel: true,
    tabBarActiveTintColor: "#000", 
  tabBarInactiveTintColor: "#999999",
  tabBarLabelStyle: {
    fontSize: 10,
    fontWeight: "700",
  },
    tabBarStyle: {
  position: "absolute",
  elevation: 10,
  backgroundColor: "#fff",
  borderTopLeftRadius: 40,
  borderTopRightRadius: 40,
  height: 70,
  borderTopWidth: 0,
  paddingBottom: 10,
  paddingTop: 10,
  shadowColor: "#fff",
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 0.15,
  shadowRadius: 10,
},

    tabBarIcon: ({ focused }) => {
      const icons = {
        Home: "home",
        Library: "folder" ,
        Playlists: "mic",
        Profile: "person",
      };

      return (
        <Ionicons
          name={icons[route.name]}
          size={26}
          color={focused ? "#000" : "#999"}
        />
      );
    },
  });

  return (
    <Tab.Navigator screenOptions={screenOptions}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Library" component={LibraryScreen} />
      <Tab.Screen name="Playlists" component={PlaylistsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
