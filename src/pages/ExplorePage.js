import axios from 'axios'
import React, { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Card from '../components/Card'

const ExplorePage = () => {
  const params = useParams()
  const [pageNo, setPageNo] = useState(1)
  const [data, setData] = useState([])
  const [totalPageNo, setTotalPageNo] = useState(0)

  const fetchData = useCallback(async () => {
    try {
      const response = await axios.get(`/discover/${params.explore}`, {
        params: {
          page: pageNo
        }
      })

      setData(prev => [...prev, ...response.data.results])
      setTotalPageNo(response.data.total_pages)
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }, [params.explore, pageNo])

  useEffect(() => {
    setPageNo(1)
    setData([])
  }, [params.explore])

  useEffect(() => {
    if (params.explore) {
      fetchData()
    }
  }, [params.explore, pageNo, fetchData])

  const handleScroll = useCallback(() => {
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 10) {
      setPageNo(prev => {
        // prevent fetching beyond total pages
        if (prev < totalPageNo) return prev + 1
        return prev
      })
    }
  }, [totalPageNo])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  return (
    <div className='py-16 bg-primary'>
      <div className='container mx-auto'>
        <h3 className='capitalize text-text text-lg lg:text-xl font-semibold my-3'>
          Popular {params.explore} show
        </h3>

        <div className='grid grid-cols-[repeat(auto-fit,230px)] gap-6 justify-center lg:justify-start'>
          {
            data.map((exploreData) => (
              <Card
                data={exploreData}
                key={exploreData.id + "_exploreSection"}
                media_type={params.explore}
              />
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default ExplorePage
