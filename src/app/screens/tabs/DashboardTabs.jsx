// DashboardTabs.js
import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import React from "react";
import Dashboard from "../dashboard";
import Profile from "../profile/profile";
const Tab = createBottomTabNavigator();

function DashboardTabs() {
  return (
    
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Home") {
            iconName = "home";
          } else if (route.name === "Profile") {
            iconName = "person";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarVisible: true,
        tabBarActiveTintColor: "#7F7FD5",
        tabBarInactiveTintColor: "gray",
        tabBarLabel: () => null,
      })}
    >
      <Tab.Screen
        name="Home"
        component={Dashboard}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
     
  );
}
export default DashboardTabs;

