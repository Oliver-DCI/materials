import { StyleSheet, Text, View, FlatList } from "react-native";
import React from "react";
import { useCoffeeOrder } from "@/context/OrderContext";

export default function cart() {
  const { cart } = useCoffeeOrder();
  const total = cart.reduce((acc, item) => acc + item.price, 0);

  return (
    <View>
      <Text>Dein Warenkorb</Text>
      {cart.length === 0 ? (
        <Text>Dein Warenkorb ist leer</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(item, index) => item.id}
            renderItem={({ item }) => (
              <View>
                <Text>{item.name}</Text>
                <Text>{item.price.toFixed(2)}</Text>
              </View>
            )}
          />
        </>
        
      )}
    </View>
  );
}

const styles = StyleSheet.create({});
