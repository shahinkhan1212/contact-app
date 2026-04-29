import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet
} from "react-native";
import api from "../services/api";

export default function AddContactScreen({ navigation }) {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const handleSave = async () => {
    try {
      await api.post("/contacts", {
        name,
        phone,
        email
      });
      navigation.goBack(); // Back to list
    } catch (err) {
      console.log("ADD ERROR:", err.message);
    }
  };

  return (
    <View style={styles.container}>

      <TextInput
        placeholder="Name"
        style={styles.input}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        placeholder="Phone"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      {/* <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      /> */}

      <TouchableOpacity
        style={styles.btn}
        onPress={handleSave}
      >
        <Text style={styles.btnText}>Save Contact</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  input: {
    backgroundColor: "#E2E8F0",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  btn: {
    backgroundColor: "#22C55E",
    padding: 15,
    borderRadius: 12,
  },
  btnText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "bold",
  },
});
