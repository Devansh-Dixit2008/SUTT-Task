import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function MatchScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { home } = useLocalSearchParams<{ home: string }>();
  const { away } = useLocalSearchParams<{ away: string }>();
  const { kickoff } = useLocalSearchParams<{ kickoff: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Match #{id}</Text>
      <Text style={styles.title}> {home} v/s {away}</Text>
      <Text style={styles.title}> {kickoff}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "bold" },
});