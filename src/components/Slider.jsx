import { useRef } from 'react';
import img2 from '../assets/Biryani.avif'
import img3 from "../assets/Burger.avif";
import img4 from "../assets/Cake.avif";
import img5 from "../assets/Dosa.avif";
import img6 from "../assets/Ice Cream.avif";
import img7 from "../assets/Noodles.avif";
import img8 from "../assets/Pastry.avif";
import img9 from "../assets/Pizza.avif";
import img10 from "../assets/Shake.avif";

import {groceries} from '../data/data1.js'

const Slider = () => {
    const sliderRef = useRef(null);
    const GroceriesRef = useRef(null);
    const RestaurantsrRef = useRef(null);

    const food = [{ img: img2 }, { img: img3 }, { img: img4 }, { img: img5 },{img:img6}, {img:img7},{img:img8}, {img:img9},{img:img10},
    ];


    
    const scrollLeft =()=>{
        sliderRef.current.scrollBy({left:-400,behavior:"smooth"})
    }
    const scrollRight=()=>{
        sliderRef.current.scrollBy({left:400,behavior:"smooth"})
    }

    const scrollLeft1 = () => {
      GroceriesRef.current.scrollBy({ left: -400, behavior: "smooth" });
    };
    const scrollRight1 = () => {
      GroceriesRef.current.scrollBy({ left: 400, behavior: "smooth" });
    };


    const scrollLeft2 = () => {
      RestaurantsrRef.current.scrollBy({ left: -400, behavior: "smooth" });
    };
    const scrollRight2 = () => {
      RestaurantsrRef.current.scrollBy({ left: 400, behavior: "smooth" });
    };


  return (
    <section className="ml-[150px] mr-[150px] pt-10">
      <h3 className="text-2xl font-bold">Order our best food options</h3>
      <div className="flex justify-end gap-2 mb-4">
        <button
          onClick={scrollLeft}
          className="text-bold text-center ml-1 rounded-[150px] p-3 w-[50px] h-[50px] bg-gray-400"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>

        <button
          onClick={scrollRight}
          className="text-bold text-center ml-1 rounded-[150px] p-3 w-[50px] h-[50px] bg-gray-400"
        >
          <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>

      <div ref={sliderRef} className="flex overflow-x-auto no-scrollbar gap-10">
        {food.map((item, i) => (
          <a href="">
            <div key={i} className="min-w-[200px] text-center">
              <img src={item.img} alt="food" className="h-[250px] w-[550px]" />
            </div>
          </a>
        ))}
      </div>

      <div className="mt-[150px]">
        <h3 className="text-2xl font-bold">Shop groceries on Instamart</h3>
        <div className="flex justify-end gap-2 mb-4">
          <button
            onClick={scrollLeft1}
            className="text-bold text-center ml-1 rounded-[150px] p-3 w-[50px] h-[50px] bg-gray-400"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>

          <button
            onClick={scrollRight1}
            className="text-bold text-center ml-1 rounded-[150px] p-3 w-[50px] h-[50px] bg-gray-400"
          >
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </div>

        <div
          ref={GroceriesRef}
          className="flex overflow-x-auto no-scrollbar gap-10"
        >
          {groceries.map((item) => (
            <div
              key={item.id}
              className="min-w-[200px] text-center  bg-gray-200"
            >
              <img src={item.img} alt="food" />
              <p className="text-xl font-bold text-gray-700">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Slider