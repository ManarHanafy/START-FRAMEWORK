import { useState } from "react";
import img1 from "../../pictuers/poert1.png";
import img2 from "../../pictuers/port2.png";
import img3 from "../../pictuers/port3.png";

export default function Portfolio() {
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [img1, img2, img3, img1, img2, img3];

  return (
    <>
      <div className="pt-28">
        <h2 className="text-[#2c3e50] py-5 text-4xl font-bold text-center">
          PORTFOLIO COMPONENT
        </h2>
        <div className="flex justify-center items-center">
          <div className="h-1 w-20 bg-[#2c3e50] mx-5"></div>
          <i className="fa-solid fa-star text-[#2c3e50]"></i>
          <div className="h-1 w-20 bg-[#2c3e50] mx-5"></div>
        </div>

        <div className="text-center my-5">
          <div className="flex flex-wrap gap-10 w-[100%] lg:ps-10 md:ps-28 sm:ps-10">
            {images.map((img, index) => (
              <div
                key={index}
                className="xl:w-[30%] lg:w-[29%] md:w-[33%] sm:w-[90%] relative"
              >
                <img src={img} className="rounded-lg" />
                <div
                  className="layer absolute start-0 w-[100%] top-0 h-[100%] flex justify-center items-center bg-[#1abc9ce6] cursor-pointer rounded-lg opacity-0 hover:opacity-100"
                  onClick={() => setSelectedImg(img)}
                >
                  <i className="text-white fa-solid fa-plus fa-6x"></i>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedImg && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="relative">
            <img src={selectedImg} className="max-w-[90vw] max-h-[80vh] rounded-lg" />
            <button
              className="absolute -top-5 -right-5 bg-white text-black rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold shadow-lg hover:bg-red-500 hover:text-white"
              onClick={() => setSelectedImg(null)}
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
