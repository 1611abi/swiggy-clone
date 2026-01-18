import React from 'react'
import apple from '../assets/apple_s.avif'
import play from '../assets/GooglePlay.avif'
const Footer = () => {
    const company =[
        "About Us","Swiggy Corporate","Careers","Team","Swiggy One","Swiggy Instamart","Swiggy Dineout","Minis","Pyng",
    ]

    const Contact=[
        "Help & Support", "Partner with us", "Ride with us",
    ]

    const legal =[
        "Terms & Conditions","Cookie Policy","Privacy Policy",
    ]

    const available=[
        "bangalore","gurgaon","hyderabad","delhi","mumbai","pune","685 cities",
    ]
    
    const life=[
        "Explore with Swiggy","Swiggy News","Snackables",
    ]
  return (
    <footer>
      <div className="flex justify-center gap-30 mt-10">
        <h1 className="text-3xl font-bold text-orange-500">Swiggy</h1>
        <ul>
          <li className="font-semibold text-xl">Company</li>
          {company.map((item, i) => (
            <li key={i} className="text-sm text-gray-600 py-2">
              {item}
            </li>
          ))}
        </ul>

        <div className="">
          <ul>
            <li className="font-semibold text-xl">Contact Us</li>
            {Contact.map((item1, i) => (
              <li key={i} className="text-sm text-gray-600 py-2">
                {item1}
              </li>
            ))}
          </ul>

          <ul>
            <li className="font-semibold text-xl pt-7">Legal</li>

            {legal.map((item2, i) => (
              <li key={i} className="text-sm text-gray-600 py-2">
                {item2}
              </li>
            ))}
          </ul>
        </div>

        <ul>
          <li className="font-semibold text-xl">Available in:</li>
          {available.map((item3, i) => (
            <li key={i} className="text-sm text-gray-600 py-2">
              {item3}
            </li>
          ))}
        </ul>

        <div className="">
          <ul>
            <li className="font-semibold text-xl">Life at Swiggy</li>
            {life.map((item4, i) => (
              <li key={i} className="text-sm text-gray-600 py-2">
                {item4}
              </li>
            ))}
          </ul>
          <ul>
            <li className="font-semibold text-xl pt-7">Social Links</li>
            <div className="flex gap-4 pt-3 text-gray-600">
              <i className="fa-brands fa-x-twitter"></i>
              <i className="fa-brands fa-instagram"></i>
              <i className="fa-brands fa-facebook-f"></i>
              <i className="fa-brands fa-linkedin"></i>
            </div>
          </ul>
        </div>
      </div>
      <hr className="text-gray-800 mt-10 " />
      <div className=" flex mt-7 mb-10 gap-5 justify-center items-center">
        <h2 className="text-xl font-bold text-gray-700 ">
          For better experience, download the Swiggy app now
        </h2>
        <a href="#">
          <img
            src={apple}
            alt=""
            className="w-[200px] h-[60px] hover:scale-107"
          />
        </a>
        <a href="#">
          {" "}
          <img
            src={play}
            alt=""
            className=" w-[200px] h-[60px] hover:scale-107 "
          />
        </a>
      </div>
    </footer>
  );
}

export default Footer