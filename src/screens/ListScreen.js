import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function ListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>반갑습니다 리스트페이지에요.!</Text>
      <Text style={styles.p}>202517063 유이준입니다 하이요! 잘 안보입니다</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 80,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  p: {
    fontSize: 10,
    backgroundColor: "blue",
  }

});
