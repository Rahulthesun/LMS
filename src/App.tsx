import { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { Dashboard } from './components/Dashboard';
import { CourseStructure } from './components/CourseStructure';
import { TopicLearning } from './components/TopicLearning';
import { FacultyDashboard } from './components/FacultyDashboard';
import { Sidebar } from './components/Sidebar';

export type Screen = 'login' | 'dashboard' | 'courses' | 'topic' | 'faculty';

export interface Topic {
  id: string;
  name: string;
  duration: string;
  status: 'completed' | 'in-progress' | 'not-started';
}

export interface Chapter {
  id: string;
  name: string;
  topics: Topic[];
}

// All chapters data
export const chapters: Chapter[] = [
  {
    id: 'electrochemistry',
    name: 'Electrochemistry',
    topics: [
      { id: '1', name: 'Redox Reactions', duration: '30 min', status: 'completed' },
      { id: '2', name: 'Conductance of Electrolytic Solutions', duration: '25 min', status: 'completed' },
      { id: '3', name: "Kohlrausch's Law", duration: '20 min', status: 'completed' },
      { id: '4', name: 'Nernst Equation', duration: '35 min', status: 'in-progress' },
      { id: '5', name: 'Applications of Electrochemistry', duration: '28 min', status: 'not-started' },
    ],
  },
  {
    id: 'chemical-kinetics',
    name: 'Chemical Kinetics',
    topics: [
      { id: '6', name: 'Rate of Reaction', duration: '32 min', status: 'not-started' },
      { id: '7', name: 'Integrated Rate Equations', duration: '40 min', status: 'not-started' },
      { id: '8', name: 'Half-Life of Reactions', duration: '22 min', status: 'not-started' },
    ],
  },
  {
    id: 'surface-chemistry',
    name: 'Surface Chemistry',
    topics: [
      { id: '9', name: 'Adsorption', duration: '30 min', status: 'not-started' },
      { id: '10', name: 'Catalysis', duration: '28 min', status: 'not-started' },
      { id: '11', name: 'Colloids', duration: '35 min', status: 'not-started' },
    ],
  },
  {
    id: 'p-block',
    name: 'The p-Block Elements',
    topics: [
      { id: '12', name: 'Group 15 Elements', duration: '35 min', status: 'not-started' },
      { id: '13', name: 'Group 16 Elements', duration: '32 min', status: 'not-started' },
      { id: '14', name: 'Group 17 Elements', duration: '30 min', status: 'not-started' },
      { id: '15', name: 'Group 18 Elements', duration: '25 min', status: 'not-started' },
    ],
  },
];

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<{
    topic: Topic;
    chapter: string;
    chapterId: string;
    topicNumber: number;
    totalTopics: number;
  } | null>(null);

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setCurrentScreen('dashboard');
  };

  const openTopic = (topic: Topic, chapter: string, chapterId: string, topicNumber: number, totalTopics: number) => {
    setSelectedTopic({ topic, chapter, chapterId, topicNumber, totalTopics });
    setCurrentScreen('topic');
  };

  const navigateToNextTopic = () => {
    if (!selectedTopic) return;
    
    // Find current chapter and topic index
    const currentChapterIndex = chapters.findIndex(c => c.id === selectedTopic.chapterId);
    const currentChapter = chapters[currentChapterIndex];
    const currentTopicIndexInChapter = currentChapter.topics.findIndex(t => t.id === selectedTopic.topic.id);
    
    // Check if there's a next topic in the same chapter
    if (currentTopicIndexInChapter < currentChapter.topics.length - 1) {
      const nextTopic = currentChapter.topics[currentTopicIndexInChapter + 1];
      openTopic(nextTopic, currentChapter.name, currentChapter.id, currentTopicIndexInChapter + 2, currentChapter.topics.length);
    } 
    // Check if there's a next chapter
    else if (currentChapterIndex < chapters.length - 1) {
      const nextChapter = chapters[currentChapterIndex + 1];
      const nextTopic = nextChapter.topics[0];
      openTopic(nextTopic, nextChapter.name, nextChapter.id, 1, nextChapter.topics.length);
    }
  };

  const navigateToPreviousTopic = () => {
    if (!selectedTopic) return;
    
    // Find current chapter and topic index
    const currentChapterIndex = chapters.findIndex(c => c.id === selectedTopic.chapterId);
    const currentChapter = chapters[currentChapterIndex];
    const currentTopicIndexInChapter = currentChapter.topics.findIndex(t => t.id === selectedTopic.topic.id);
    
    // Check if there's a previous topic in the same chapter
    if (currentTopicIndexInChapter > 0) {
      const prevTopic = currentChapter.topics[currentTopicIndexInChapter - 1];
      openTopic(prevTopic, currentChapter.name, currentChapter.id, currentTopicIndexInChapter, currentChapter.topics.length);
    } 
    // Check if there's a previous chapter
    else if (currentChapterIndex > 0) {
      const prevChapter = chapters[currentChapterIndex - 1];
      const prevTopic = prevChapter.topics[prevChapter.topics.length - 1];
      openTopic(prevTopic, prevChapter.name, prevChapter.id, prevChapter.topics.length, prevChapter.topics.length);
    }
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar currentScreen={currentScreen} onNavigate={navigateTo} />
      <main className="flex-1 ml-64">
        {currentScreen === 'dashboard' && (
          <Dashboard 
            onNavigateToCourses={() => navigateTo('courses')}
            onNavigateToFaculty={() => navigateTo('faculty')}
          />
        )}
        {currentScreen === 'courses' && (
          <CourseStructure 
            onBack={() => navigateTo('dashboard')}
            onTopicClick={openTopic}
          />
        )}
        {currentScreen === 'topic' && selectedTopic && (
          <TopicLearning
            topic={selectedTopic.topic}
            chapter={selectedTopic.chapter}
            topicNumber={selectedTopic.topicNumber}
            totalTopics={selectedTopic.totalTopics}
            onBack={() => navigateTo('courses')}
            onNextTopic={navigateToNextTopic}
            onPreviousTopic={navigateToPreviousTopic}
          />
        )}
        {currentScreen === 'faculty' && (
          <FacultyDashboard onBack={() => navigateTo('dashboard')} />
        )}
      </main>
    </div>
  );
}

export default App;