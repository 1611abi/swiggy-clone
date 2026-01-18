import React from 'react'

const Navbar = () => {
  return (
    <section>
      <div className="flex p-5 justify-between items-center">
        <ul>
          <li className="text-3xl font-bold text-white">Swiggy</li>
        </ul>

        <ul className="flex gap-5 my-4 items-center">
          <a href="">
            <li className=" font-medium text-white">Swiggy Comporote</li>
          </a>
          <a href="">
            <li className="font-medium text-white">Partner with us</li>
          </a>

          <a href="#">
            <li className=" font-medium text-white border-1 p-3 rounded-xl">
              Get the App
            </li>
          </a>
          <a href="">
            <li className=" font-medium text-white  px-7 py-4 rounded-xl bg-black">
              Sign in
            </li>
          </a>
        </ul>
      </div>
    </section>
  );
}

export default Navbar