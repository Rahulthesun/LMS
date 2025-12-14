import { useState, useRef, useEffect } from 'react';
import { Play, Pause, CheckCircle, ChevronLeft, ChevronRight, BookOpen, Clock, Volume2, Maximize } from 'lucide-react';
import type { Topic } from '../App';

interface TopicLearningProps {
  topic: Topic;
  chapter: string;
  topicNumber: number;
  totalTopics: number;
  onBack: () => void;
  onNextTopic: () => void;
  onPreviousTopic: () => void;
}

export function TopicLearning({ topic, chapter, topicNumber, totalTopics, onBack, onNextTopic, onPreviousTopic }: TopicLearningProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const progressPercentage = topic.status === 'in-progress' ? 60 : topic.status === 'completed' ? 100 : 0;

  // Sample educational chemistry video URL
  const videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      setProgress((video.currentTime / video.duration) * 100);
    };

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlayPause = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    video.currentTime = pos * video.duration;
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleMarkComplete = () => {
    // In a real app, this would update the backend
    alert('Topic marked as completed!');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="px-8 py-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors mb-3"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Course Structure
          </button>
          <div className="flex items-center gap-2 text-black opacity-60 mb-2">
            <span>{chapter}</span>
            <span>•</span>
            <span>Class 12 CBSE</span>
          </div>
          <h1 className="text-black">{topic.name}</h1>
        </div>
      </header>

      <div className="p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <div className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm">
              <div className="relative aspect-video bg-black group">
                <video
                  ref={videoRef}
                  src={videoUrl}
                  className="w-full h-full"
                  onClick={togglePlayPause}
                />
                
                {/* Play/Pause Overlay */}
                {!isPlaying && (
                  <div 
                    className="absolute inset-0 flex items-center justify-center cursor-pointer bg-black bg-opacity-40"
                    onClick={togglePlayPause}
                  >
                    <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-all hover:scale-110 transform">
                      <Play className="w-10 h-10 text-white ml-1" />
                    </div>
                  </div>
                )}

                {/* Video Controls */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex items-center gap-4 text-white">
                    <button onClick={togglePlayPause} className="hover:scale-110 transition-transform">
                      {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                    </button>
                    
                    <div className="flex-1">
                      <div 
                        className="h-1.5 bg-white bg-opacity-30 rounded-full cursor-pointer"
                        onClick={handleProgressClick}
                      >
                        <div 
                          className="h-full bg-blue-600 rounded-full transition-all"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="text-sm">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </div>
                    
                    <button className="hover:scale-110 transition-transform">
                      <Volume2 className="w-6 h-6" />
                    </button>
                    
                    <button 
                      className="hover:scale-110 transition-transform"
                      onClick={() => videoRef.current?.requestFullscreen()}
                    >
                      <Maximize className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-black">Video Progress</p>
                  <p className="text-blue-600">{Math.round(progress)}%</p>
                </div>
                <div className="bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-600 h-full rounded-full transition-all"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button 
                onClick={handleMarkComplete}
                className="flex-1 bg-blue-600 text-white py-4 px-6 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-5 h-5" />
                Mark Topic as Completed
              </button>
            </div>

            {/* Navigation */}
            <div className="flex gap-4">
              <button 
                onClick={onPreviousTopic}
                className="flex-1 bg-white text-black py-3 px-6 rounded-xl hover:bg-gray-50 transition-colors border border-gray-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={topicNumber === 1}
              >
                <ChevronLeft className="w-5 h-5" />
                Previous Topic
              </button>
              <button 
                onClick={onNextTopic}
                className="flex-1 bg-white text-black py-3 px-6 rounded-xl hover:bg-gray-50 transition-colors border border-gray-200 flex items-center justify-center gap-2"
              >
                Next Topic
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Topic Description */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h3 className="text-black mb-4">About This Topic</h3>
              <p className="text-black opacity-70 leading-relaxed mb-4">
                In this lecture, we will explore the {topic.name.toLowerCase()} and understand its fundamental principles. 
                This topic is crucial for understanding {chapter.toLowerCase()} and forms the foundation for advanced concepts.
              </p>
              <div className="flex items-center gap-6 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2 text-black opacity-60">
                  <Clock className="w-4 h-4" />
                  <span>{topic.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-black opacity-60">
                  <BookOpen className="w-4 h-4" />
                  <span>{chapter}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Topic Info */}
            <div className="bg-white rounded-xl p-6 border border-gray-200 sticky top-8">
              <h4 className="text-black mb-4">Topic Information</h4>
              
              <div className="space-y-4">
                <div>
                  <p className="text-black opacity-60 mb-1">Chapter</p>
                  <p className="text-black">{chapter}</p>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <p className="text-black opacity-60 mb-1">Duration</p>
                  <p className="text-black">{topic.duration}</p>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <p className="text-black opacity-60 mb-1">Position</p>
                  <p className="text-black">
                    Topic {topicNumber} of {totalTopics}
                  </p>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <p className="text-black opacity-60 mb-1">Status</p>
                  {topic.status === 'completed' ? (
                    <span className="inline-flex items-center gap-1.5 text-green-600 bg-green-50 px-3 py-1.5 rounded-full">
                      <CheckCircle className="w-4 h-4" />
                      Completed
                    </span>
                  ) : topic.status === 'in-progress' ? (
                    <span className="inline-flex items-center gap-1.5 text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full">
                      <Play className="w-4 h-4" />
                      In Progress
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-gray-600 bg-gray-50 px-3 py-1.5 rounded-full">
                      Not Started
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Chapter Progress */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <h4 className="text-black mb-4">Chapter Progress</h4>
              <div className="text-center mb-4">
                <p className="text-black mb-2">{topicNumber} / {totalTopics} topics</p>
                <div className="relative w-24 h-24 mx-auto">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="#E5E7EB"
                      strokeWidth="6"
                      fill="none"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="#2563EB"
                      strokeWidth="6"
                      fill="none"
                      strokeDasharray={`${(topicNumber/totalTopics) * 251} 251`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-black">{Math.round((topicNumber/totalTopics) * 100)}%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
