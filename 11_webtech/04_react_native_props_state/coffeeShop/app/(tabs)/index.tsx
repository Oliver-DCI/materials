import { StyleSheet, Text, View, ScrollView } from "react-native";
import React from "react";
import CoffeeCart from "@/components/CoffeeCard";
//import { ScrollView } from "react-native-reanimated/lib/typescript/Animated";

const DATA = [
  { id: "1", name: "Cappuccino", price: 3.5, icon: "☕" },
  { id: "2", name: "Espresso", price: 2.0, icon: "⚫" },
  { id: "3", name: "Flat White", price: 4.0, icon: "🥛" },
  { id: "4", name: "Latte Macchiato", price: 4.5, icon: "🧋" },
  { id: "5", name: "Americano", price: 2.5, icon: "☕" },
  { id: "6", name: "Mocha", price: 4.8, icon: "🍫" },
  { id: "7", name: "Iced Coffee", price: 3.8, icon: "🧊" },
  { id: "8", name: "Cold Brew", price: 4.2, icon: "❄️" },
  { id: "9", name: "Chai Latte", price: 4.3, icon: "🍵" },
  { id: "10", name: "Hot Chocolate", price: 3.9, icon: "🍫" },
];

export default function Index() {
  return (
    <ScrollView>
      <Text> Coffee-Shop Menü</Text>
      {DATA.map((item) => (
        <CoffeeCart key={item.id} {...item} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({});
