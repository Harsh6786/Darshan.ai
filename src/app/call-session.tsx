import { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function CallSessionScreen() {
  const [recording, setRecording] = useState(null);
  const [timer, setTimer] = useState(0);

  const intervalRef = useRef<any>(null);

  useEffect(() => {

    intervalRef.current = setInterval(() => {
      setTimer((prev) => prev + 1);
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);


  function formatTime(seconds: number) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Ionicons name="mic" size={60} color="white" />
      </View>

      <Text style={styles.name}>darshan.ai</Text>

      <Text style={styles.status}>Listening...</Text>

      <Text style={styles.timer}>
        {formatTime(timer)}
      </Text>

      <TouchableOpacity
        style={styles.endButton}
        onPress={() => router.back()}
      >
        <Ionicons
          name="call"
          size={35}
          color="white"
          style={{ transform: [{ rotate: "135deg" }] }}
        />
      </TouchableOpacity>

      <Text style={styles.endText}>End Call</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },

  avatar: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#1c1c1e",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },

  name: {
    color: "white",
    fontSize: 38,
    fontWeight: "bold",
  },

  status: {
    color: "#4ade80",
    fontSize: 18,
    marginTop: 10,
  },

  timer: {
    color: "#888",
    fontSize: 28,
    marginTop: 20,
    marginBottom: 120,
  },

  endButton: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#ff3b30",
    justifyContent: "center",
    alignItems: "center",
  },

  endText: {
    color: "white",
    marginTop: 20,
    fontSize: 18,
  },
});