// MovieCard.js - one movie in a list (poster, title, year, rating)
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { IMAGE_URL } from "../src/api/tmdb";
import colors from "../src/colors";

export default function MovieCard({ movie, onPress }) {
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "0.0";

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {movie.poster_path ? (
        <Image
          source={{ uri: IMAGE_URL + movie.poster_path }}
          style={styles.poster}
        />
      ) : (
        <View style={[styles.poster, styles.noPoster]}>
          <Text style={styles.noPosterText}>No image</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {movie.title}
        </Text>
        <Text style={styles.year}>{year}</Text>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={16} color={colors.accent} />
          <Text style={styles.rating}>{rating} / 10</Text>
        </View>
      </View>

      <Ionicons name="chevron-forward" size={22} color={colors.subText} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
  },
  poster: { width: 70, height: 100, borderRadius: 8 },
  noPoster: {
    backgroundColor: colors.chip,
    justifyContent: "center",
    alignItems: "center",
  },
  noPosterText: { color: colors.subText, fontSize: 11 },
  info: { flex: 1, marginLeft: 12 },
  title: { color: colors.text, fontSize: 16, fontWeight: "bold" },
  year: { color: colors.subText, marginTop: 4 },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  rating: { color: colors.text, marginLeft: 6, fontWeight: "bold" },
});
