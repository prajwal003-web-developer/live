"use client";
import React, { useEffect, useState } from "react";
import Loading from "./Loading";

const LiveMatch = ({ source, id }) => {
  const [LoadinState, setLoadinState] = useState(true);
  const [Servers, setServers] = useState([]);
  const [serverValue, setserverValue] = useState(0)

  const fetchServer = async () => {
    try {
      setLoadinState(true);
      const matchesDatares = await fetch(`https://streamed.pk/api/stream/${source}/${id}`);
      const matchesData = await matchesDatares.json();
      console.log(matchesData)
      setServers(matchesData);
    } catch (error) {
      console.log(error);
    } finally {
      setLoadinState(false);
    }
  };

  useEffect(() => {
    fetchServer();
  }, []);

  if (LoadinState) {
    return <Loading />;
  }
  return (
    <div className="p-2 pt-20">
     <iframe
        src={Servers[serverValue]?.embedUrl}
        allowFullScreen
        className="min-h-[70dvh] w-full"
     />
     <select className="w-full rounded bg-black p-2 border border-solid border-gray-300 text-white" value={serverValue} onChange={(e)=>{
        setserverValue(e.target.value)
     }}>
        {
            Servers?.map((itm,idx)=>{
                return(
                    <option key={idx} value={idx}>server- {idx+1}</option>
                )
            })
        }
     </select>

    </div>
  );
};

export default LiveMatch;
