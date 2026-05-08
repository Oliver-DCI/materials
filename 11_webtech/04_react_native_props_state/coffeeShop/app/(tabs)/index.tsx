import { View, Text, ScrollView, StyleSheet } from "react-native";
import CoffeeCard from "../../components/CoffeeCard";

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
export default function MenuScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Coffeeshop Menü ☕</Text>
      {/* <CoffeeCard id="4" name="Latte Macchiato" price={4.5} /> */}
      {DATA.map((item) => (
        <CoffeeCard key={item.id} {...item} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "linear-gradient(180deg, #0F172A, #0A0F1C)",
  },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
});
