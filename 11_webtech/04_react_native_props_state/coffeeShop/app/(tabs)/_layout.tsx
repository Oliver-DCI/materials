import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

const Tablayout = () => {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#6F4E37", // Navbereich
        headerStyle: { backgroundColor: "#f5f5f5 " }, // Header
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Menü",
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: "WarenKorb",
        }}
      />
    </Tabs>
  );
};

export default Tablayout;
