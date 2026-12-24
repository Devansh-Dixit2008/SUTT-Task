import { Pressable, StyleSheet, Text } from "react-native";

export type Match = {
    id: string;
    home: string;
    away: string;
    kickoff: string;
    followed: boolean;
};

type MatchRowProps = {
    match: Match;
    onPress: () => void;
    onLongPress: () => void;
};

export default function MatchRow({ match, onPress, onLongPress }: MatchRowProps) {
    return (
        <Pressable style={styles.matchRow} onPress={onPress} onLongPress={onLongPress}>
            <Text style={styles.teams}>
                {match.home} vs {match.away}
            </Text>
            <Text style={styles.kickoff}>
                {match.followed ? "★" : "☆"} {match.kickoff}
            </Text>
        </Pressable>
    );
}

const styles = StyleSheet.create({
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