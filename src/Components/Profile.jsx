import React, { useState } from "react";
import { FaCamera } from "react-icons/fa";
import Tabs from "./Tabs";

const Profile = () => {
  const [banner_url, setBanner_url] = useState(
    "https://placeholder.pics/svg/1500x400"
  );
  const [profile_url, setProfile_url] = useState(
    "https://placeholder.pics/svg/100x100"
  );
  const handleBannerChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setBanner_url(URL.createObjectURL(file));
    }
  };
  const handleProfileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfile_url(URL.createObjectURL(file));
    }
  };

  return (
    <div className="ml-20">
      <div className="banner relative">
        <img src={banner_url} className="object-cover w-full h-50" />
        <button className="absolute top-2 right-2 bg-gray-400 h-10 w-10 p-2 rounded-full cursor-pointer hover:bg-gray-200">
          <label htmlFor="banner">
            <FaCamera size={25} />
          </label>
          <input
            type="file"
            accept="image/*"
            id="banner"
            className="hidden"
            onChange={handleBannerChange}
          />
        </button>
      </div>
      <div className="flex items-center flex-wrap">
        <div className="profile relative mt-5 ml-5">
          <img
            src={profile_url}
            className="object-cover rounded-full h-40 w-40"
          />
          <button className="absolute bg-gray-400 h-10 w-10 p-2 rounded-full cursor-pointer hover:bg-gray-200 bottom-2 right-2">
            <label htmlFor="profile">
              <FaCamera size={25} />{" "}
            </label>
            <input
              type="file"
              className="hidden"
              accept="image/*"
              id="profile"
              onChange={handleProfileChange}
            />
          </button>
        </div>
        <div className="ml-7 flex flex-col gap-y-1 mt-5">
          <h1 className="text-2xl font-bold">Ramya Mokhamatam</h1>
          <p>1M views</p>
          <p>
            Thsi is a short descriptin of the YoutubeChannel . It gives an
            overview of the content and what viewers can expect.
          </p>
          <button className="bg-red-600 h-10 w-25 rounded-[0.3rem] text-white hover:bg-red-700 mt-2">
            Subscribe
          </button>
        </div>
      </div>
      <Tabs />
    </div>
  );
};

export default Profile;
