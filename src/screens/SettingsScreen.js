import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  TextInput
} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

export default function SettingsScreen({ navigation }) {

  const [notification, setNotification] = useState(true);

  const Item = ({ icon, title, sub, onPress }) => (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <View style={styles.left}>
        <Icon name={icon} size={22} color="#4F46E5" />
        <View style={{ marginLeft: 12 }}>
          <Text style={styles.title}>{title}</Text>
          {sub && <Text style={styles.sub}>{sub}</Text>}
        </View>
      </View>
      <Icon name="chevron-forward-outline" size={20} color="#9CA3AF" />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>

      {/* Search */}
      <View style={styles.search}>
        <Icon name="search-outline" size={20} />
        <TextInput placeholder="Search Settings" />
      </View>

      {/* Profile */}
      <TouchableOpacity style={styles.profile}>
        <Icon name="person-circle-outline" size={50} color="#4F46E5" />
        <View style={{ marginLeft: 10 }}>
          <Text style={styles.name}>Shahin Khan</Text>
          <Text style={styles.email}>View Profile</Text>
        </View>
      </TouchableOpacity>

      {/* Account */}
      <Text style={styles.heading}>Account</Text>

      <Item icon="person-outline" title="Edit Profile" />
      <Item icon="lock-closed-outline" title="Change Password" />

      {/* Preferences */}
      <Text style={styles.heading}>Preferences</Text>

      <View style={styles.item}>
        <View style={styles.left}>
          <Icon name="notifications-outline" size={22} color="#4F46E5" />
          <Text style={styles.title}>Notifications</Text>
        </View>
        <Switch
          value={notification}
          onValueChange={setNotification}
        />
      </View>

      <Item icon="shield-outline" title="Privacy" />
      <Item icon="help-circle-outline" title="Help Center" />
      <Item icon="information-circle-outline" title="About App" />

      {/* Logout */}
      <TouchableOpacity style={styles.logout}>
        <Icon name="log-out-outline" size={22} color="#EF4444" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
    padding: 15
  },

  search: {
    flexDirection: "row",
    backgroundColor: "#E5E7EB",
    padding: 10,
    borderRadius: 10,
    alignItems: "center"
  },

  profile: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginTop: 20
  },

  name: {
    fontWeight: "bold",
    fontSize: 16
  },

  email: {
    color: "gray"
  },

  heading: {
    marginTop: 20,
    marginBottom: 10,
    color: "#6B7280",
    fontWeight: "bold"
  },

  item: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10
  },

  left: {
    flexDirection: "row",
    alignItems: "center"
  },

  title: {
    marginLeft: 12,
    fontSize: 16
  },

  sub: {
    fontSize: 12,
    color: "gray"
  },

  logout: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 40
  },

  logoutText: {
    marginLeft: 10,
    color: "#EF4444",
    fontWeight: "bold"
  }
});
