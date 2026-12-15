// ErrorMessage.js - shows a message when something goes wrong
import { View, Text, StyleSheet } from "react-native";
import colors from "../src/colors";

export default function ErrorMessage({ message }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: colors.background,
  },
  text: { color: colors.subText, fontSize: 16, textAlign: "center" },
});
