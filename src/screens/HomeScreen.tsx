import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  FlatList,
  TouchableOpacity,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import React, { useState } from "react";
import EvilIcons from "@expo/vector-icons/EvilIcons";

// COMPONENT importları
import BookItem from "../../src/components/BookItem";
import { categories } from "../../src/components/Categories";
import { Books } from "../../src/components/Books";

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View style={styles.container}>

        {/* Üst Profil Alanı */}
        <View style={styles.header}>
          <View>
            <Text style={styles.hello}>Merhaba</Text>
            <Text style={styles.username}>Emirhan</Text>
          </View>
          <TouchableOpacity style={{ marginLeft: "auto" }}>
            <Image
              style={styles.profileImage}
              source={require("../../assets/user.jpg")}
            />
          </TouchableOpacity>
        </View>

        {/* Arama Kutusu */}
        <View style={styles.searchBox}>
          <EvilIcons name="search" size={28} color="black" style={styles.searchIcon} />
          <TextInput
            placeholder="Search"
            placeholderTextColor="#888"
            style={styles.searchInput}
          />
        </View>

        {/* Kategori Listesi */}
        <View style={{ marginTop: 30 }}>
          <FlatList
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingLeft: 20, gap: 20 }}
            keyExtractor={(item) => item}
            renderItem={({ item }) => {
              const isSelected = selectedCategory === item;

              return (
                <TouchableOpacity
                  onPress={() => setSelectedCategory(item)}
                  style={[
                    styles.categoryButton,
                    { backgroundColor: isSelected ? "#8B5CF6" : "rgba(185,185,185,0.2)" },
                  ]}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      color: isSelected ? "#fff" : "#000",
                    }}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>

        {/* Kitap Listesi — DÜZELTİLMİŞ */}
        <FlatList
          data={Books}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <BookItem item={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingTop: 20,
            paddingBottom: 150,
          }}
          style={{ marginTop: 20, flex: 1 }}
        />

      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fFF",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    padding: 35,
    marginTop: 50,
  },

  hello: { fontSize: 25, fontWeight: "500" },
  username: { fontSize: 26, fontWeight: "600" },

  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 80,
    marginLeft: "auto",
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(185,185,185,0.2)",
    borderRadius: 12,
    paddingHorizontal: 15,
    width: "85%",
    alignSelf: "center",
    height: 55,
  },

  searchIcon: { opacity: 0.5, marginRight: 10 },
  searchInput: { flex: 1, fontSize: 16 },

  categoryButton: {
    borderRadius: 15,
    width: 120,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
});
