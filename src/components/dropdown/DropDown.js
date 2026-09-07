import React, { useState } from "react";

const DropDown = () => {
  const [country, setCountry] = useState(0);
  const [citys, setCitys] = useState(0);
  const countries = [
    {
      name: "India",
      cities: ["pune", "mumbai"],
    },
    {
      name: "Aus",
      cities: ["Basmt", "mnummmm"],
    },
    {
      name: "Pak",
      cities: ["Karachi", "Islamabad"],
    },
  ];

  const states = [
    {
      name: "Mh",
      cities: [
        {
          name: "nanded",
          village: ["111", "222", "333"],
        },
        {
          name: "hingoli",
          village: ["444", "555", "666"],
        },
      ],
    },
    {
      name: "Ap",
      cities: [
        {
          name: "hyd",
          village: ["777", "888", "999"],
        },
        {
          name: "Tirupati",
          village: ["1010", "1111", "1212"],
        },
      ],
    },
  ];

  return (
    <div>
      <select onChange={(e) => setCountry(e.target.value)}>
        {states.map((country, i) => {
          return (
            <option key={i} value={i}>
              {country.name}
            </option>
          );
        })}
      </select>
      <select onChange={(e) => setCitys(e.target.value)}>
        {states[country].cities.map((city, i) => {
          return (
            <option key={i} value={i}>
              {city.name}
            </option>
          );
        })}
      </select>
      <select>
        {states[country].cities[citys].village.map((city, i) => {
          return <option key={i}>{city}</option>;
        })}
      </select>
    </div>
  );
};

export default DropDown;
