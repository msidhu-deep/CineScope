// FavoritesScreen.js - the movies the user saved
import { useContext } from "react";
import { FlatList, StyleSheet } from "react-native";

import MovieCard from "../components/MovieCard";
import ErrorMessage from "../components/ErrorMessage";
import { FavoritesContext } from "../context/FavoritesContext";
import colors from "../src/colors";

export default function FavoritesScreen({ navigation }) {
  const { favorites } = useContext(FavoritesContext);

  if (favorites.length === 0) {
    return (
      <ErrorMessage message="No favorites yet. Open a movie and tap the heart button." />
    );
  }

  return (
    <FlatList
      style={styles.screen}
      data={favorites}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <MovieCard
          movie={item}
          onPress={() =>
            navigation.navigate("MovieDetails", { movieId: item.id })
          }
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16 },
});
