import React, { useState } from "react";
import { 
  View, 
  Text, 
  ScrollView, 
  Dimensions, 
  TouchableOpacity,
  NativeSyntheticEvent,
  NativeScrollEvent
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { StatusBar } from 'expo-status-bar';
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

const { width } = Dimensions.get("window");

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export default function LoginPage1({ navigation }: Props) {
  const [activePage, setActivePage] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    const page = Math.round(scrollX / width);
    setActivePage(page);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <StatusBar style="dark" />

      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {/* --- PAGE 1 --- */}
        <View
          style={{
            width: width,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons name="library-outline" size={80} color="black" />
          <Text style={{ fontSize: 30, fontWeight: "bold", textAlign: "center" }}>
            Discover Thousands of Books
          </Text>

          <View style={{ justifyContent: "center", alignItems: "center" }}>
            <Text
              style={{
                fontSize: 20,
                color: "gray",
                marginTop: 20,
                lineHeight: 30,
                textAlign: "center",
                width: width * 0.8,
              }}
            >
              You can search for and find your favorite books and enjoy reading them.
            </Text>
          </View>
        </View>

        {/* --- PAGE 2 --- */}
        <View
          style={{
            width: width,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons name="book-outline" size={80} color="black" />
          <Text style={{ fontSize: 30, fontWeight: "bold" }}>
            Create Your Reading List
          </Text>

          <Text
            style={{
              fontSize: 20,
              color: "gray",
              marginTop: 20,
              lineHeight: 30,
              textAlign: "center",
              width: width * 0.8,
            }}
          >
            You can create your own personalized reading lists and track your progress.
          </Text>
        </View>

        {/* --- PAGE 3 --- */}
        <View
          style={{
            width: width,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Ionicons name="scan-outline" size={80} color="black" />
          <Text style={{ fontSize: 30, fontWeight: "bold" }}>
            Quickly Scan Books
          </Text>

          <Text
            style={{
              fontSize: 20,
              color: "gray",
              marginTop: 20,
              lineHeight: 30,
              textAlign: "center",
              width: width * 0.8,
            }}
          >
            You can quickly get information by scanning the QR codes on the books.
          </Text>

          <TouchableOpacity
            style={{
              top: 150,
              backgroundColor: "#8B5CF6",
              width: 200,
              height: 50,
              justifyContent: 'center',
              borderRadius: 15,
              shadowColor: "#000",
              shadowOpacity: 0.25,
              shadowRadius: 6,
              elevation: 6,
              alignItems: "center"
            }}
            onPress={() => navigation.navigate("LoginScreen")}
          >
            <Text style={{ color: "white", fontSize: 20, textAlign: "center", fontWeight: "bold" }}>
              Get Started
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* PAGE INDICATOR */}
      <View
        style={{
          position: "absolute",
          bottom: 80,
          width: "100%",
          flexDirection: "row",
          justifyContent: "center",
          gap: 8,
        }}
      >
        {[0, 1, 2].map((i) => (
          <View
            key={i}
            style={{
              width: activePage === i ? 20 : 10,
              height: 10,
              borderRadius: 10,
              backgroundColor: activePage === i ? "black" : "#ccc",
            }}
          />
        ))}
      </View>
    </View>
  );
}
