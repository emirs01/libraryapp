import { StyleSheet, Text, ActivityIndicator } from "react-native";
import React, { useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

type Prop = {
  navigation: NativeStackNavigationProp<any>;
};

export default function SplashScreen({ navigation }: Prop) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace("LoginPage1");
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LinearGradient
      colors={["#6366F1", "#8B5CF6"]}
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
    >
      <Ionicons name="book" size={80} color="white" />

      <Text
        style={{
          fontSize: 32,
          color: "white",
          fontWeight: "bold",
          marginTop: 20,
        }}
      >
        Library
      </Text>

      <ActivityIndicator
        size="large"
        color="rgba(255, 255, 255, 0.68)"
        style={{ marginTop: 200 }}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({});
