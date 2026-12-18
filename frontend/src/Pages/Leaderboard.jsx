import { useEffect, useState } from "react";

import api from "../services/api";

import UserNavbar from "../Components/Navbar/UserNavbar";
import LeaderboardTable from "../Components/Leaderboard/LeaderboardTable";

function Leaderboard() {

  const [results, setResults] = useState([]);

  useEffect(() => {

    const loadLeaderboard = async () => {

      try {

        const res = await api.get(
          "/results/leaderboard"
        );

        if (res.data.success) {
          setResults(res.data.results);
        }

      } catch (err) {
        console.log(err);
      }

    };

    loadLeaderboard();

  }, []);

  return (

    <>

      <UserNavbar />

      <div className="admin-container">

        <h1>🏆 Leaderboard</h1>

        <LeaderboardTable results={results} />

      </div>

    </>

  );

}

export default Leaderboard;