import React from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Keyboard, TouchableWithoutFeedback, } from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { NavigationContainerProps } from "@react-navigation/native";

type Props = {
  navigation: NativeStackNavigationProp<any>;
}

export default function LoginScreen({ navigation }: Props) {
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <View style={styles.container}>
      <Text style={styles.title}>Log in</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#888"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <View style={styles.passwordWrapper}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Password"
          placeholderTextColor="#888"
          secureTextEntry
        />
        <Text style={styles.infoIcon}>ⓘ</Text>
      </View>

      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => navigation.navigate("HomeScreen")}
      >
        <Text style={styles.loginText}>Login</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={{ fontSize: 16, color: "gray" }}>Don’t you have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate("LoginScreen2")}>
          <Text style={{ fontWeight: "bold", fontSize: 16 }}>Sign up</Text>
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
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 35,
  },

  input: {
    width: "90%",
    backgroundColor: "#fff",
    paddingVertical: 16,
    paddingHorizontal: 15,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 0.2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },

  passwordWrapper: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    marginBottom: 20,
    borderWidth: 0.2,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 16,
  },

  infoIcon: {
    fontSize: 18,
    opacity: 0.5,
  },

  loginButton: {
    backgroundColor: "#8B5CF6",
    width: "90%",
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 15,
    marginTop: 10,

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },

  loginText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },

  footer: {
    flexDirection: "row",
    marginTop: 40,
  },
});
