"use client";
import React, { useEffect, useState } from "react";
import Loading from "./Loading";
import MatchBar from "./MatchBar";

const Matches = ({ name }) => {
  const [LoadingState, setLoadingState] = useState(true);
  const [Data, setData] = useState([]);

  const fetchData = async () => {
    try {
      setLoadingState(true);
      const matchesDatares = await fetch(
        `https://streamed.pk/api/matches/${name}`,
      );
      const matchesData = await matchesDatares.json();
      console.log(matchesData)
      setData(matchesData)
    } catch (error) {
    } finally {
      setLoadingState(false);
    }
  };

  useEffect(()=>{
    fetchData()
  },[])

  if (LoadingState) {
    return <Loading />;
  }

  return <div className="flex flex-wrap gap-2 p-3 pt-20">
    {
      Data?.map((itm,idx)=>{
        return <MatchBar key={idx} itm={itm} idx={idx}/>
      })
    }
  </div>;
};

export default Matches;
