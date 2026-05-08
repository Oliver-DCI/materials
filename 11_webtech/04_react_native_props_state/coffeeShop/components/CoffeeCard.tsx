import { useCoffeeOrder } from "@/context/OrderContext";
import React from "react";
import { TouchableOpacity } from "react-native";
import { View, Text, StyleSheet } from "react-native";
// ## Props
// { id: "1", name: "Cappuccino", price: 3.5, icon: "☕" },
//
interface CoffeeProps {
  id: string;
  name: string;
  price: number;
  icon: string;
}

export default function CoffeeCard({ id, name, price, icon }: CoffeeProps) {
  const { addCart, clearCart } = useCoffeeOrder();

  const handleAddProduct = () => {
    addCart({ id, name, price, icon });
  };

  return (
    <View style={styles.card}>
      <Text style={styles.price}>{price.toFixed(2)} €</Text>
      <View style={styles.listProduct}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      {/*  */}
      <TouchableOpacity style={styles.button} onPress={handleAddProduct}>
        <Text style={styles.buttonText}>Hinzufügen</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1E5EFF",
    padding: 16,
  },

  card: {
    backgroundColor: "#0C2566",
    padding: 18,
    marginVertical: 10,
    borderRadius: 16,

    // ### Schatten (iOS)
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },

    // Android
    elevation: 4,

    // ## Border für Eleganz
    borderWidth: 1,
    borderColor: "#1F2A3A",
  },

  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  listProduct: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  price: {
    color: "#A0AEC0",
    marginVertical: 6,
    fontSize: 14,
  },
  icon: {
    fontSize: 25,
    fontWeight: "600",
    color: "#FFFFFF",
  },

  button: {
    marginTop: 10,
    backgroundColor: "#003A8F",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
    letterSpacing: 0.5,
  },
});
