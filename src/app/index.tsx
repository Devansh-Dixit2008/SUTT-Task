import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

type Match = {
  id: string;
  home: string;
  away: string;
  kickoff: string;
  followed: boolean;
};

export default function Index() {
  const [matches, setMatches] = useState<Match[]>([
    { id: "1", home: "Arsenal", away: "Chelsea", kickoff: "17:30", followed: false },
    { id: "2", home: "Liverpool", away: "Tottenham", kickoff: "20:00", followed: false },
    { id: "3", home: "Real Madrid", away: "Barcelona", kickoff: "00:30", followed: false },
  ]);

  const toggleFollow = (matchId: string) => {
    setMatches(
      matches.map((match) =>
        match.id === matchId ? { ...match, followed: !match.followed } : match
      )
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Today's Matches</Text>

      <FlatList
        data={matches}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable style={styles.matchRow} onPress={() => toggleFollow(item.id)}>
            <Text style={styles.teams}>
              {item.home} vs {item.away}
            </Text>
            <Text style={styles.kickoff}>
              {item.followed ? "★" : "☆"} {item.kickoff}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  matchRow: {
    backgroundColor: "white",
    padding: 15,
    marginVertical: 5,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  teams: {
    fontSize: 16,
    color: "#333",
  },
  kickoff: {
    fontSize: 14,
    color: "#666",
  },
});