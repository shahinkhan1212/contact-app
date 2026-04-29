import React, { useEffect, useState } from "react";
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput
} from "react-native";
import api from "../services/api";

export default function ContactListScreen({ navigation }) {

  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  const getContacts = async () => {
    try {
      const res = await api.get("/contacts");
      setContacts(res.data);
      setFiltered(res.data);
    } catch (err) {
      console.log("CONTACT ERROR:", err.message);
    }
  };

  useEffect(() => {
    getContacts();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", () => {
      getContacts();
    });
    return unsubscribe;
  }, [navigation]);

  // 🔍 Search Filter
  const handleSearch = (text) => {
    setSearch(text);
    const filteredData = contacts.filter(item =>
      item.name.toLowerCase().includes(text.toLowerCase()) ||
      item.phone.includes(text)
    );
    setFiltered(filteredData);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("ContactDetail", {
          id: item._id
        })
      }
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {item.name?.charAt(0).toUpperCase()}
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.phone}>{item.phone}</Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>

      {/* 🔍 Search Bar */}
      <TextInput
        style={styles.search}
        placeholder="Search name or number"
        value={search}
        onChangeText={handleSearch}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 10 }}
        showsVerticalScrollIndicator={false}
      />

      {/* ➕ Dial New Number Button */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("AddContact")}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  search: {
    backgroundColor: "#fff",
    margin: 10,
    padding: 12,
    borderRadius: 12,
    elevation: 2,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    elevation: 3,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#6366F1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 15,
  },
  avatarText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
  },
  phone: {
    color: "gray",
    marginTop: 2,
  },
  arrow: {
    fontSize: 28,
    color: "#ccc",
  },
  fab: {
    position: "absolute",
    bottom: 20,
    right: 20,
    backgroundColor: "#22C55E",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
  fabText: {
    color: "#fff",
    fontSize: 30,
  },
});
