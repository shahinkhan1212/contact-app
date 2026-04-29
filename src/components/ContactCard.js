import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image
} from "react-native";

export default function ContactCard({ item, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      
      <Image
        source={{
          uri: item.image
            ? item.image
            : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
        }}
        style={styles.avatar}
      />

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.phone}>{item.phone}</Text>
      </View>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 12,
    marginVertical: 5,
    backgroundColor: "#fff",
    borderRadius: 10,
    alignItems: "center",
    elevation: 3,
    marginHorizontal: 10
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25
  },
  info: {
    marginLeft: 15
  },
  name: {
    fontSize: 16,
    fontWeight: "bold"
  },
  phone: {
    color: "gray"
  }
});
