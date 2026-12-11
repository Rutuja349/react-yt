import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";

const App = () => {
  let [userData, setUserData] = useState([]);
  let [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`,
    );
    setUserData(response.data);
  };

  useEffect(() => {
    getData();
  }, [index]);

  let printUserData = "No User Found";

  if (userData.length > 0) {
    printUserData = userData.map((elem) => {
      return (
        <div>
          <div className="imgs">
            <a href={elem.url} target="_blank">
              <img
                className="h-60 w-60 object-cover rounded-2xl"
                p-4
                src={elem.download_url}
              />
              <p className="mt-2 mb-2 font-medium">{elem.author}</p>
            </a>
          </div>
        </div>
      );
    });
  }

  return (
    <div className="m-10">
      <div className="flex flex-wrap gap-6 justify-center">{printUserData}</div>
      <div className="flex justify-center items-center mt-5">
        <button
          style={{ opacity: index == 1 ? 0.5 : 1 }}
          className="bg-amber-400 text-black font-semibold px-6 py-2 rounded-xl active:scale-95"
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
            }
          }}
        >
          Prev
        </button>
        <p className="p-4">Page {index}</p>
        <button
          className="bg-amber-400 text-black font-semibold px-6 py-2 rounded-xl active:scale-95"
          onClick={() => {
            setIndex(index + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
