// SearchBar.js - a box where the user types a movie name
import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../src/colors";

export default function SearchBar({ value, onChangeText, onSubmit }) {
  return (
    <View style={styles.container}>
      <Ionicons name="search" size={20} color={colors.subText} />
      <TextInput
        style={styles.input}
        placeholder="Search movies..."
        placeholderTextColor={colors.subText}
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        returnKeyType="search"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 24,
    paddingHorizontal: 16,
    height: 48,
  },
  input: { flex: 1, marginLeft: 10, color: colors.text, fontSize: 16 },
});
