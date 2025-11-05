import { useState } from "react";
import { useNavigate } from "react-router-dom";

const topics = ["Programming","Data Science","Technology","Self Improvement","Machine Learning","Productivity","Python","Health","Science","Mental Health","Design","React","AI","Web Development","Books","Leadership"];

export default function GetStartedTopics(){
  const [selected,setSelected] = useState([]);
  const navigate = useNavigate();

  function toggleTopic(t){
    if(selected.includes(t)){
      setSelected(selected.filter(x=>x!==t))
    }else{
      setSelected([...selected,t])
    }
  }

  return(
    <div className="flex flex-col items-center mt-20">
      <h1 className="text-3xl font-semibold mb-4">What are you interested in?</h1>
      <p className="text-gray-600 mb-6">Choose three or more.</p>

      <div className="flex flex-wrap gap-3 justify-center max-w-3xl">
        {topics.map(t=>
          <button key={t} onClick={()=>toggleTopic(t)}
            className={`px-4 py-2 rounded-full border ${selected.includes(t) ? "border-green-500" : "border-gray-300"}`}>
            {t}
          </button>
        )}
      </div>

      <button disabled={selected.length<3} 
        onClick={()=>navigate("/get-started/survey")}
        className="mt-10 px-8 py-3 rounded-full bg-black text-white disabled:bg-gray-300">
        Continue
      </button>
    </div>
  )
}
