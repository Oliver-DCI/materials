import React, { useState } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
} from "react-native";

export default function Index() {
  // States für den Counter
  const [count, setCount] = useState(0);

  // States für das Formular
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  return (
    // #####ScrollView ist wichtig, falls das Handy-Keyboard das Formular verdeckt
    <ScrollView contentContainerStyle={styles.container}>
      {/* ## Sektion 1: Counter System */}
      <View style={styles.section}>
        <Text style={styles.title}>My Count-System</Text>
        <Text style={styles.countValue}>{count}</Text>

        <View style={styles.divCount}>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => setCount(count + 1)}
          >
            <Text style={styles.textBtn}>(+)</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btn}
            onPress={() => setCount(count - 1)}
          >
            <Text style={styles.textBtn}>(-)</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnReset} onPress={() => setCount(0)}>
            <Text style={styles.textBtn}>reset</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ### Linea erstellen für den Style */}
      <View style={styles.separator} />

      {/* ## Section: 2 Formular*/}
      <View style={styles.section}>
        <Text style={styles.title}>Benutzer Profil</Text>

        <View style={styles.formCard}>
          <Text style={styles.label}>Name:</Text>
          <TextInput
            style={styles.input}
            placeholder="Name eingeben..."
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Alter:</Text>
          <TextInput
            style={styles.input}
            placeholder="Alter eingeben..."
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
          />

          {/* #### Ausgabe */}
          <View style={styles.previewArea}>
            <Text style={styles.previewTitle}>Live-Vorschau:</Text>
            <Text style={styles.previewText}>
              {name || "..."} ist {age || "?"} Jahre alt.
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    paddingVertical: 50,
  },
  section: {
    width: "90%",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  countValue: {
    fontSize: 60,
    fontWeight: "bold",
    color: "#007AFF",
    marginBottom: 20,
  },
  divCount: {
    flexDirection: "row",
    gap: 10,
  },
  btn: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  btnReset: {
    backgroundColor: "#FF3B30",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  textBtn: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  separator: {
    height: 1,
    backgroundColor: "#ccc",
    width: "80%",
    marginVertical: 40,
  },
  formCard: {
    backgroundColor: "#fff",
    width: "100%",
    padding: 20,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  label: {
    fontSize: 14,
    color: "#666",
    marginBottom: 5,
    fontWeight: "600",
  },
  input: {
    backgroundColor: "#f9f9f9",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  previewArea: {
    marginTop: 10,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#eee",
  },
  previewTitle: {
    fontSize: 12,
    color: "#999",
    textTransform: "uppercase",
  },
  previewText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  infoText: {
    fontSize: 12,
    color: "#007AFF",
    marginTop: 5,
  },
});
