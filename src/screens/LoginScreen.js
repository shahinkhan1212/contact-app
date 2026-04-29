import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from "react-native";
import api from "../services/api";

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = () => {

    if (!email || !password) {
      Alert.alert("Error", "Enter Email & Password");
      return;
    }

    api.post("/auth/login", {
      email,
      password
    })
    .then(res => {
      navigation.replace("ContactList");
    })
    .catch(err => {
      Alert.alert("Login Failed", "Invalid Email or Password");
    });
  };

  return (
    <View style={styles.container}>

      <View style={styles.backgroundShape} />

      <View style={styles.card}>
        <Text style={styles.title}>Login</Text>

        <TextInput
          placeholder="Email"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={loginUser}
        >
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>

        <Text style={styles.link}>
          Don't have an account? Register Now
        </Text>

        <Text style={styles.link}>
          Forgot Password?
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center"
  },
  backgroundShape: {
    position: "absolute",
    width: 300,
    height: 300,
    backgroundColor: "#ff6b6b",
    borderRadius: 50,
    top: 50,
    left: -100,
    transform: [{ rotate: "45deg" }]
  },
  card: {
    width: "80%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 20,
    elevation: 5
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    marginVertical: 8,
    borderRadius: 10
  },
  button: {
    backgroundColor: "#ff6b6b",
    padding: 12,
    borderRadius: 10,
    marginTop: 10
  },
  btnText: {
    color: "#fff",
    textAlign: "center"
  },
  link: {
    marginTop: 10,
    textAlign: "center"
  }
});
