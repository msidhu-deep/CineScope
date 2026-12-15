// MovieDetailsScreen.js - all the information about one movie
import { useContext } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import useApiData from "../hooks/useApiData";
import { FavoritesContext } from "../context/FavoritesContext";
import { IMAGE_URL } from "../src/api/tmdb";
import colors from "../src/colors";

export default function MovieDetailsScreen({ route }) {
  const { movieId } = route.params;
  // append_to_response gets the cast in the same request
  const {
    data: movie,
    loading,
    error,
  } = useApiData("/movie/" + movieId, {
    append_to_response: "credits",
  });
  const { favorites, dispatch } = useContext(FavoritesContext);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  const isFavorite = favorites.some((item) => item.id === movie.id);
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "N/A";
  const hours = Math.floor(movie.runtime / 60);
  const minutes = movie.runtime % 60;
  const cast = movie.credits.cast.slice(0, 10); // first 10 actors

  // Add or remove the movie from favorites
  function toggleFavorite() {
    if (isFavorite) {
      dispatch({ type: "REMOVE", id: movie.id });
    } else {
      dispatch({
        type: "ADD",
        movie: {
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
          release_date: movie.release_date,
          vote_average: movie.vote_average,
        },
      });
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Poster and basic info side by side */}
      <View style={styles.topRow}>
        {movie.poster_path ? (
          <Image
            source={{ uri: IMAGE_URL + movie.poster_path }}
            style={styles.poster}
          />
        ) : (
          <View style={[styles.poster, styles.noPoster]} />
        )}
        <View style={styles.info}>
          <Text style={styles.title}>{movie.title}</Text>
          <Text style={styles.subText}>
            {year} • {hours}h {minutes}m
          </Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={18} color={colors.accent} />
            <Text style={styles.rating}>
              {movie.vote_average.toFixed(1)} / 10
            </Text>
          </View>
        </View>
      </View>

      {/* Genres */}
      <View style={styles.genreRow}>
        {movie.genres.map((genre) => (
          <View key={genre.id} style={styles.genreChip}>
            <Text style={styles.genreText}>{genre.name}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Overview</Text>
      <Text style={styles.overview}>
        {movie.overview || "No description available."}
      </Text>

      <Text style={styles.sectionTitle}>Cast</Text>
      <FlatList
        data={cast}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.castItem}>
            {item.profile_path ? (
              <Image
                source={{ uri: IMAGE_URL + item.profile_path }}
                style={styles.castPhoto}
              />
            ) : (
              <View style={[styles.castPhoto, styles.noPoster]} />
            )}
            <Text style={styles.castName} numberOfLines={2}>
              {item.name}
            </Text>
          </View>
        )}
      />

      {/* Favorite button */}
      <TouchableOpacity style={styles.favButton} onPress={toggleFavorite}>
        <Ionicons
          name={isFavorite ? "heart" : "heart-outline"}
          size={22}
          color={colors.heart}
        />
        <Text style={styles.favText}>
          {isFavorite ? "Remove from Favorites" : "Add to Favorites"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  topRow: { flexDirection: "row" },
  poster: { width: 130, height: 195, borderRadius: 12 },
  noPoster: { backgroundColor: colors.chip },
  info: { flex: 1, marginLeft: 16, justifyContent: "center" },
  title: { color: colors.text, fontSize: 22, fontWeight: "bold" },
  subText: { color: colors.subText, marginTop: 6 },
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  rating: {
    color: colors.text,
    marginLeft: 6,
    fontWeight: "bold",
    fontSize: 16,
  },
  genreRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 16 },
  genreChip: {
    backgroundColor: colors.chip,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 14,
    marginRight: 8,
    marginBottom: 8,
  },
  genreText: { color: colors.text, fontSize: 12 },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 8,
  },
  overview: { color: colors.subText, fontSize: 15, lineHeight: 22 },
  castItem: { width: 80, marginRight: 12, alignItems: "center" },
  castPhoto: { width: 70, height: 70, borderRadius: 35 },
  castName: {
    color: colors.text,
    fontSize: 11,
    textAlign: "center",
    marginTop: 6,
  },
  favButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.accent,
    padding: 14,
    borderRadius: 26,
    marginTop: 28,
    marginBottom: 20,
  },
  favText: {
    color: colors.background,
    fontWeight: "bold",
    fontSize: 16,
    marginLeft: 8,
  },
});
