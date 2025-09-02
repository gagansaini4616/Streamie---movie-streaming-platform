import React from 'react'
import { IoClose } from "react-icons/io5";
import useFetchDetails from '../hooks/useFetchDetails';

const VideoPlay = ({ data, close, media_type }) => {
  const { data: videoData } = useFetchDetails(`/${media_type}/${data?.id}/videos`);
  const videoKey = videoData?.results?.[0]?.key;

  return (
    <section className='fixed inset-0 z-40 bg-neutral-700 bg-opacity-50 flex justify-center items-center'>
      <div className='relative bg-black w-full max-w-screen-lg max-h-[80vh] aspect-video rounded overflow-hidden'>

        {/* Close button */}
        <button 
          onClick={close} 
          className='absolute -right-1 -top-6 text-3xl z-50 text-white hover:scale-110 transition'
        >
          <IoClose />
        </button>

        {/* Conditional rendering for video */}
        {videoKey ? (
          <iframe
            src={`https://www.youtube.com/embed/${videoKey}`}
            className='w-full h-full'
            title="Trailer"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className='w-full h-full flex justify-center items-center text-text'>
            No video available
          </div>
        )}

      </div>
    </section>
  )
}

export default VideoPlay
