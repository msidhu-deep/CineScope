// App.js - the starting point of the app. It sets up navigation between screens.
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

import HomeScreen from "./screens/HomeScreen";
import MovieListScreen from "./screens/MovieListScreen";
import MovieDetailsScreen from "./screens/MovieDetailsScreen";
import FavoritesScreen from "./screens/FavoritesScreen";
import { FavoritesProvider } from "./context/FavoritesContext";
import colors from "./src/colors";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// The bottom tab bar with two tabs: Home and Favorites
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        sceneStyle: { backgroundColor: colors.background },
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.border,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.subText,
        tabBarIcon: ({ color, size }) => (
          <Ionicons
            name={route.name === "Home" ? "home" : "heart"}
            size={size}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    // FavoritesProvider lets every screen use the favorites list
    <FavoritesProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.text,
            contentStyle: { backgroundColor: colors.background },
            headerBackButtonDisplayMode: "minimal", // NEW: shows only the arrow, no "Tabs" text
          }}
        >
          <Stack.Screen
            name="Tabs"
            component={Tabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="MovieList"
            component={MovieListScreen}
            options={({ route }) => ({ title: route.params.title })}
          />
          <Stack.Screen
            name="MovieDetails"
            component={MovieDetailsScreen}
            options={{ title: "Movie Details" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
}
