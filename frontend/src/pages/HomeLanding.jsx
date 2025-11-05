export default function HomeLanding(){
  return(
    <div className="mt-24 max-w-4xl mx-auto px-6">
      
      <h1 className="text-3xl font-semibold mb-6">Welcome back 👋</h1>
      
      <p className="text-gray-600 mb-10">
        Explore the latest stories, ideas and insights picked just for you.
      </p>

      <div className="grid gap-6">
        
        <div className="border rounded-2xl p-6 hover:shadow transition">
          <h2 className="text-xl font-semibold mb-2">Top Picks For You</h2>
          <p className="text-gray-500 text-sm">
            Hand curated content based on the topics you selected.
          </p>
        </div>

        <div className="border rounded-2xl p-6 hover:shadow transition">
          <h2 className="text-xl font-semibold mb-2">Trending Now</h2>
          <p className="text-gray-500 text-sm">
            What people are reading most this week.
          </p>
        </div>

        <div className="border rounded-2xl p-6 hover:shadow transition">
          <h2 className="text-xl font-semibold mb-2">Recommended Writers</h2>
          <p className="text-gray-500 text-sm">
            Follow creators that match your interests.
          </p>
        </div>

      </div>

    </div>
  )
}
