"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const data = {
  Delhi: ["New Delhi", "Dwarka", "Rohini"],
  Maharashtra: ["Mumbai", "Pune", "Nagpur"],
  Rajasthan: ["Jaipur", "Udaipur", "Jodhpur"],
};

function Profile() {
  const [state, setState] = useState("");
  const [cities, setCities] = useState([]);
  const [fileName, setFileName]=useState("");
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    profilePic: "",
    mobile: "",
    email: "",
    userName: "",
    state: "",
    city: "",
  });

  const handleRemove=()=>{
    setFileName("")
  }

 

  const handleStateChange = (e) => {
    const s = e.target.value;
    setState(s);
    setCities(data[s] || []);
    setProfile({
      ...profile,
      state: s,
    });
  };

const handleChange = (e) => {

  if (e.target.type === "file") {

    const file = e.target.files[0];

    if (file) {
      setFileName(file.name);
    }

    setProfile({
      ...profile,
      profilePic: file
    });

  } else {

    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });

  }

};

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const formData = new FormData();

    Object.keys(profile).forEach((key) => {
      formData.append(key, profile[key]);
    });

    const res = await axios.post(
      "http://localhost:8000/api/profile",
      formData
    );

    console.log(res.data);
    toast.success("profile saved successfully");

  } catch (err) {
    console.log(err);
    toast.error("error");
  }
};

  const handleReset = () => {
    setProfile({
      firstName: "",
      lastName: "",
      dob: "",
      email: "",
      mobile: "",
      userName: "",
      state: "",
      city: "",
      profilePic: "",
    });
  };
  return (
    <div className="min-h-[90vh] flex items-center justify-center text-white">
      <form
        onSubmit={handleSubmit}
        onReset={handleReset}
        className="border border-white p-6 flex flex-col gap-4 w-full max-w-md"
      >
        <div className="flex items-center gap-4">
          <label className="w-32">Profile Pic *</label>

          <input
            name="profilePic"
            type="file"
            onChange={handleChange}
            required
            className="px-2 py-1 text-black w-full cursor-pointer"
          />
          {fileName ? (<>
          <button
          onClick={handleRemove}
            className="bg-red-500 hover:bg-red-600 py-1 px-4"
          >
            Cancel
          </button>

          </>) :""}
           {fileName && (
        <span className="!text-sm text-gray-700">{fileName}</span>
      )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex flex-col w-full">
            <label>First Name *</label>
            <input
              name="firstName"
              value={profile.firstName}
              onChange={handleChange}
              placeholder="first name"
              required
              className="px-2 py-1 text-black w-full"
            />
          </div>

          <div className="flex flex-col w-full">
            <label>Last Name *</label>
            <input
              name="lastName"
              value={profile.lastName}
              onChange={handleChange}
              placeholder="last name"
              required
              className="px-2 py-1 text-black w-full"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex flex-col w-full">
            <label>Date Of Birth *</label>
            <input
              name="dob"
              value={profile.dob}
              onChange={handleChange}
              required
              className="px-2 py-1 text-black w-full"
              type="date"
            />
          </div>

          <div className="flex flex-col w-full">
            <label>User Name *</label>
            <input
              name="userName"
              value={profile.userName}
              onChange={handleChange}
              placeholder="user name"
              required
              className="px-2 py-1 text-black w-full"
            />

            
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex flex-col w-full">
            <label>Email *</label>
            <input
              name="email"
              value={profile.email}
              onChange={handleChange}
              placeholder="email"
              required
              className="px-2 py-1 text-black w-full"
              type="email"
            />
          </div>

          <div className="flex flex-col w-full">
            <label>Mobile *</label>
            <input
              name="mobile"
              value={profile.mobile}
              onChange={handleChange}
              placeholder="mobile"
              required
              className="px-2 py-1 text-black w-full"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex flex-col w-full">
            <label>State *</label>

            <select
              onChange={handleStateChange}
              value={profile.state}
              className="text-black px-2 py-1 w-full"
              name="state"
            >
              <option value="">Select State</option>
              {Object.keys(data).map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col w-full">
            <label>City *</label>

            <select
              className="text-black px-2 py-1 w-full"
              name="city"
              value={profile.city}
              onChange={handleChange}
            >
              <option value="">Select City</option>
              {cities.map((city, index) => (
                <option key={index}>{city}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-4 justify-center mt-2">
          <button
            className="bg-red-500 hover:bg-red-600 py-1 px-4"
            type="reset"
          >
            Cancel
          </button>
          <button
            className="bg-green-500 hover:bg-green-600 py-1 px-4"
            type="submit"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

export default Profile;
