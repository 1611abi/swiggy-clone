import React from 'react'
import Navbar from '../components/Navbar'
import img from '../assets/img.jpg'
import img1 from "../assets/img-1.jpg";
const Home = () => {
  return (
    <section className="bg-orange-600 pb-[80px]">
      <Navbar />
      <div className="py-8">
        <h1 className="text-5xl text-white font-extrabold text-center">
          Order food & groceries. Discover
        </h1>
        <h1 className="text-5xl text-white font-extrabold text-center">
          best restaurants, Swiggy it!
        </h1>
      </div>
      <div className="flex items-center justify-center gap-6 ">
        <input
          type="text"
          className="text-black bg-white p-4 w-[400px] rounded-xl"
          placeholder="Enter your location "
        />
        <input
          type="text"
          className="text-black bg-white p-4 w-[550px] rounded-xl"
          placeholder="Search for restaurant item or more "
        />
      </div>
      <div className="flex gap-12 pt-[100px] items-center justify-center">
        <div className="rounded-3xl bg-white p-7 w-[330px] h-[280px]">
          <h1 className="text-4xl text-gray-800 font-bold">FOOD DELIVERY</h1>
          <h3 className="text-2xl text-gray-400 font-bold">FROM RESTAURANTS</h3>
          <h3 className="text-2xl text-red-500 font-bold">UPTO 60% OFF</h3>
          <div className="flex justify-between pt-4  items-center">
            <p className=" rounded-[100px] bg-orange-500 py-2 px-2 h-[50px] w-[50px] text-center ">
              <i className="fa-solid fa-arrow-right text-white mt-2"></i>
            </p>
            <img src={img1} alt="img1" className="h-[100px] w-[100px]" />
          </div>
        </div>

        <div className="rounded-3xl bg-white p-7 w-[330px] h-[280px]">
          <h1 className="text-4xl text-gray-800 font-bold">INSTAMART</h1>
          <h3 className="text-2xl text-gray-400 font-bold">INSTANT GROCERY</h3>
          <h3 className="text-2xl text-red-500 font-bold">UPTO 60% OFF</h3>
          <div className="flex justify-between items-center mt-7">
            <p className=" rounded-[100px] bg-orange-500 py-2 px-2 h-[50px] w-[50px] text-center ">
              <i className="fa-solid fa-arrow-right text-white mt-2"></i>
            </p>
            <img src={img1} alt="img1" className="h-[100px] w-[100px]" />
          </div>
        </div>

        <div className="rounded-3xl bg-white p-7 w-[330px] h-[280px]">
          <h1 className="text-4xl text-gray-800 font-bold">DINEOUT</h1>
          <h3 className="text-2xl text-gray-400 font-bold">
            EAT OUT & SAVE MORE
          </h3>
          <h3 className="text-2xl text-red-500 font-bold">UPTO 50% OFF</h3>
          <div className="flex justify-between items-center mt-7">
            <p className=" rounded-[100px] bg-orange-500 py-2 px-2 h-[50px] w-[50px] text-center ">
              <i className="fa-solid fa-arrow-right text-white mt-2"></i>
            </p>
            <img src={img1} alt="img1" className="h-[100px] w-[100px]" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home