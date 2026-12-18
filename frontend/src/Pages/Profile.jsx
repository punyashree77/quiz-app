import { useEffect, useMemo, useState } from "react";

import api from "../services/api";

import UserNavbar from "../Components/Navbar/UserNavbar";

import ProfileHeader from "../Components/Profile/ProfileHeader";
import ProfileStats from "../Components/Profile/ProfileStats";
import PerformanceChart from "../Components/Profile/PerformanceChart";
import QuizHistory from "../Components/Profile/QuizHistory";

function Profile() {

  const [results, setResults] = useState([]);

  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  // Some attempts were saved twice back-to-back (same quiz, score and
  // timestamp within a couple seconds of each other). Collapse those into
  // a single entry so stats, charts and history don't double-count them.
  const dedupedResults = useMemo(() => {
    const sorted = [...results]
      .filter((result) => result.quiz) // drop attempts for a deleted quiz
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const deduped = [];

    sorted.forEach((result) => {
      const previous = deduped[deduped.length - 1];

      const isDuplicate =
        previous &&
        previous.quiz?._id === result.quiz?._id &&
        previous.score === result.score &&
        previous.totalQuestions === result.totalQuestions &&
        Math.abs(new Date(previous.createdAt) - new Date(result.createdAt)) <
          5000;

      if (!isDuplicate) {
        deduped.push(result);
      }
    });

    return deduped;
  }, [results]);

  useEffect(() => {

    const loadResults = async () => {

      try {

        const res = await api.get(
          `/results/user/${user.name}`
        );

        if (res.data.success) {
          setResults(res.data.results);
        }

      } catch (err) {
        console.log(err);
      }

    };

    if (user?.name) {
      loadResults();
    }

  }, [user?.name]);

  return (

    <>

      <UserNavbar />

      <div className="admin-container">

        <ProfileHeader user={user} />

        <ProfileStats results={dedupedResults} />

        <PerformanceChart results={dedupedResults} />

        <QuizHistory results={dedupedResults} />

      </div>

    </>

  );

}

export default Profile;