// MovieListScreen.js - a list of movies (search results or a category)
import { FlatList, StyleSheet } from "react-native";

import MovieCard from "../components/MovieCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import useApiData from "../hooks/useApiData";

export default function MovieListScreen({ navigation, route }) {
  // These were sent from the Home screen
  const { endpoint, params } = route.params;
  const { data, loading, error } = useApiData(endpoint, params);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  const movies = data.results;

  if (movies.length === 0) {
    return <ErrorMessage message="No movies found. Try another search." />;
  }

  return (
    <FlatList
      data={movies}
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
  list: { padding: 16 },
});
