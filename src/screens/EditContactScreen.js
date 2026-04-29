import React, { useEffect, useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator
} from "react-native";
import api from "../services/api";

export default function EditContactScreen({ route, navigation }) {

  const { id } = route.params;

  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const getContact = async () => {
    try {
      const res = await api.get(`/contacts/${id}`);
      setName(res.data.name);
      setPhone(res.data.phone);
      setEmail(res.data.email);
      setLoading(false);
    } catch (err) {
      console.log("EDIT LOAD ERROR:", err.message);
    }
  };

  useEffect(() => {
    getContact();
  }, []);

  const handleUpdate = async () => {
    try {
      await api.put(`/contacts/${id}`, {
        name,
        phone,
        email
      });
      navigation.goBack();
    } catch (err) {
      console.log("UPDATE ERROR:", err.message);
    }
  };

  // 🔥 FIX: Wait until data comes
  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#6366F1" />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Name"
      />

      <TextInput
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        placeholder="Phone"
      />

      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
      />

      <TouchableOpacity
        style={styles.btn}
        onPress={handleUpdate}
      >
        <Text style={styles.btnText}>Update</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  input: {
    backgroundColor: "#E2E8F0",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  btn: {
    backgroundColor: "#6366F1",
    padding: 15,
    borderRadius: 12,
  },
  btnText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "bold",
  },
});
