import { router } from "expo-router";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function IncomingCallScreen() {
  return (
    <View style={styles.container}>
      {/* Avatar */}
      <View style={styles.avatar}>
        <Ionicons name="call" size={50} color="white" />
      </View>

      {/* Caller Info */}
      <Text style={styles.name}>darshan.ai</Text>
      <Text style={styles.status}>Incoming Call...</Text>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        {/* Decline */}
        <TouchableOpacity style={styles.declineButton} onPress={() => router.back()}>n
          <Ionicons name="call" size={32} color="white" />
        </TouchableOpacity>

        {/* Accept */}
        <TouchableOpacity style={styles.acceptButton} onPress={() => router.push("/call-session")}>
          <Ionicons name="call" size={32} color="white" />
        </TouchableOpacity>
      </View>

      {/* Labels */}
      <View style={styles.labelContainer}>
        <Text style={styles.label}>Decline</Text>
        <Text style={styles.label}>Accept</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "#1f1f1f",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },

  name: {
    color: "white",
    fontSize: 38,
    fontWeight: "bold",
  },

  status: {
    color: "#aaa",
    fontSize: 18,
    marginTop: 10,
    marginBottom: 120,
  },

  buttonContainer: {
    flexDirection: "row",
    gap: 80,
  },

  declineButton: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: "#ff3b30",
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "135deg" }],
  },

  acceptButton: {
    width: 75,
    height: 75,
    borderRadius: 40,
    backgroundColor: "#34c759",
    alignItems: "center",
    justifyContent: "center",
  },

  labelContainer: {
    flexDirection: "row",
    gap: 90,
    marginTop: 20,
  },

  label: {
    color: "white",
    fontSize: 16,
  },
});