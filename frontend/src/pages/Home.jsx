import { Link } from "react-router-dom";
export default function Home() {
  return (
      <section className="px-8 md:px-20 py-14 bg-cream font-body border-b border-black grid md:grid-cols-2 items-center gap-10">

  {/* left content */}
  <div>
    <h1 className="text-[70px] leading-[72px] font-heading font-semibold max-w-3xl tracking-tight">
      Where ideas <span className="hidden md:inline"><br/></span> shape the future.
    </h1>

    <p className="text-2xl mt-6 max-w-xl leading-snug opacity-90">
      Thoughts that change perspectives. Explore stories, insights, lived experiences & reflections that move minds.
    </p>

    <button className="mt-10 bg-black text-white text-xl px-8 py-3 rounded-full">
      <Link to="/stories">Start Reading</Link>
    </button>
  </div>

  {/* right visual */}
  <div className="hidden md:flex justify-center md:justify-end">
    <img 
      src="/Hero1.jpg" 
      alt="ThinkSpot Illustration"
      className="w-[620px] md:w-[600px] object-contain"
    />
  </div>

</section>

  );
}
