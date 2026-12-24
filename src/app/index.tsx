import { router } from "expo-router";
import { useState } from "react";
import { Button, FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import MatchRow, { Match } from "../components/MatchRow";

export default function Index() {
  const [matches, setMatches] = useState<Match[]>([
    { id: "1", home: "Arsenal", away: "Chelsea", kickoff: "17:30", followed: false },
    { id: "2", home: "Liverpool", away: "Tottenham", kickoff: "20:00", followed: false },
    { id: "3", home: "Real Madrid", away: "Barcelona", kickoff: "00:30", followed: false },
    { id: "4", home: "Man City", away: "Man United", kickoff: "18:00", followed: false },
    { id: "5", home: "Newcastle", away: "Aston Villa", kickoff: "15:30", followed: false },
    { id: "6", home: "Everton", away: "West Ham", kickoff: "20:30", followed: false },
    { id: "7", home: "Brighton", away: "Fulham", kickoff: "17:30", followed: false },
    { id: "8", home: "Bayern Munich", away: "Dortmund", kickoff: "23:00", followed: false },
    { id: "9", home: "Leverkusen", away: "RB Leipzig", kickoff: "20:00", followed: false },
    { id: "10", home: "Atlético Madrid", away: "Sevilla", kickoff: "01:30", followed: false },
    { id: "11", home: "Valencia", away: "Villarreal", kickoff: "22:45", followed: false },
    { id: "12", home: "Inter", away: "AC Milan", kickoff: "01:15", followed: false },
    { id: "13", home: "Juventus", away: "Napoli", kickoff: "22:30", followed: false },
    { id: "14", home: "Roma", away: "Lazio", kickoff: "19:30", followed: false },
    { id: "15", home: "PSG", away: "Marseille", kickoff: "01:15", followed: false },
    { id: "16", home: "Lyon", away: "Monaco", kickoff: "21:30", followed: false },
    { id: "17", home: "Ajax", away: "PSV", kickoff: "19:00", followed: false },
    { id: "18", home: "Benfica", away: "Porto", kickoff: "02:00", followed: false },
    { id: "19", home: "Celtic", away: "Rangers", kickoff: "18:00", followed: false },
    { id: "20", home: "Galatasaray", away: "Fenerbahçe", kickoff: "22:30", followed: false },
  ]);

  const [home, setHome] = useState("");
  const [away, setAway] = useState("");

  const [filter, setFilter] = useState<"all" | "following">("all");
  const visibleMatches = filter === "all" ? matches : matches.filter((m) => m.followed);

  const addMatch = () => {
    if (home.trim() === "" || away.trim() === "") return;

    const newMatch: Match = {
      id: Date.now().toString(),
      home: home.trim(),
      away: away.trim(),
      kickoff: "TBD",
      followed: false,
    };

    setMatches([newMatch, ...matches]);
    setHome("");
    setAway("");
  };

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
      <View style={styles.inputRow}>
        <TextInput style={styles.input} placeholder="Home team" value={home} onChangeText={setHome} />
        <TextInput style={styles.input} placeholder="Away team" value={away} onChangeText={setAway} />
        <Button title="Add match" onPress={addMatch} />
      </View>
      <View style={styles.filterRow}>
        {(["all", "following"] as const).map((option) => (
          <Pressable
            key={option}
            style={[styles.chip, filter === option && styles.chipActive]}
            onPress={() => setFilter(option)}
          >
            <Text>{option}</Text>
          </Pressable>
        ))}
      </View>
      <FlatList
        data={visibleMatches}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MatchRow
            match={item}
            onPress={() => router.push({ pathname: "/match/[id]", params: { id: item.id, home: item.home, away: item.away, kickoff: item.kickoff } })}
            onLongPress={()=>toggleFollow(item.id)}
          />
        )}
        ListEmptyComponent={<Text>No followed matches yet</Text>}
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
  inputRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 5,
    backgroundColor: "white",
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 10,
  },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 16,
    backgroundColor: "#e0e0e0",
  },
  chipActive: {
    backgroundColor: "#4CAF50",
  },
});