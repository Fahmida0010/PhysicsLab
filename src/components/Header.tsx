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
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/95 dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800 transition-colors shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* Main Header Bar (Logo, Title, Desktop Search, Language, Theme) */}
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
          
          {/* Logo & Title */}
          <div
            className="flex items-center gap-2 sm:gap-3 shrink-0 cursor-pointer select-none"
            onClick={() => onResetFilters()}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 shrink-0">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 animate-pulse" />
            </div>
            <div className="min-w-0">
              <h1 className="font-bold text-base sm:text-lg leading-tight bg-gradient-to-r from-slate-900 via-blue-800 to-indigo-900 dark:from-white dark:via-blue-200 dark:to-cyan-200 bg-clip-text text-transparent truncate">
                {getTranslation('appTitle', currentLang)}
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 hidden sm:block truncate">
                {getTranslation('appSubtitle', currentLang)}
              </p>
            </div>
          </div>

          {/* Desktop Search Bar */}
          <div className="flex-1 max-w-md relative hidden md:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={getTranslation('searchPlaceholder', currentLang)}
              className="w-full pl-9 pr-8 py-2 text-sm rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
                title="Clear Search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Controls: Language Selector & Theme Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            
            {/* Language Selector Dropdown */}
            <div className="relative flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl px-2 py-1 border border-slate-200 dark:border-slate-700 min-h-[36px]">
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1 text-slate-500 dark:text-slate-400 shrink-0" />
              <select
                value={currentLang}
                onChange={(e) => onSelectLang(e.target.value as Language)}
                className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer pr-1"
                aria-label="Select Language"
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
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-colors min-w-[36px] min-h-[36px] flex items-center justify-center shadow-xs"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

          </div>
        </div>

        {/* Mobile Search Bar (Directly accessible on mobile) */}
        <div className="pb-2.5 pt-1 md:hidden">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={getTranslation('searchPlaceholder', currentLang)}
              className="w-full pl-9 pr-8 py-2 text-xs rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-1"
                title="Clear Search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* 1. Category Bar (সব বিষয়, ক্লাসিক্যাল বলবিদ্যা, etc.) */}
        <div className="flex items-center gap-1.5 sm:gap-2 py-2 overflow-x-auto no-scrollbar border-t border-slate-200/70 dark:border-slate-800/80 text-xs scroll-smooth">
          <button
            onClick={() => onSelectCategory('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 touch-manipulation ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30 ring-1 ring-blue-500'
                : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200/60 dark:border-slate-700/60'
            }`}
          >
            {getTranslation('allCategories', currentLang)}
          </button>
          {CATEGORIES_LIST.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all shrink-0 touch-manipulation ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30 ring-1 ring-blue-500'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200/60 dark:border-slate-700/60'
              }`}
            >
              {cat.name[currentLang] || cat.name.en}
            </button>
          ))}
        </div>

        {/* 2. Difficulty Level & Tag Filtering Toolbar (Never clips on mobile) */}
        <div className="flex items-center justify-between gap-2 py-2 border-t border-slate-200/70 dark:border-slate-800/50 text-xs overflow-x-auto no-scrollbar">
          
          {/* Difficulty Pills Container */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <span className="font-semibold text-slate-400 dark:text-slate-500 shrink-0 flex items-center gap-1 pr-1 text-[11px]">
              <Filter className="w-3 h-3 text-blue-500 dark:text-blue-400" />
              <span className="hidden sm:inline">{getTranslation('difficultyLabel', currentLang)}:</span>
            </span>

            <button
              onClick={() => onSelectDifficulty('all')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-all shrink-0 ${
                selectedDifficulty === 'all'
                  ? 'bg-slate-800 dark:bg-slate-700 text-white ring-1 ring-slate-600 font-bold'
                  : 'bg-slate-100 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200/60 dark:border-slate-700/40'
              }`}
            >
              {getTranslation('allDifficulties', currentLang)}
            </button>

            <button
              onClick={() => onSelectDifficulty('basic')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                selectedDifficulty === 'basic'
                  ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-500/20 font-bold ring-1 ring-emerald-500'
                  : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/30'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              {getTranslation('basic', currentLang)}
            </button>

            <button
              onClick={() => onSelectDifficulty('intermediate')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                selectedDifficulty === 'intermediate'
                  ? 'bg-amber-600 text-white shadow-sm shadow-amber-500/20 font-bold ring-1 ring-amber-500'
                  : 'bg-amber-500/10 text-amber-700 dark:text-amber-400 hover:bg-amber-500/20 border border-amber-500/30'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              {getTranslation('intermediate', currentLang)}
            </button>

            <button
              onClick={() => onSelectDifficulty('advanced')}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${
                selectedDifficulty === 'advanced'
                  ? 'bg-purple-600 text-white shadow-sm shadow-purple-500/20 font-bold ring-1 ring-purple-500'
                  : 'bg-purple-500/10 text-purple-700 dark:text-purple-400 hover:bg-purple-500/20 border border-purple-500/30'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
              {getTranslation('advanced', currentLang)}
            </button>
          </div>

          {/* Tags Dropdown & Reset Filters */}
          <div className="flex items-center gap-1.5 ml-auto shrink-0 pl-2">
            <div className="relative flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg px-2 py-1 border border-slate-200 dark:border-slate-700">
              <Tag className="w-3 h-3 mr-1 text-blue-500 dark:text-blue-400 shrink-0" />
              <select
                value={selectedTag}
                onChange={(e) => onSelectTag(e.target.value)}
                className="bg-transparent text-[11px] font-semibold text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer max-w-[100px] sm:max-w-[150px] truncate"
                aria-label="Filter by tag"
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
                className="flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30 text-[11px] font-semibold transition-all shrink-0"
                title="Reset active search & filters"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};


