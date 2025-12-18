import React, { useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import Feather from '@expo/vector-icons/Feather';


type BookItemProps = {
  item: {
    id: string;
    title: string;
    author: string;
    rating: number;
    image: string;
  };
};

export default function BookItem({ item }: BookItemProps) {
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.bookCard}>

      <Image source={{ uri: item.image }} style={styles.bookImage} />

      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.author}>{item.author}</Text>

        <View style={styles.ratingContainer}>
          <Text>⭐</Text>
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
      </View>

      {/* KALP BUTONU */}
      <TouchableOpacity
        onPress={() => setLiked(!liked)}
        style={{ padding: 6 }}
      >
        {liked ? (
          <AntDesign name="heart" size={24} color="black" />
        ) : (
          <Feather name="heart" size={24} color="rgba(158, 158, 158, 1)" />
        )

        }
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  bookCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 15,
    marginBottom: 15,
    width: "90%",
    alignSelf: "center",
    elevation: 3,
  },

  bookImage: {
    width: 60,
    height: 90,
    borderRadius: 10,
    marginRight: 15,
  },

  title: { fontSize: 16, fontWeight: "600" },
  author: { opacity: 0.6, marginTop: 3 },

  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 5,
  },

  ratingText: { marginLeft: 5, fontSize: 14 },
});
