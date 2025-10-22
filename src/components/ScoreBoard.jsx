export default function ScoreBoard({ scores }) {
   return (
    <div id="scoreboard">
        <h2>Top 10 Scores</h2>
        <table>
            <thead>
                <tr>
                    <th>Rank</th>
                    <th>Player Name</th>
                    <th>Score</th>
                    <th>Difficulty</th>
                </tr>
            </thead>
            <tbody>
                {scores.length === 0 ? (
                    <tr>
                        <td colSpan="4">No scores yet!</td>
                    </tr>
                ) : (
                    scores.map((entry, index) => (
                        <tr key={entry.timestamp}>
                            <td>{index + 1}</td>
                            <td>{entry.name}</td>
                            <td>{entry.score}</td>
                            <td>{entry.difficulty}</td>
                        </tr>
                    ))
                )}
            </tbody>
        </table>
    </div>
   )
}