import React, { useState } from "react"
import { selectOptions } from "./select-options"
import Checkbox from "./components/checkbox"
import Container from "./components/container"

function App() {

  const [pages, setPages] = useState([]);

  const handleAllPages = () => {
    if (pages.length === selectOptions.length) {
      setPages([]);
    } else {
      setPages(selectOptions);
    }
  };

  const handleSinglePage = (option) => {
    if (pages.includes(option)) {
      setPages(pages.filter((page) => page !== option));
    } else {
      setPages([...pages, option]);
    }
  };

  const handleDone = () => {
    console.log(pages);
  };  


  return (
    <Container>
      <div className="shadow-lg p-6 lg:w-1/3 md:w-2/3 w-full mt-10 mx-auto border border-[#EEEEEE] rounded-md">
          <div className="flex justify-between py-3">
            <p className="text-[14px] text-(--color-primary-black)">All Pages</p>
            <Checkbox onChange={handleAllPages} checked={pages.length === selectOptions.length} />
          </div>
          <div className="h-[0.7px] w-full bg-(--color-primary-gray) my-2"></div>
          {
            selectOptions.map((option, index) => (
              <div key={index} className="flex justify-between py-3">
                <p className="text-[14px] text-(--color-primary-black)">{option}</p>
                <Checkbox onChange={() => handleSinglePage(option)} checked={pages.includes(option)} />
              </div>
            ))
          }
          <div className="h-[0.7px] w-full bg-(--color-primary-gray) my-2"></div>  
          <button className="bg-(--color-primary-yellow) text-(--color-primary-black) px-4 py-[10px] mt-3 rounded-md w-full cursor-pointer" onClick={handleDone}>Done</button>
      </div>
    </Container>
  )
}

export default App
