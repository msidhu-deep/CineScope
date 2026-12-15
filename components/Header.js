// Header.js - the app name at the top of the Home screen
import { View, Text, StyleSheet } from "react-native";
import colors from "../src/colors";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Cine<Text style={styles.accent}>Scope</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: 12 },
  title: { fontSize: 28, fontWeight: "bold", color: colors.text },
  accent: { color: colors.accent },
});
