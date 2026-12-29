
import React, { useEffect, useState } from 'react';

function App() {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [dataSource, setDataSource] = useState('');

    const API_URL =
        'https://my-json-server.typicode.com/FreSauce/json-ipl/data';

    const FALLBACK_URL =
        'https://raw.githubusercontent.com/FreSauce/json-ipl/main/db.json';

    const fetchTeams = async () => {
        setLoading(true);
        setError('');

        try {
            let response;

            try {
                // First try the internship API
                response = await fetch(API_URL);

                if (!response.ok) {
                    throw new Error('Primary API unavailable');
                }

                setDataSource('Internship API');

            } catch (apiError) {
                // Use GitHub dataset if the primary API fails
                console.warn('Primary API failed. Trying fallback.');

                response = await fetch(FALLBACK_URL);

                if (!response.ok) {
                    throw new Error('Unable to fetch IPL data.');
                }

                setDataSource('BCCI');
            }

            const result = await response.json();

            // API returns an array; GitHub fallback returns { data: [] }
            const teamData = Array.isArray(result)
                ? result
                : result.data;

            if (!Array.isArray(teamData)) {
                throw new Error('Invalid IPL data format.');
            }

            // Sort by NRR in ascending order
            const sortedTeams = [...teamData].sort(
                (a, b) => Number(a.NRR) - Number(b.NRR)
            );

            setTeams(sortedTeams);

        } catch (err) {
            console.error('Fetch error:', err);
            setError(err.message || 'Failed to fetch IPL data.');

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTeams();
    }, []);

    return (
        <div className="app-container">

            <header>
                <h1>IPL 2022 Points Table</h1>
                <p>Indian Premier League - Season 2022</p>
            </header>

            <div className="table-container">

                {loading && (
                    <h3 className="message">
                        Loading IPL Points Table...
                    </h3>
                )}

                {error && (
                    <div className="error-message">
                        <p>{error}</p>
                        <button onClick={fetchTeams}>
                            Try Again
                        </button>
                    </div>
                )}

                {!loading && !error && (
                    <>
                        <div className="table-heading">
                            <h2>Team Standings</h2>
                            <button onClick={fetchTeams}>
                                Refresh Data
                            </button>
                        </div>

                        <p>Data source: {dataSource}</p>

                        <div className="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>POS</th>
                                        <th>TEAM</th>
                                        <th>PLAYED</th>
                                        <th>WON</th>
                                        <th>LOST</th>
                                        <th>TIED</th>
                                        <th>POINTS</th>
                                        <th>NRR</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {teams.map((team, index) => (
                                        <tr key={team.No}>
                                            <td>{index + 1}</td>
                                            <td className="team-name">
                                                {team.Team}
                                            </td>
                                            <td>{team.Matches}</td>
                                            <td>{team.Won}</td>
                                            <td>{team.Lost}</td>
                                            <td>{team.Tied}</td>
                                            <td className="points">
                                                {team.Points}
                                            </td>
                                            <td>{Number(team.NRR).toFixed(3)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </>
                )}
            </div>

            <footer>
                <p>React Assignment 7</p>
            </footer>

        </div>
    );
}

export default App;
