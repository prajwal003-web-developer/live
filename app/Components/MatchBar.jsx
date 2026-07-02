import Link from 'next/link'
import React from 'react'

const MatchBar = ({itm , idx}) => {
  return (
     <div key={itm?.id} className='min-w-84 flex-1 h-72 p-1 rounded bg-[#ffffff1f]'>
                <img className='rounded h-48 w-full' src={`https://streamed.pk${itm?.poster}`} alt='No Image Found' />
                <div>
                  <h3 className='font-semibold text-gray-300 text-nowrap overflow-clip'>
                    Name:{itm?.title}
                  </h3>
                  Sources
                  <div className='flex justify-center items-center gap-2 flex-wrap'>
                    {
                      itm?.sources?.map((itm, idx) => {
                        return (
                          <Link className='bg-white flex-1  flex justify-center items-center p-2 rounded font-semibold text-sm text-gray-900' key={idx} href={`/live/${itm?.source}/${itm?.id}`}>
                            Link-{idx+1}
                          </Link>
                        )
                      })
                    }
                  </div>
                </div>
              </div>
  )
}

export default MatchBar