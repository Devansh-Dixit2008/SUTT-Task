import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";

type MatchStatus = "NOT STARTED" | "LIVE" | "FT";

export default function Index() {
  const [homeScore, setHomeScore] = useState(0);
  const [awayScore, setAwayScore] = useState(0);
  const [homeYellowCards, setHomeYellowCards] = useState(0);
  const [awayYellowCards, setAwayYellowCards] = useState(0);
  const [homeRedCards, setHomeRedCards] = useState(0);
  const [awayRedCards, setAwayRedCards] = useState(0);
  const [status, setStatus] = useState<MatchStatus>("NOT STARTED");

  const isLive = status === "LIVE";
  const isAbandoned = homeRedCards >= 5 || awayRedCards >= 5;
  const canPlay = isLive && !isAbandoned;

  function advanceStatus() {
    if (status === "NOT STARTED") setStatus("LIVE");
    else if (status === "LIVE") setStatus("FT");
  }

  function giveHomeYellow() {
    setHomeYellowCards(homeYellowCards + 1);
    if (homeYellowCards % 2 === 1) setHomeRedCards(homeRedCards + 1);
  }
  function giveAwayYellow() {
    setAwayYellowCards(awayYellowCards + 1);
    if (awayYellowCards % 2 === 1) setAwayRedCards(awayRedCards + 1);
  }

  function reset() {
    setHomeScore(0);
    setAwayScore(0);
    setHomeYellowCards(0);
    setAwayYellowCards(0);
    setHomeRedCards(0);
    setAwayRedCards(0);
    setStatus("NOT STARTED");
  }

  const statusButtonLabel =
    status === "NOT STARTED" ? "KICK OFF" : status === "LIVE" ? "FULL TIME" : "MATCH OVER";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚽ Matchday</Text>
      <Text style={[styles.status, isLive && styles.live]}>{status}</Text>

      <View style={styles.cardsLine}>
        <View style={styles.cardGroup}>
          <Text style={styles.yellow}>🟨 {homeYellowCards}</Text>
          <Text style={styles.red}>🟥 {homeRedCards}</Text>
        </View>
        <View style={styles.cardGroup}>
          <Text style={styles.yellow}>🟨 {awayYellowCards}</Text>
          <Text style={styles.red}>🟥 {awayRedCards}</Text>
        </View>
      </View>
      <Text style={styles.score}>
        Arsenal {homeScore} - {awayScore} Chelsea
      </Text>
      {isAbandoned && <Text style={styles.live}>Match abandoned</Text>}

      <Button title="Arsenal scores" onPress={() => setHomeScore(homeScore + 1)} disabled={!canPlay} />
      <Button title="Chelsea scores" onPress={() => setAwayScore(awayScore + 1)} disabled={!canPlay} />
      <Button title="Arsenal yellow" onPress={giveHomeYellow} disabled={!canPlay} color="goldenrod" />
      <Button title="Chelsea yellow" onPress={giveAwayYellow} disabled={!canPlay} color="goldenrod" />
      <Button title="Arsenal red" onPress={() => setHomeRedCards(homeRedCards + 1)} disabled={!canPlay} color="red" />
      <Button title="Chelsea red" onPress={() => setAwayRedCards(awayRedCards + 1)} disabled={!canPlay} color="red" />

      <Button title={statusButtonLabel} onPress={advanceStatus} disabled={status === "FT"} color="green" />
      <Button title="Reset" onPress={reset} color="red" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
  },
  status: {
    fontSize: 14,
    fontWeight: "600",
    color: "gray",
  },
  live: {
    color: "red",
  },
  score: {
    fontSize: 32,
  },
  yellow: { color: "goldenrod", fontWeight: "bold" },
  red: { color: "red", fontWeight: "bold" },
  cardsLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "stretch",
    paddingHorizontal: 24,
  },
  cardGroup: {
    flexDirection: "row",
    gap: 12,
  },
});