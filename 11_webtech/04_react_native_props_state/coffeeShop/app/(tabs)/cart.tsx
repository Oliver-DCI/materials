import { StyleSheet, Text, View, FlatList } from "react-native";
import React from "react";
import { useCoffeeOrder } from "@/context/OrderContext";

export default function cart() {
  const { cart } = useCoffeeOrder();
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Dein Warenkorb</Text>
      {cart.length === 0 ? (
        <Text>Dein Warenkorb ist noch leer 🛒</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item, index) => item.id}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text>{item.name}</Text>
                <Text style={{ fontWeight: "bold" }}>
                  {item.price.toFixed(2)}
                </Text>
              </View>
            )}
          />
          {/* Totla */}
          <View style={styles.totalContainer}>
            <Text style={styles.totalText}>Gesamtbetrag:</Text>
            <Text style={styles.totalPrice}>{total.toFixed(2)} €</Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    backgroundColor: "#f5f1E2",
    marginBottom: 5,
    borderRadius: 8,
  },
  totalContainer: {
    marginTop: 20,
    borderTopWidth: 2,
    borderTopColor: "#6F4E37",
    paddingTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  totalText: { fontSize: 18, fontWeight: "bold" },
  totalPrice: { fontSize: 22, color: "#6F4E37", fontWeight: "bold" },
});
