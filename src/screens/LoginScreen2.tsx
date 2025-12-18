import React from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Keyboard, TouchableWithoutFeedback } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type Props = {
  navigation: NativeStackNavigationProp<any>;
}

export default function LoginScreen2({ navigation }: Props) {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <View style={styles.container}>
      <Text style={styles.title}>Sign up</Text>
    
      {/* Email */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#888"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      {/* Surname */}
      <TextInput
        style={styles.input}
        placeholder="Surname"
        placeholderTextColor="#888"
      />

      {/* Password */}
      <View style={styles.passwordWrapper}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry
        />
        <Text style={styles.infoIcon}>ⓘ</Text>
      </View>

      {/* Sign up button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("HomeScreen")}
      >
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      {/* Redirect to login */}
      <View style={styles.bottomRow}>
        <Text style={styles.bottomText}>Do you already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate("LoginScreen")}>
          <Text style={styles.bottomLink}>Log in</Text>
        </TouchableOpacity>
      </View>
    </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 26,
    fontWeight: "600",
    marginBottom: 25,
  },

  input: {
    width: "85%",
    backgroundColor: "#fff",
    paddingVertical: 18,
    paddingHorizontal: 15,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 0.2,
  },

  passwordWrapper: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 0.2,
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 18,
    fontSize: 16,
  },

  infoIcon: {
    fontSize: 18,
    opacity: 0.5,
    marginLeft: 10,
  },

  button: {
    marginTop: 30,
    backgroundColor: "#8B5CF6",
    width: 300,
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },

  buttonText: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },

  bottomRow: {
    flexDirection: "row",
    marginTop: 20,
  },

  bottomText: {
    fontSize: 16,
    color: "gray",
  },

  bottomLink: {
    fontWeight: "bold",
    fontSize: 16,
  },
});
