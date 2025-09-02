import React, { useState } from "react";
import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import useFetchDetails from "../hooks/useFetchDetails";
import { useSelector } from "react-redux";
import moment from "moment";
import Divider from "../components/Divider";
import HorizontalScrollCard from "../components/HorizontalScrollCard";
import VideoPlay from "../components/VideoPlay";

const DetailsPage = () => {
  const params = useParams();
  const imageURL = useSelector((state) => state.movieoData.imageURL);
  const { data } = useFetchDetails(`/${params?.explore}/${params?.id}`);
  const { data: castData } = useFetchDetails(
    `/${params?.explore}/${params?.id}/credits`
  );
  const { data: similarData } = useFetch(
    `/${params?.explore}/${params?.id}/similar`
  );
  const { data: recommendationData } = useFetch(
    `/${params?.explore}/${params?.id}/recommendations`
  );
  const [playVideo, setPlayVideo] = useState(false);
  const [playVideoId, setPlayVideoId] = useState("");

  console.log("data", data);
  console.log("star cast", castData);

  const handlePlayVideo = (data) => {
    setPlayVideoId(data);
    setPlayVideo(true);
  };

  const duration = (data?.runtime / 60)?.toFixed(1)?.split(".");
  const writer = castData?.crew
    ?.filter((el) => el?.job === "Writer")
    ?.map((el) => el?.name)
    ?.join(", ");

  return (
    <div className="bg-primary min-h-screen text-text">
    {/* Backdrop */}
    <div className="w-full h-[280px] relative hidden lg:block">
      <img
        src={data?.backdrop_path ? imageURL + data.backdrop_path : "/default-backdrop.jpg"}
        className="h-full w-full object-cover"
        alt={data?.title || data?.name || "Backdrop"}
      />
      <div className="absolute w-full h-full top-0 bg-gradient-to-t from-primary/90 to-transparent"></div>
    </div>
  
    {/* Content */}
    <div className="container mx-auto px-3 py-16 lg:py-0 flex flex-col lg:flex-row gap-5 lg:gap-10">
      {/* Poster + Button */}
      <div className="relative mx-auto lg:-mt-28 lg:mx-0 w-fit min-w-60">
        <img
          src={data?.poster_path ? imageURL + data.poster_path : "/default-poster.jpg"}
          className="h-80 w-60 object-cover rounded-lg border-2 border-accent"
          alt={data?.title || data?.name || "Movie Poster"}
        />
        <button
          onClick={() => handlePlayVideo(data)}
          className="mt-3 w-full py-2 px-4 text-center bg-secondary text-white rounded font-bold text-lg hover:bg-accent hover:scale-105 transition-all"
        >
          Play Now
        </button>
      </div>
  
      {/* Text Details */}
      <div>
        <h2 className="py-3 text-2xl lg:text-4xl font-bold">{data?.title || data?.name}</h2>
        <p className="text-accent italic">{data?.tagline}</p>
  
        <Divider className="bg-accent h-[1px] my-4" />
  
        <div className="flex items-center gap-3 text-neutral-300">
          <p>Rating: {Number(data?.vote_average).toFixed(1)}+</p>
          <span>|</span>
          <p>View: {Number(data?.vote_count)}</p>
          <span>|</span>
          <p>Duration: {duration[0]}h {duration[1]}m</p>
        </div>
  
        <Divider className="bg-accent h-[1px] my-4" />
  
        <div>
          <h3 className="text-xl font-bold mb-1">Overview</h3>
          <p className="text-neutral-300">{data?.overview}</p>
  
          <Divider className="bg-accent h-[1px] my-4" />
  
          <div className="flex items-center gap-3 my-3 text-sm">
            <p>Status: {data?.status}</p>
            <span>|</span>
            <p>Release Date: {moment(data?.release_date).format("MMMM Do YYYY")}</p>
            <span>|</span>
            <p>Revenue: {Number(data?.revenue)}</p>
          </div>
  
          <Divider className="bg-accent h-[1px] my-4" />
  
          <p><span className="text-white">Director:</span> {castData?.crew[0]?.name}</p>
          <p><span className="text-white">Writer:</span> {writer}</p>
        </div>
  
        <Divider className="bg-accent h-[1px] my-4" />
  
        <h2 className="font-bold text-lg">Cast:</h2>
        <div className="grid grid-cols-[repeat(auto-fit,96px)] gap-5 my-4">
          {castData?.cast
            ?.filter((el) => el?.profile_path)
            .map((starCast, index) => (
              <div key={index}>
                <img
                  src={starCast?.profile_path ? imageURL + starCast.profile_path : "/default-profile.png"}
                  className="w-24 h-24 object-cover rounded-full border border-accent"
                  alt={starCast?.name || "Star Cast"}
                />
                <p className="font-bold text-center text-sm text-neutral-300">{starCast?.name}</p>
              </div>
            ))}
        </div>
      </div>
    </div>
  
    {/* Related Content */}
    <div className="bg-secondary/10 py-8">
      <HorizontalScrollCard
        data={similarData}
        heading={`Similar ${params?.explore}`}
        media_type={params?.explore}
      />
      <HorizontalScrollCard
        data={recommendationData}
        heading={`Recommendation ${params?.explore}`}
        media_type={params?.explore}
      />
    </div>
  
    {/* Video Player */}
    {playVideo && (
      <VideoPlay
        data={playVideoId}
        close={() => setPlayVideo(false)}
        media_type={params?.explore}
      />
    )}
  </div>
  
  );
};

export default DetailsPage;
