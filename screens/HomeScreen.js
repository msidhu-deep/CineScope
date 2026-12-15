// HomeScreen.js - the first screen: search bar, category buttons,
// a Featured row, and a Trending Now grid.
import { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import PosterCard from "../components/PosterCard";
import ErrorMessage from "../components/ErrorMessage";
import useApiData from "../hooks/useApiData";
import colors from "../src/colors";

// The category buttons. The one you tap changes the Featured row.
const categories = [
  { label: "Trending", endpoint: "/trending/movie/week" },
  { label: "Popular", endpoint: "/movie/popular" },
  { label: "Top Rated", endpoint: "/movie/top_rated" },
];

export default function HomeScreen({ navigation }) {
  const [searchText, setSearchText] = useState("");
  const [selected, setSelected] = useState(categories[0]);

  // Work out the card size so two cards fit side by side
  const { width } = useWindowDimensions();
  const cardWidth = (width - 32 - 12) / 2;

  // Two API calls: one for Featured, one for Trending Now
  const featured = useApiData(selected.endpoint);
  const trending = useApiData("/trending/movie/day");

  // Go to the list screen with the search results
  function handleSearch() {
    const text = searchText.trim();
    if (text === "") {
      return;
    }
    navigation.navigate("MovieList", {
      title: 'Results for "' + text + '"',
      endpoint: "/search/movie",
      params: { query: text },
    });
  }

  function openDetails(movie) {
    navigation.navigate("MovieDetails", { movieId: movie.id });
  }

  function openTrendingList() {
    navigation.navigate("MovieList", {
      title: "Trending Now",
      endpoint: "/trending/movie/day",
      params: {},
    });
  }

  // Everything above the grid (search, buttons, Featured row)
  const topPart = (
    <View>
      <Header />
      <SearchBar
        value={searchText}
        onChangeText={setSearchText}
        onSubmit={handleSearch}
      />

      {/* Category buttons */}
      <View style={styles.categoryRow}>
        {categories.map((category) => {
          const isActive = category.label === selected.label;
          return (
            <TouchableOpacity
              key={category.label}
              style={[styles.chip, isActive && styles.chipActive]}
              onPress={() => setSelected(category)}
            >
              <Text
                style={[styles.chipText, isActive && styles.chipTextActive]}
              >
                {category.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Featured row */}
      <Text style={styles.sectionTitle}>Featured</Text>
      {featured.loading && (
        <View style={styles.box}>
          <ActivityIndicator size="large" color={colors.accent} />
        </View>
      )}
      {featured.error && (
        <View style={styles.box}>
          <ErrorMessage message={featured.error} />
        </View>
      )}
      {!featured.loading && featured.data && (
        <FlatList
          data={featured.data.results.slice(0, 10)}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.featuredItem}>
              <PosterCard
                movie={item}
                width={130}
                height={190}
                titleInside={true}
                onPress={() => openDetails(item)}
              />
            </View>
          )}
        />
      )}

      {/* Title of the grid */}
      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitleNoMargin}>Trending Now</Text>
        <TouchableOpacity onPress={openTrendingList}>
          <Text style={styles.seeAll}>See all {">"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Shown when the grid has no movies yet
  const emptyPart = trending.loading ? (
    <View style={styles.box}>
      <ActivityIndicator size="large" color={colors.accent} />
    </View>
  ) : trending.error ? (
    <View style={styles.box}>
      <ErrorMessage message={trending.error} />
    </View>
  ) : null;

  const gridMovies = trending.data ? trending.data.results.slice(0, 10) : [];

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <FlatList
        data={gridMovies}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        columnWrapperStyle={styles.gridRow}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={topPart}
        ListEmptyComponent={emptyPart}
        renderItem={({ item }) => (
          <PosterCard
            movie={item}
            width={cardWidth}
            height={cardWidth * 1.3}
            titleInside={false}
            onPress={() => openDetails(item)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 16, paddingBottom: 24 },
  categoryRow: { flexDirection: "row", marginTop: 16 },
  chip: {
    backgroundColor: colors.chip,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 18,
    marginRight: 10,
  },
  chipActive: { backgroundColor: colors.accent },
  chipText: { color: colors.subText, fontWeight: "bold" },
  chipTextActive: { color: colors.background },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitleNoMargin: {
    color: colors.text,
    fontSize: 20,
    fontWeight: "bold",
  },
  sectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 12,
  },
  seeAll: { color: colors.subText, fontSize: 14 },
  featuredItem: { marginRight: 12 },
  box: { height: 150, justifyContent: "center" },
  gridRow: { justifyContent: "space-between", marginBottom: 16 },
});
