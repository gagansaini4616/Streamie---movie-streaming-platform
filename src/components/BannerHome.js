import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { FaAngleRight, FaAngleLeft } from "react-icons/fa6";
import { Link } from "react-router-dom";

const BannerHome = () => {
  const bannerData = useSelector((state) => state.movieoData.bannerData);
  const imageURL = useSelector((state) => state.movieoData.imageURL);
  const [currentImage, setCurrentImage] = useState(0);

  const handleNext = () => {
    if (currentImage < bannerData.length - 1) {
      setCurrentImage((preve) => preve + 1);
    }
  };

  const handlePrevious = () => {
    if (currentImage > 0) {
      setCurrentImage((preve) => preve - 1);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev < bannerData.length - 1 ? prev + 1 : 0));
    }, 5000);
    return () => clearInterval(interval);
  }, [bannerData.length]);

  if (bannerData.length === 0) {
    return (
      <div className="w-full h-full flex justify-center items-center bg-primary text-text">
        No banner available
      </div>
    );
  }

  return (
    <section className="w-full h-full bg-primary">
      <div className="flex min-h-full max-h-[95vh] overflow-hidden">
        {bannerData.map((data, index) => {
          return (
            <div
              key={data.id + "bannerHome" + index}
              className="min-w-full min-h-[450px] lg:min-h-full overflow-hidden relative group transition-all"
              style={{ transform: `translateX(-${currentImage * 100}%)` }}
            >
              <img
                src={imageURL + data.backdrop_path}
                alt={data?.title || data?.name || "Backdrop"}
                className="h-full w-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute top-0 w-full h-full bg-gradient-to-t from-primary/95 to-transparent"></div>

              {/* Arrows */}
              <div className="absolute top-0 w-full h-full hidden items-center justify-between px-4 group-hover:lg:flex">
                <button
                  onClick={handlePrevious}
                  className="bg-white hover:bg-accent transition-all p-1 rounded-full text-xl text-black shadow-md"
                >
                  <FaAngleLeft />
                </button>
                <button
                  onClick={handleNext}
                  className="bg-white hover:bg-accent transition-all p-1 rounded-full text-xl text-black shadow-md"
                >
                  <FaAngleRight />
                </button>
              </div>

              {/* Info Box */}
              <div className="container mx-auto">
                <div className="w-full absolute bottom-0 max-w-md px-3 py-4">
                  <h2 className="font-bold text-2xl lg:text-4xl text-text drop-shadow-2xl">
                    {data?.title || data?.name}
                  </h2>
                  <p className="text-text text-ellipsis line-clamp-3 my-2">
                    {data.overview}
                  </p>
                  <div className="text-text flex items-center gap-4">
                    <p>Rating: {Number(data.vote_average).toFixed(1)}+</p>
                    <span>|</span>
                    <p>View: {Number(data.popularity).toFixed(0)}</p>
                  </div>
                  <Link to={`/${data?.media_type}/${data.id}`}>
                    <button className="bg-accent px-4 py-2 text-text font-bold rounded mt-4 hover:bg-gradient-to-l from-primary to-secondary shadow-md transition-all hover:scale-105">
                      Play Now
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default BannerHome;
