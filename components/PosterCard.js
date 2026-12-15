// PosterCard.js - a movie poster with a rating badge on top.
// If titleInside is true, the title is drawn on the poster (Featured row).
// Otherwise the title and year are shown under the poster (Trending grid).
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { IMAGE_URL } from "../src/api/tmdb";
import colors from "../src/colors";

export default function PosterCard({
  movie,
  width,
  height,
  titleInside,
  onPress,
}) {
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "0.0";

  return (
    <TouchableOpacity style={{ width: width }} onPress={onPress}>
      <View>
        {movie.poster_path ? (
          <Image
            source={{ uri: IMAGE_URL + movie.poster_path }}
            style={[styles.poster, { width: width, height: height }]}
          />
        ) : (
          <View
            style={[
              styles.poster,
              styles.noPoster,
              { width: width, height: height },
            ]}
          />
        )}

        {/* Rating badge (placed on top of the poster with position: absolute) */}
        <View style={styles.badge}>
          <Ionicons name="star" size={12} color={colors.accent} />
          <Text style={styles.badgeText}>{rating}</Text>
        </View>

        {/* Title on the poster */}
        {titleInside && (
          <View style={styles.titleOverlay}>
            <Text style={styles.overlayText} numberOfLines={1}>
              {movie.title}
            </Text>
          </View>
        )}
      </View>

      {/* Title and year under the poster */}
      {!titleInside && (
        <View>
          <Text style={styles.title} numberOfLines={1}>
            {movie.title}
          </Text>
          <Text style={styles.year}>{year}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  poster: { borderRadius: 14 },
  noPoster: { backgroundColor: colors.chip },
  badge: {
    position: "absolute",
    top: 8,
    right: 8,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.75)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  badgeText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: "bold",
    marginLeft: 4,
  },
  titleOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.55)",
    padding: 8,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
  },
  overlayText: { color: colors.text, fontWeight: "bold", fontSize: 12 },
  title: { color: colors.text, fontWeight: "bold", fontSize: 14, marginTop: 8 },
  year: { color: colors.subText, fontSize: 12, marginTop: 2 },
});
