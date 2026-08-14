import React from 'react';
import { Search, Sun, Moon, Globe, Sparkles, X, Filter, Tag, RotateCcw } from 'lucide-react';
import { Language } from '../types/physics';
import { CATEGORIES_LIST } from '../data/physicsData';
import { getTranslation } from '../data/translations';

interface HeaderProps {
  currentLang: Language;
  onSelectLang: (lang: Language) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  selectedDifficulty: string;
  onSelectDifficulty: (difficulty: string) => void;
  selectedTag: string;
  onSelectTag: (tag: string) => void;
  availableTags: string[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onSelectLang,
  selectedCategory,
  onSelectCategory,
  selectedDifficulty,
  onSelectDifficulty,
  selectedTag,
  onSelectTag,
  availableTags,
  searchQuery,
  onSearchChange,
  darkMode,
  onToggleDarkMode,
  onResetFilters,
  hasActiveFilters,
}) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 transition-colors shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Header Bar */}
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3 shrink-0 cursor-pointer" onClick={() => onResetFilters()}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight bg-gradient-to-r from-slate-900 via-blue-800 to-indigo-900 dark:from-white dark:via-blue-200 dark:to-cyan-200 bg-clip-text text-transparent">
                {getTranslation('appTitle', currentLang)}
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
                {getTranslation('appSubtitle', currentLang)}
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md relative hidden md:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={getTranslation('searchPlaceholder', currentLang)}
              className="w-full pl-9 pr-8 py-2 text-sm rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
                title="Clear Search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Top Controls */}
          <div className="flex items-center gap-2">
            
            {/* Language Dropdown Selector */}
            <div className="relative flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700">
              <Globe className="w-4 h-4 ml-2 mr-1 text-slate-500 dark:text-slate-400" />
              <select
                value={currentLang}
                onChange={(e) => onSelectLang(e.target.value as Language)}
                className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-200 pr-2 py-1 focus:outline-none cursor-pointer"
              >
                <option value="en">English (EN)</option>
                <option value="bn">বাংলা (BN)</option>
                <option value="es">Español (ES)</option>
                <option value="zh">中文 (ZH)</option>
              </select>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

          </div>
        </div>

        {/* Physical Branch Filter Bar */}
        <div className="flex items-center gap-2 py-2 overflow-x-auto no-scrollbar border-t border-slate-100 dark:border-slate-800/60 text-xs">
          <span className="font-semibold text-slate-400 dark:text-slate-500 shrink-0 hidden sm:inline-block pr-1">
            {getTranslation('filterByBranch', currentLang)}:
          </span>

          <button
            onClick={() => onSelectCategory('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30 font-bold'
                : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {getTranslation('allCategories', currentLang)}
          </button>
          {CATEGORIES_LIST.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30 font-bold'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.name[currentLang] || cat.name.en}
            </button>
          ))}
        </div>

        {/* Difficulty Level & Tag Filtering Sub-Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-2 border-t border-slate-100 dark:border-slate-800/40 text-xs">
          
          {/* Difficulty Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
            <span className="font-semibold text-slate-400 dark:text-slate-500 shrink-0 flex items-center gap-1 pr-1">
              <Filter className="w-3.5 h-3.5 text-blue-400" />
              {getTranslation('difficultyLabel', currentLang)}:
            </span>

            <button
              onClick={() => onSelectDifficulty('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                selectedDifficulty === 'all'
                  ? 'bg-slate-800 text-white ring-1 ring-slate-600'
                  : 'bg-slate-100 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {getTranslation('allDifficulties', currentLang)}
            </button>

            <button
              onClick={() => onSelectDifficulty('basic')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedDifficulty === 'basic'
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-500/20 font-bold'
                  : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/20'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              {getTranslation('basic', currentLang)}
            </button>

            <button
              onClick={() => onSelectDifficulty('intermediate')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedDifficulty === 'intermediate'
                  ? 'bg-amber-600 text-white shadow-sm shadow-amber-500/20 font-bold'
                  : 'bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 border border-amber-500/20'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              {getTranslation('intermediate', currentLang)}
            </button>

            <button
              onClick={() => onSelectDifficulty('advanced')}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                selectedDifficulty === 'advanced'
                  ? 'bg-purple-600 text-white shadow-sm shadow-purple-500/20 font-bold'
                  : 'bg-purple-500/10 text-purple-600 dark:text-purple-400 hover:bg-purple-500/20 border border-purple-500/20'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-purple-400"></span>
              {getTranslation('advanced', currentLang)}
            </button>
          </div>

          {/* Tags Dropdown / Filter Selector */}
          <div className="flex items-center gap-2 ml-auto">
            <div className="relative flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg px-2 py-1 border border-slate-200 dark:border-slate-700">
              <Tag className="w-3.5 h-3.5 mr-1.5 text-blue-400" />
              <select
                value={selectedTag}
                onChange={(e) => onSelectTag(e.target.value)}
                className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer max-w-[160px] truncate"
              >
                <option value="all">{getTranslation('allTags', currentLang)}</option>
                {availableTags.map((tag) => (
                  <option key={tag} value={tag}>
                    #{tag}
                  </option>
                ))}
              </select>
            </div>

            {/* Reset All Filters Button */}
            {hasActiveFilters && (
              <button
                onClick={onResetFilters}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/20 text-xs font-medium transition-all"
                title="Reset active search & filters"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

        </div>

        {/* Mobile Search Bar */}
        <div className="pb-3 md:hidden border-t border-slate-100 dark:border-slate-800 pt-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={getTranslation('searchPlaceholder', currentLang)}
              className="w-full pl-9 pr-8 py-1.5 text-sm rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

      </div>
    </header>
  );
};

