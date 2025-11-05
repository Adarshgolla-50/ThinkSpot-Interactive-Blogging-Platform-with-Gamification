import { useNavigate } from "react-router-dom";

export default function GetStartedSurvey(){
  const navigate = useNavigate();
  const handleContinue = () => {
    navigate("/home"); // this will show HomelandingPage.jsx
  };

  return(
    <div className="flex flex-col items-center mt-20">
      <h1 className="text-3xl font-semibold mb-4">What brings you here today?</h1>

      <select className="border p-3 rounded mb-6 w-64">
        <option>Reading</option>
        <option>Writing</option>
        <option>Reading & Writing</option>
        <option>I'm not sure yet!</option>
      </select>

      <button onClick={handleContinue} className="px-8 py-3 rounded-full bg-black text-white">
        Continue
      </button>

      <button onClick={handleContinue} className="text-blue-600 mt-3 underline">
        Skip
      </button>
    </div>
  )
}
