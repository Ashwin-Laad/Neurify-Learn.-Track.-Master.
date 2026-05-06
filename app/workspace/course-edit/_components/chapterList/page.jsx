export default function ChapterList({ course }) {
  console.log("the course is --->", course);

  const courseLayout = course?.courseJson?.course;

  return (
    <div className="px-6 py-10">
      
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold">Chapters & Content</h1>
        <p className="text-gray-500 text-sm mt-2">
          Structured learning path for your course
        </p>
      </div>

      {/* Timeline */}
      <div className="flex flex-col items-center gap-12">

        {courseLayout?.chapters.map((chapter, chapterIndex) => (
          <div key={chapterIndex} className="w-full max-w-2xl">

            {/* Chapter Card */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded-2xl shadow-lg">
              <h2 className="text-sm opacity-80">
                Chapter {chapterIndex + 1}
              </h2>

              <h2 className="text-xl font-semibold mt-1">
                {chapter.chapterName}
              </h2>

              <div className="flex justify-between text-sm mt-3 opacity-90">
                <span>⏱ {chapter.duration}</span>
                <span>📚 {chapter?.topics?.length} topics</span>
              </div>
            </div>

            {/* Topics Timeline */}
            <div className="mt-6 flex flex-col items-center">

              {chapter?.topics.map((topic, topicIndex) => (
                <div key={topicIndex} className="flex flex-col items-center w-full">

                  {/* Line */}
                  <div className="w-1 h-8 bg-gray-300"></div>

                  {/* Topic Row */}
                  <div className="flex items-center justify-center w-full gap-6">

                    {/* Left text */}
                    <div className={`w-1/3 text-right text-sm text-gray-600 ${topicIndex % 2 !== 0 && "invisible"}`}>
                      {topic}
                    </div>

                    {/* Circle */}
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-indigo-500 text-white font-semibold shadow-md">
                      {topicIndex + 1}
                    </div>

                    {/* Right text */}
                    <div className={`w-1/3 text-left text-sm text-gray-600 ${topicIndex % 2 === 0 && "invisible"}`}>
                      {topic}
                    </div>
                  </div>

                  {/* Gift at end */}
                  {topicIndex === chapter.topics.length - 1 && (
                    <>
                      <div className="w-1 h-8 bg-gray-300 mt-2"></div>
                      <div className="flex items-center justify-center mt-2">
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-500 text-white text-xl shadow-md">
                          🎁
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}

            </div>
          </div>
        ))}

        {/* Finish */}
        <div className="bg-green-600 text-white px-8 py-4 rounded-xl shadow-lg text-lg font-semibold">
          🎉 Course Completed
        </div>

      </div>
    </div>
  );
}