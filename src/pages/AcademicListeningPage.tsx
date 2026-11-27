import React, { useState } from 'react';
import { CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { ExerciseRunner } from '../components/ExerciseRunner';
import { SpeechPlayer } from '../components/SpeechPlayer';
import { useAcademy } from '../context/AcademyContext';
import { CourseContentService } from '../services/CourseContentService';

export const AcademicListeningPage: React.FC = () => {
  const { language, progress, recordLessonProgress } = useAcademy();
  const tracks = CourseContentService.getModuleETracks();
  const [activeId, setActiveId] = useState(tracks[0]?.id ?? '');
  const [showTranscript, setShowTranscript] = useState(false);
  const [notes, setNotes] = useState('');

  const active = tracks.find((t) => t.id === activeId) ?? tracks[0];
  if (!active) return null;

  const fullScript = active.segments.map((s) => s.textEn).join(' ');
  const isCompleted = progress.some(
    (p) => p.lessonId === active.id && p.completed
  );

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          Module E · {language === 'ar' ? 'الاستماع الأكاديمي وتدوين الملاحظات' : 'Academic Listening'}
        </div>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {language === 'ar'
            ? 'الوحدة E: المحاضرات الجامعية والندوات'
            : 'Module E: University Lectures & Seminars'}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2">
          {tracks.map((track) => {
            const done = progress.some(
              (p) => p.lessonId === track.id && p.completed
            );
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => {
                  setActiveId(track.id);
                  setShowTranscript(false);
                  setNotes('');
                }}
                className={`w-full text-start rounded-xl border p-4 transition-colors ${
                  track.id === active.id
                    ? 'border-blue-700 bg-blue-50/70 dark:bg-blue-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {language === 'ar' ? track.formatAr : track.format} · {track.cefrLevel}
                  </span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? track.titleAr : track.titleEn}
                </div>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono-data">
                  {active.formatAr} · {active.cefrLevel} · {active.durationLabel}
                </div>
                <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? active.titleAr : active.titleEn}
                </h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  {active.contextAr}
                </p>
              </div>
              {isCompleted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{language === 'ar' ? 'مكتمل' : 'Completed'}</span>
                </span>
              )}
            </div>

            {/* Audio Controls */}
            <div className="rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-4 space-y-3">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                {language === 'ar'
                  ? 'مشغّل المحاضرة الصوتي (متوفر دون إنترنت عبر نطق المتصفح مع التحكم بالسرعة)'
                  : 'Lecture Audio Player (Offline Browser Speech with Speed Controls)'}
              </div>
              <SpeechPlayer
                text={fullScript}
                language={language}
                labelAr="تشغيل المقطع الكامل"
                labelEn="Play Full Recording"
              />
            </div>

            {/* Key Terms & Note-taking Prompts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? 'مصطلحات مفتاحية قبل الاستماع' : 'Pre-Listening Key Terms'}
                </h3>
                <ul className="space-y-1.5 text-xs">
                  {active.keyTerms.map((kt) => (
                    <li key={kt.term} className="flex items-center justify-between gap-2">
                      <span dir="ltr" className="font-latin font-semibold text-slate-800 dark:text-slate-200">
                        {kt.term}
                      </span>
                      <span className="text-slate-600 dark:text-slate-400">{kt.meaningAr}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? 'نقاط تدوين الملاحظات' : 'Note-Taking Prompts'}
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc list-inside">
                  {active.noteTakingPromptsAr.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Lecture Notes Scratchpad */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                {language === 'ar' ? 'دفتر ملاحظاتك أثناء الاستماع' : 'Your Lecture Notes'}
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  language === 'ar'
                    ? 'دوّن الأفكار الرئيسية والأرقام المذكورة هنا...'
                    : 'Jot down main arguments, definitions, and key figures...'
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm"
              />
            </div>

            {/* Transcript Toggle */}
            <div>
              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                {showTranscript ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
                <span>
                  {showTranscript
                    ? language === 'ar'
                      ? 'إخفاء النص المكتوب'
                      : 'Hide Transcript'
                    : language === 'ar'
                      ? 'عرض النص المكتوب بعد الاستماع'
                      : 'Show Transcript'}
                </span>
              </button>

              {showTranscript && (
                <div
                  dir="ltr"
                  className="font-latin text-left mt-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-4 space-y-3 text-sm"
                >
                  {active.segments.map((seg, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-blue-700 dark:text-blue-400">
                          {seg.speaker}
                        </span>
                        <SpeechPlayer text={seg.textEn} language={language} compact />
                      </div>
                      <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                        {seg.textEn}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <ExerciseRunner
            key={active.id}
            items={active.questions}
            language={language}
            titleAr="اختبار الفهم السماعي"
            titleEn="Listening Comprehension Check"
            onComplete={(score, maxScore) =>
              recordLessonProgress({
                lessonId: active.id,
                moduleId: 'E',
                completed: true,
                score,
                maxScore,
                timeSpentMinutes: 12,
              })
            }
          />
        </div>
      </div>
    </div>
  );
};
