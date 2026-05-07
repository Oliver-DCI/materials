import { useCoffeeOrder } from "@/context/OrderContext";
import React from "react";
import { TouchableOpacity } from "react-native";
import { View, Text } from "react-native";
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
    <View>
      <Text>{price.toFixed(2)}</Text>
      <View>
        <Text>{name}</Text>
        <Text>{icon}</Text>
      </View>
      {/*  */}
      <TouchableOpacity onPress={handleAddProduct}>Hinzufügen</TouchableOpacity>
    </View>
  );
}

//export default CoffeeCard;
