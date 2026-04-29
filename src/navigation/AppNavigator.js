import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { TouchableOpacity, Text } from "react-native";


import LoginScreen from "../screens/LoginScreen";
import ContactListScreen from "../screens/ContactListScreen";
import ContactDetailScreen from "../screens/ContactDetailScreen";
import EditContactScreen from "../screens/EditContactScreen";
import AddContactScreen from "../screens/AddContactScreen";
import SettingsScreen from "../screens/SettingsScreen";


const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} />
       <Stack.Screen
            name="ContactList"
            component={ContactListScreen}
            options={({ navigation }) => ({
              title: "Contacts",
              headerRight: () => (
                <TouchableOpacity
                  onPress={() => navigation.navigate("Settings")}
                  style={{ marginRight: 15 }}
                >
                  <Text style={{ fontSize: 22 }}>⚙️</Text>
                </TouchableOpacity>
              )
            })}
          />
      <Stack.Screen name="ContactDetail" component={ContactDetailScreen} />
      <Stack.Screen name="AddContact" component={AddContactScreen} />
       <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: "Settings" }}
        />

      <Stack.Screen
  name="EditContact"
  component={EditContactScreen}
/>

    </Stack.Navigator>
  );
}
