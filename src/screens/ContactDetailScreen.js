import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Linking
} from "react-native";
import api from "../services/api";

export default function ContactDetailScreen({ route, navigation }) {

  const { id } = route.params;
  const [contact, setContact] = useState(null);

  const getContact = async () => {
    try {
      const res = await api.get(`/contacts/${id}`);
      setContact(res.data);
    } catch (err) {
      console.log("DETAIL ERROR:", err.message);
    }
  };

  useEffect(() => {
    getContact();
  }, []);

  // 📞 REAL CALL FUNCTION
  const makeCall = () => {
    if (!contact?.phone) return;
    Linking.openURL(`tel:${contact.phone}`);
  };

  const handleDelete = async () => {
    Alert.alert(
      "Delete Contact",
      "Are you sure you want to delete?",
      [
        { text: "Cancel" },
        {
          text: "Yes",
          onPress: async () => {
            await api.delete(`/contacts/${id}`);
            navigation.goBack();
          }
        }
      ]
    );
  };

  if (!contact) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#6366F1" />
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* Avatar */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {contact?.name?.charAt(0)?.toUpperCase()}
        </Text>
      </View>

      <Text style={styles.name}>{contact?.name}</Text>
      <Text style={styles.phone}>{contact?.phone}</Text>
      <Text style={styles.email}>{contact?.email}</Text>

      {/* 📞 CALL BUTTON */}
      <TouchableOpacity
        style={styles.callBtn}
        onPress={makeCall}
      >
        <Text style={styles.btnText}>Call</Text>
      </TouchableOpacity>

      {/* EDIT */}
      <TouchableOpacity
        style={styles.editBtn}
        onPress={() =>
          navigation.navigate("EditContact", { id })
        }
      >
        <Text style={styles.btnText}>Edit</Text>
      </TouchableOpacity>

      {/* DELETE */}
      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={handleDelete}
      >
        <Text style={styles.btnText}>Delete</Text>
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
    alignItems: "center",
    backgroundColor: "#F1F5F9",
    paddingTop: 50,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#6366F1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    elevation: 5,
  },
  avatarText: {
    color: "#fff",
    fontSize: 40,
    fontWeight: "bold",
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
  },
  phone: {
    fontSize: 18,
    color: "gray",
    marginTop: 5,
  },
  email: {
    fontSize: 16,
    marginBottom: 25,
  },
  callBtn: {
    backgroundColor: "#22C55E",
    padding: 15,
    width: "80%",
    borderRadius: 12,
    marginBottom: 10,
  },
  editBtn: {
    backgroundColor: "#6366F1",
    padding: 15,
    width: "80%",
    borderRadius: 12,
    marginBottom: 10,
  },
  deleteBtn: {
    backgroundColor: "#EF4444",
    padding: 15,
    width: "80%",
    borderRadius: 12,
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});
