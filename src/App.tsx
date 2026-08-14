import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  BookOpen,
  ArrowRight,
  Calculator,
  HelpCircle,
  Film,
  Sliders,
  CheckCircle2,
  Share2,
  ChevronDown,
  ChevronUp,
  Layers,
} from 'lucide-react';
import { Language, FormulaTopic } from './types/physics';
import { PHYSICS_TOPICS } from './data/physicsData';
import { getTranslation } from './data/translations';
import { Header } from './components/Header';
import { VisualDiagram } from './components/VisualDiagram';
import { Interactive3DSimulation } from './components/Interactive3DSimulation';
import { RealLifeAnimation } from './components/RealLifeAnimation';
import { PhysicsCalculator } from './components/PhysicsCalculator';
import { DynamicGraph } from './components/DynamicGraph';
import { WorkedExamples } from './components/WorkedExamples';
import { PracticeQuiz } from './components/PracticeQuiz';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTopicId, setActiveTopicId] = useState<string>(PHYSICS_TOPICS[0].id);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('physics_dark_mode');
    return saved !== null ? saved === 'true' : true;
  });
  const [mobileTopicsOpen, setMobileTopicsOpen] = useState<boolean>(false);

  // Synchronize dark class with HTML element & localStorage
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('physics_dark_mode', 'true');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('physics_dark_mode', 'false');
    }
  }, [darkMode]);

  // Collect available unique tags dynamically from all topics
  const availableTags = Array.from(
    new Set(PHYSICS_TOPICS.flatMap((t) => t.tags || []))
  ).sort();

  // Reset all search & filter states
  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedDifficulty('all');
    setSelectedTag('all');
    setSearchQuery('');
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedDifficulty !== 'all' ||
    selectedTag !== 'all' ||
    searchQuery.trim().length > 0;

  // Live simulation & calculator parameters
  const [params, setParams] = useState<Record<string, number>>({});

  // Active topic object
  const activeTopic = PHYSICS_TOPICS.find((t) => t.id === activeTopicId) || PHYSICS_TOPICS[0];

  // Initialize parameters when active topic changes
  useEffect(() => {
    const initialParams: Record<string, number> = {};
    activeTopic.variables.forEach((v) => {
      initialParams[v.symbol] = v.defaultVal;
    });
    setParams(initialParams);
  }, [activeTopicId]);

  // Param slider handler
  const handleParamChange = (symbol: string, value: number) => {
    setParams((prev) => ({ ...prev, [symbol]: value }));
  };

  // Filter topics by category, difficulty, tag, and search query
  const filteredTopics = PHYSICS_TOPICS.filter((t) => {
    const q = searchQuery.trim().toLowerCase();

    const matchesCategory = selectedCategory === 'all' || t.categoryId === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || t.difficulty === selectedDifficulty;
    const matchesTag =
      selectedTag === 'all' || t.tags.some((tag) => tag.toLowerCase() === selectedTag.toLowerCase());

    if (!q) {
      return matchesCategory && matchesDifficulty && matchesTag;
    }

    const titleEn = (t.title?.en || '').toLowerCase();
    const titleBn = (t.title?.bn || '').toLowerCase();
    const titleEs = (t.title?.es || '').toLowerCase();
    const titleZh = (t.title?.zh || '').toLowerCase();
    const formula = (t.formulaTex || '').toLowerCase();
    const defEn = (t.definition?.en || '').toLowerCase();
    const defBn = (t.definition?.bn || '').toLowerCase();
    const category = (t.categoryId || '').toLowerCase();
    const difficulty = (t.difficulty || '').toLowerCase();
    const tagsStr = (t.tags || []).join(' ').toLowerCase();
    const id = (t.id || '').toLowerCase();

    const matchesSearch =
      titleEn.includes(q) ||
      titleBn.includes(q) ||
      titleEs.includes(q) ||
      titleZh.includes(q) ||
      formula.includes(q) ||
      defEn.includes(q) ||
      defBn.includes(q) ||
      category.includes(q) ||
      difficulty.includes(q) ||
      tagsStr.includes(q) ||
      id.includes(q) ||
      t.variables.some(
        (v) =>
          v.symbol.toLowerCase().includes(q) ||
          (v.name?.en || '').toLowerCase().includes(q) ||
          (v.name?.bn || '').toLowerCase().includes(q)
      );

    return matchesCategory && matchesDifficulty && matchesTag && matchesSearch;
  });

  // Helper function to render color-coded difficulty badges
  const renderDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case 'basic':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold capitalize bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            {getTranslation('basic', currentLang)}
          </span>
        );
      case 'intermediate':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold capitalize bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            {getTranslation('intermediate', currentLang)}
          </span>
        );
      case 'advanced':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold capitalize bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/30 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
            {getTranslation('advanced', currentLang)}
          </span>
        );
      default:
        return null;
    }
  };

  // Auto-switch active topic if current activeTopicId is not present in filtered search results
  useEffect(() => {
    if (filteredTopics.length > 0 && !filteredTopics.some((t) => t.id === activeTopicId)) {
      setActiveTopicId(filteredTopics[0].id);
    }
  }, [searchQuery, selectedCategory, selectedDifficulty, selectedTag]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-blue-600 selection:text-white transition-colors">
      
      {/* Top Navigation Header */}
      <Header
        currentLang={currentLang}
        onSelectLang={setCurrentLang}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        selectedDifficulty={selectedDifficulty}
        onSelectDifficulty={setSelectedDifficulty}
        selectedTag={selectedTag}
        onSelectTag={setSelectedTag}
        availableTags={availableTags}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onResetFilters={handleResetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {/* Main Content Layout */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        
        {/* Topic Selector Sidebar / Grid (Cols 1-4) */}
        <aside className="lg:col-span-4 space-y-3 sm:space-y-4">
          
          {/* Mobile Topic Accordion Header */}
          <div className="flex items-center justify-between p-2.5 sm:p-1 bg-white dark:bg-slate-900/90 lg:bg-transparent rounded-xl border border-slate-200 dark:border-slate-800 lg:border-none shadow-xs">
            <button
              onClick={() => setMobileTopicsOpen(!mobileTopicsOpen)}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-400 hover:text-blue-600 dark:hover:text-white transition-colors lg:pointer-events-none w-full lg:w-auto justify-between lg:justify-start"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>{getTranslation('topicsMenu', currentLang)} ({filteredTopics.length})</span>
              </div>
              <div className="lg:hidden flex items-center gap-1.5 text-xs text-blue-600 dark:text-blue-400 font-semibold lowercase">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-normal truncate max-w-[140px]">
                  {activeTopic.title[currentLang] || activeTopic.title.en}
                </span>
                {mobileTopicsOpen ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
              </div>
            </button>

            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="hidden lg:inline text-[11px] text-rose-500 hover:text-rose-600 dark:text-rose-400 dark:hover:text-rose-300 font-medium underline shrink-0"
              >
                Clear Filters
              </button>
            )}
          </div>

          <div className={`space-y-2 max-h-[calc(100vh-180px)] overflow-y-auto pr-1 ${mobileTopicsOpen ? 'block' : 'hidden lg:block'}`}>
            {filteredTopics.map((topic) => {
              const isActive = topic.id === activeTopicId;
              return (
                <button
                  key={topic.id}
                  onClick={() => {
                    setActiveTopicId(topic.id);
                    setMobileTopicsOpen(false);
                  }}
                  className={`w-full p-3 sm:p-4 rounded-xl text-left transition-all border ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-600/10 border-blue-500 text-blue-900 dark:text-white shadow-md shadow-blue-500/10 ring-1 ring-blue-500/30'
                      : 'bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1 gap-2">
                    <span className="font-bold text-sm leading-tight">
                      {topic.title[currentLang] || topic.title.en}
                    </span>
                    {isActive && <Sparkles className="w-4 h-4 text-blue-600 dark:text-cyan-400 animate-pulse shrink-0" />}
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 my-1.5">
                    <span className="font-mono text-blue-700 dark:text-cyan-400 font-bold bg-slate-100 dark:bg-slate-950 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800 text-[11px] sm:text-xs">
                      {topic.formulaTex}
                    </span>
                    {renderDifficultyBadge(topic.difficulty)}
                  </div>

                  {/* Interactive Tag Chips */}
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {topic.tags.map((tag) => (
                      <span
                        key={tag}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedTag(selectedTag === tag ? 'all' : tag);
                        }}
                        className={`text-[10px] px-1.5 py-0.5 rounded transition-all cursor-pointer ${
                          selectedTag === tag
                            ? 'bg-blue-600 text-white font-bold'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-950 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white border border-slate-200 dark:border-slate-800'
                        }`}
                        title={`Filter by tag #${tag}`}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}

            {filteredTopics.length === 0 && (
              <div className="p-6 sm:p-8 text-center bg-white dark:bg-slate-900/40 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 text-xs space-y-3 shadow-xs">
                <p>No physics formulas match the current search & filters.</p>
                <button
                  onClick={handleResetFilters}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all text-xs shadow-sm shadow-blue-500/20"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* Main Interactive Topic Content View (Cols 5-12) */}
        <section className="lg:col-span-8 space-y-6 sm:space-y-8">
          
          {/* 1. TOPIC HEADER & MATH FORMULA BOX */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-6 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-lg relative overflow-hidden transition-colors">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-950 dark:text-blue-400 dark:border-blue-800/60">
                  {activeTopic.categoryId}
                </span>
                {renderDifficultyBadge(activeTopic.difficulty)}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Physics Topic link copied to clipboard!');
                  }}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-400 dark:hover:text-white transition-all text-xs flex items-center gap-1 border border-slate-200 dark:border-slate-700"
                  title="Share Topic"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
              {activeTopic.title[currentLang] || activeTopic.title.en}
            </h2>

            {/* Active Topic Tag Badges */}
            <div className="flex flex-wrap items-center gap-1.5 mb-5">
              {activeTopic.tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? 'all' : tag)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                    selectedTag === tag
                      ? 'bg-blue-600 text-white font-bold border-blue-400 shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-200 dark:bg-slate-950/80 dark:text-slate-300 dark:hover:bg-slate-800 dark:border-slate-800'
                  }`}
                >
                  #{tag}
                </button>
              ))}
            </div>

            {/* Formula Math Card */}
            <div className="bg-slate-100 dark:bg-slate-950 p-4 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800/80 text-center relative">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1">
                {getTranslation('formulaSection', currentLang)}
              </span>
              <div className="text-2xl sm:text-4xl font-black font-mono text-blue-700 dark:text-cyan-400 tracking-wide">
                {activeTopic.formulaTex}
              </div>
            </div>
          </div>

          {/* 2. DEFINITION & SIMPLE EXPLANATION */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-6 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-lg space-y-4 transition-colors">
            <h3 className="font-bold text-base text-blue-600 dark:text-cyan-400 flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              {getTranslation('definitionSection', currentLang)}
            </h3>

            <div className="space-y-3 text-sm leading-relaxed">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200">
                <span className="font-bold text-blue-600 dark:text-cyan-400 block mb-1">Scientific Definition:</span>
                {activeTopic.definition[currentLang] || activeTopic.definition.en}
              </div>

              <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/40 text-blue-950 dark:text-blue-100">
                <span className="font-bold text-blue-700 dark:text-blue-400 block mb-1">In Simple Language:</span>
                {activeTopic.simpleExplanation[currentLang] || activeTopic.simpleExplanation.en}
              </div>
            </div>
          </div>

          {/* 3. VARIABLES & SYMBOL LEGEND */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-6 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-lg transition-colors">
            <h3 className="font-bold text-base text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              {getTranslation('variablesSection', currentLang)}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {activeTopic.variables.map((v) => (
                <div key={v.symbol} className="bg-slate-50 dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-cyan-950 text-blue-700 dark:text-cyan-400 font-mono font-bold text-base flex items-center justify-center shrink-0 border border-blue-200 dark:border-cyan-800/50">
                    {v.symbol}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-slate-800 dark:text-slate-200">
                        {v.name[currentLang] || v.name.en}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-slate-900 text-blue-700 dark:text-cyan-400 border border-slate-200 dark:border-slate-800">
                        {v.unit}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {v.description[currentLang] || v.description.en}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. VISUAL VECTOR DIAGRAM */}
          <VisualDiagram topic={activeTopic} currentLang={currentLang} params={params} />

          {/* 5. INTERACTIVE 3D MOTION SIMULATION */}
          <Interactive3DSimulation
            topic={activeTopic}
            currentLang={currentLang}
            params={params}
            onParamChange={handleParamChange}
          />

          {/* 6. REAL LIFE ANIMATION */}
          <RealLifeAnimation topic={activeTopic} currentLang={currentLang} />

          {/* 7. STEP-BY-STEP PHYSICS CALCULATOR */}
          <PhysicsCalculator
            topic={activeTopic}
            currentLang={currentLang}
            params={params}
            onParamChange={handleParamChange}
          />

          {/* 8. DYNAMIC INTERACTIVE GRAPH */}
          <DynamicGraph topic={activeTopic} currentLang={currentLang} params={params} />

          {/* 9. WORKED EXAMPLES */}
          <WorkedExamples topic={activeTopic} currentLang={currentLang} />

          {/* 10. PRACTICE QUIZ */}
          <PracticeQuiz topic={activeTopic} currentLang={currentLang} />

          {/* 11. RELATED FORMULAS */}
          {activeTopic.relatedIds.length > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-6 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white shadow-lg transition-colors">
              <h3 className="font-bold text-sm text-slate-500 dark:text-slate-300 uppercase tracking-wider mb-3">
                {getTranslation('relatedSection', currentLang)}
              </h3>
              <div className="flex flex-wrap gap-2">
                {activeTopic.relatedIds.map((relId) => {
                  const relTopic = PHYSICS_TOPICS.find((t) => t.id === relId);
                  if (!relTopic) return null;
                  return (
                    <button
                      key={relId}
                      onClick={() => setActiveTopicId(relId)}
                      className="px-3.5 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-blue-700 dark:bg-slate-950 dark:hover:bg-slate-800 dark:border-slate-800 dark:text-cyan-400 dark:hover:text-cyan-300 text-xs font-semibold transition-all flex items-center gap-1.5"
                    >
                      <span>{relTopic.title[currentLang] || relTopic.title.en}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

        </section>

      </main>

    </div>
  );
}
