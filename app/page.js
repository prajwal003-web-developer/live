'use client'
import React, { useEffect, useState } from 'react'
import Loading from './Components/Loading'
import Link from 'next/link'
import MatchBar from './Components/MatchBar'

const page = () => {
  const [LoadingState, setLoadingState] = useState(true)

  const [Matches, setMatches] = useState([])
  const [Sports, setSports] = useState([])

  const fetchApi = async () => {
    try {
      setLoadingState(true)
      const matchesDatares = await fetch("https://streamed.pk/api/matches/all")
      const matchesData = await matchesDatares.json()
      setMatches(matchesData)

      const sportsDatares = await fetch("https://streamed.pk/api/sports")
      const sportsData = await sportsDatares.json()
      setSports(sportsData)
      console.log(matchesData)
    } catch (error) {
      console.log(error)
    }
    finally {
      setLoadingState(false)
    }
  }

  useEffect(() => {
    fetchApi()
  }, [])

  if (LoadingState) {
    return <Loading />
  }
  return (
    <div className='text-white p-3 pt-20'>
      <h3 className='font-semibold'>
        Sports Available:
      </h3>
      <div className='bg-[#ffffff1c] gap-2 p-2 py-4 rounded flex items-center flex-wrap'>
        {
          Sports?.map((itm, idx) => {
            return (
              <Link className='bg-white flex-1 min-w-36 flex justify-center items-center p-2 rounded font-semibold text-sm text-gray-900' key={idx} href={`/match/${itm?.id}`}>
                {itm?.name || "Link"}
              </Link>
            )
          })
        }
      </div>

      <br />

      <h3 className='font-semibold'>
        Live Matches:
      </h3>

      <div className='bg-[#ffffff1c] gap-2 p-2 py-4 justify-center items-center rounded flex items-center flex-wrap'>
        {
          Matches?.map((itm, idx) => {
            return (
             <MatchBar itm={itm} idx={idx} key={itm?.id}/>
            )
          })
        }
      </div>


    </div>
  )
}

export default page