import { CheckCircle, Circle, PlayCircle, Lock } from 'lucide-react';
import type { Topic, Chapter } from '../App';
import { chapters } from '../App';

interface CourseStructureProps {
  onBack: () => void;
  onTopicClick: (topic: Topic, chapter: string, chapterId: string, topicNumber: number, totalTopics: number) => void;
}

export function CourseStructure({ onTopicClick }: CourseStructureProps) {
  const getStatusIcon = (status: Topic['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'in-progress':
        return <PlayCircle className="w-5 h-5 text-blue-600" />;
      default:
        return <Circle className="w-5 h-5 text-gray-300" />;
    }
  };

  const getProgressPercentage = (topics: Topic[]) => {
    const completed = topics.filter(t => t.status === 'completed').length;
    return Math.round((completed / topics.length) * 100);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-8 py-6">
          <h1 className="text-black mb-1">Class 12 Chemistry</h1>
          <p className="text-black opacity-60">Topic-Wise Learning Path</p>
        </div>
      </header>

      <div className="p-8">
        {/* Overall Progress */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-black mb-1">Overall Progress</h3>
              <p className="text-black opacity-60">14 of 52 topics completed</p>
            </div>
            <div className="text-right">
              <p className="text-black">27%</p>
            </div>
          </div>
          <div className="bg-gray-100 h-3 rounded-full overflow-hidden">
            <div className="bg-blue-600 h-full rounded-full transition-all" style={{ width: '27%' }}></div>
          </div>
        </div>

        {/* Chapters Grid */}
        <div className="grid grid-cols-1 gap-6">
          {chapters.map((chapter) => {
            const progress = getProgressPercentage(chapter.topics);
            const completedTopics = chapter.topics.filter(t => t.status === 'completed').length;
            
            return (
              <div key={chapter.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                {/* Chapter Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white mb-1">{chapter.name}</h3>
                      <p className="text-white opacity-80">
                        {completedTopics} of {chapter.topics.length} topics completed
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-white">{progress}%</p>
                    </div>
                  </div>
                  <div className="mt-3 bg-white bg-opacity-20 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-white h-full rounded-full transition-all" style={{ width: `${progress}%` }}></div>
                  </div>
                </div>

                {/* Topics List */}
                <div className="divide-y divide-gray-100">
                  {chapter.topics.map((topic, index) => (
                    <button
                      key={topic.id}
                      onClick={() => onTopicClick(topic, chapter.name, chapter.id, index + 1, chapter.topics.length)}
                      className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors text-left group"
                    >
                      <div className="flex items-center gap-4 flex-1">
                        {getStatusIcon(topic.status)}
                        <div className="flex-1">
                          <p className="text-black group-hover:text-blue-600 transition-colors">
                            {index + 1}. {topic.name}
                          </p>
                          <p className="text-black opacity-60 mt-0.5">{topic.duration}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {topic.status === 'completed' ? (
                          <span className="text-green-600 bg-green-50 px-3 py-1 rounded-full">
                            Completed
                          </span>
                        ) : topic.status === 'in-progress' ? (
                          <span className="text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                            In Progress
                          </span>
                        ) : (
                          <span className="text-gray-500 bg-gray-50 px-3 py-1 rounded-full">
                            Not Started
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}