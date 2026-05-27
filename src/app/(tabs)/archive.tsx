import { View, Text, StyleSheet } from "react-native";

export default function ArchiveScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Archive Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f0f",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "white",
    fontSize: 24,
  },
});