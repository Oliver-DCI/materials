import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";

export default function Index() {
  const [count, setCount] = useState(0);

  return (
    /* div */
    <View style={styles.container}>
      {/* Text */}
      <Text style={styles.title}>My Count-System</Text>
      {/* <View style={styles.container}> */}
      {/* Text */}
      <Text style={styles.countValue}>{count}</Text>
      <View style={styles.divCount}>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => setCount(count + 1)}
        >
          {/* Text für den Button */}
          <Text style={styles.textBtn}> (+)</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.btn}
          onPress={() => setCount(count - 1)}
        >
          {/* Text für den Button */}
          <Text style={styles.textBtn}> (-)</Text>
        </TouchableOpacity>
        {/* reset */}
        <TouchableOpacity style={styles.btn} onPress={() => setCount(0)}>
          {/* Text für den Button */}
          <Text style={styles.textBtn}> reset</Text>
        </TouchableOpacity>
      </View>
      {/* </View> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    flex: 1,
    backgroundColor: "f5f5f5",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "blue",
    fontSize: 25,
  },
  countValue: {
    color: "f5f5f5",
    fontSize: 20,
  },
  btn: {
    backgroundColor: "blue",
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
  },
  textBtn: {
    color: "white",
  },
  divCount: {
    flexDirection: "row-reverse",
    gap: 5,
  },
});
