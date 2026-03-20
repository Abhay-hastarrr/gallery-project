import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  let [images, setImages] = useState([]);
  let [index, setIndex] = useState(1)

  let handleSubmit = async () => {
    let { data } = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=9`);
    setImages(data);
  }

  useEffect(() => {
    handleSubmit()
  }, [index])

  let deleteHandler = (idx) => {
    let newImages = [...images];
    newImages.splice(idx, 1);
    setImages(newImages);
  }

  return (
    <div className='h-full p-4  br-rounded-4'>
      <div className='text-white text-3xl p-4   text-center mx-auto' >
        <h1><b>Your gallery</b></h1>
      </div>

      <div className=" p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 rounded-xl">
        {
          images.length === 0 ? (
            <h1 className="text-white col-span-full text-center">
              Press the button to Get the Images
            </h1>
          ) : (
            images.map((elem, idx) => {
              return (
                <div
                  key={idx}
                  className="bg-black rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300"
                >
                  <a href={elem.url}>
                    <img
                      src={elem.download_url}
                      alt="gallery"
                      className="w-full h-60 object-cover hover:scale-105 transition duration-300"
                    />
                  </a>
                  <div className="p-3 flex justify-between items-center bg-black/60 backdrop-blur-sm">
                    <p className="text-white font-medium text-sm truncate">
                      {elem.author}
                    </p>

                    <button className="bg-red-500 text-white px-3 py-1 rounded-md text-xs hover:bg-red-600 active:scale-95 transition" onClick={() => {
                      deleteHandler(idx);
                    }}>
                      Delete
                    </button>
                  </div>
                </div>
              )
            })
          )
        }
      </div>
      <div className='flex justify-center gap-6 items-center p-4'>
        {
          images.length === 0 ? null : (
            <div className='flex justify-center gap-6 items-center p-4'>

              <button style={{ opacity: index == 1 ? 0.6 : 1 }}
                className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
                onClick={() => {
                  if (index > 1) {
                    setImages([]);
                    setIndex(index - 1);

                  }
                }}>
                prev
              </button>
              <h4 className='text-white'>Page {index}</h4>
              <button
                className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
                onClick={() => {
                  setImages([]);
                  setIndex(index + 1);
                }}>
                Next
              </button>

            </div>
          )
        }
      </div>

      <div className="items-center justify-center flex m-4" >
        {
          images.length === 0 ? (
            <button className="bg-indigo-500 text-white px-6 py-2 rounded-lg shadow-md hover:bg-indigo-600 hover:shadow-lg transition duration-300" onClick={() => {
              handleSubmit();
            }}>
              Get Images
            </button>
          ) : (<button className="bg-indigo-500 text-white px-6 py-2 rounded-lg shadow-md hover:bg-indigo-600 hover:shadow-lg transition duration-300" onClick={() => {
            setImages([])
          }}>
            Delete Images
          </button>)
        }
      </div>
    </div>
  )

}
export default App