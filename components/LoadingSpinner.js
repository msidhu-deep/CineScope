// LoadingSpinner.js - shows a spinning circle while data loads
import { View, ActivityIndicator, StyleSheet } from "react-native";
import colors from "../src/colors";

export default function LoadingSpinner() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.accent} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
  },
});
