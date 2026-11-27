import React, { useState } from 'react';
import { CheckCircle2, Mic, MicOff } from 'lucide-react';
import { SpeechPlayer } from '../components/SpeechPlayer';
import { useAcademy } from '../context/AcademyContext';
import { CourseContentService } from '../services/CourseContentService';
import { SpeechService } from '../services/SpeechService';

export const AcademicSpeakingPage: React.FC = () => {
  const { language, progress, recordLessonProgress } = useAcademy();
  const lessons = CourseContentService.getModuleFLessons();
  const [activeId, setActiveId] = useState(lessons[0]?.id ?? '');
  const [recognizing, setRecognizing] = useState(false);
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [speechErr, setSpeechErr] = useState('');
  const [checklist, setChecklist] = useState<Record<number, boolean>>({});
  const [selfPracticeText, setSelfPracticeText] = useState('');

  const active = lessons.find((l) => l.id === activeId) ?? lessons[0];
  if (!active) return null;

  const speechSupported = SpeechService.isSpeechRecognitionSupported();
  const isCompleted = progress.some(
    (p) => p.lessonId === active.id && p.completed
  );

  const handleStartMic = () => {
    setSpeechErr('');
    setRecognizing(true);
    SpeechService.startRecognition(
      (txt) => {
        setSpokenTranscript(txt);
        setRecognizing(false);
      },
      (err) => {
        setSpeechErr(err);
        setRecognizing(false);
      }
    );
  };

  const handleMarkDone = async () => {
    const checkedCount = Object.values(checklist).filter(Boolean).length;
    await recordLessonProgress({
      lessonId: active.id,
      moduleId: 'F',
      completed: true,
      score: Math.max(1, checkedCount),
      maxScore: active.selfChecklistAr.length,
      timeSpentMinutes: 12,
    });
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-5">
        <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
          Module F · {language === 'ar' ? 'التحدث الأكاديمي والندوات' : 'Academic Speaking'}
        </div>
        <h1 className="mt-1 text-2xl md:text-3xl font-bold text-slate-900 dark:text-slate-100">
          {language === 'ar'
            ? 'الوحدة F: المناقشات الصفية والتحدث الأكاديمي'
            : 'Module F: Academic Speaking & Seminars'}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2">
          {lessons.map((l) => {
            const done = progress.some((p) => p.lessonId === l.id && p.completed);
            return (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  setActiveId(l.id);
                  setChecklist({});
                  setSpokenTranscript('');
                  setSelfPracticeText('');
                  setSpeechErr('');
                }}
                className={`w-full text-start rounded-xl border p-4 transition-colors ${
                  l.id === active.id
                    ? 'border-blue-700 bg-blue-50/70 dark:bg-blue-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-blue-400'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono-data">CEFR {l.cefrLevel}</span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </div>
                <div className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? l.titleAr : l.titleEn}
                </div>
              </button>
            );
          })}
        </aside>

        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {language === 'ar' ? active.titleAr : active.titleEn}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {active.scenarioAr}
                </p>
              </div>
              {isCompleted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{language === 'ar' ? 'مكتمل' : 'Completed'}</span>
                </span>
              )}
            </div>

            {/* Key Expressions */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'العبارات الأكاديمية المفتاحية' : 'Key Academic Expressions'}
              </h3>
              <div className="space-y-2.5">
                {active.keyExpressions.map((exp, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <div dir="ltr" className="font-latin text-left text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {exp.phraseEn}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {exp.usageAr} · <span className="font-latin">{exp.register}</span>
                      </div>
                    </div>
                    <SpeechPlayer text={exp.phraseEn} language={language} compact />
                  </div>
                ))}
              </div>
            </div>

            {/* Model Dialogue */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'حوار نموذجي' : 'Model Dialogue'}
              </h3>
              <div className="space-y-3 rounded-lg bg-slate-50 dark:bg-slate-800/40 p-4 border border-slate-200 dark:border-slate-800">
                {active.dialogue.map((line, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-latin text-xs font-bold text-blue-700 dark:text-blue-400">
                        {line.speaker}
                      </span>
                      <SpeechPlayer text={line.lineEn} language={language} compact />
                    </div>
                    <p dir="ltr" className="font-latin text-left text-sm text-slate-900 dark:text-slate-100">
                      {line.lineEn}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{line.noteAr}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Pronunciation Focus */}
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'تركيز النطق الصوتي' : 'Pronunciation Focus'}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {active.pronunciationFocus.map((pf, i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span dir="ltr" className="font-latin font-bold text-sm">
                        {pf.targetPhrase}
                      </span>
                      <SpeechPlayer text={pf.targetPhrase} language={language} compact />
                    </div>
                    <div className="font-mono-data text-xs text-slate-500">{pf.phonetic}</div>
                    <div className="text-xs text-slate-600 dark:text-slate-300">{pf.tipAr}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Practice (Speech Recognition + Self-Practice Fallback) */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'ar' ? 'تدريب التحدث العملي' : 'Guided Speaking Practice'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {active.practicePromptAr}
              </p>
              <p dir="ltr" className="font-latin text-left text-sm font-semibold text-slate-900 dark:text-slate-100">
                {active.practicePromptEn}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                {speechSupported ? (
                  <button
                    type="button"
                    disabled={recognizing}
                    onClick={handleStartMic}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-60 min-h-[44px]"
                  >
                    <Mic className="w-4 h-4" />
                    <span>
                      {recognizing
                        ? language === 'ar'
                          ? 'جاري الاستماع لصوتك...'
                          : 'Listening...'
                        : language === 'ar'
                          ? 'تسجيل محاولتك بالميكروفون'
                          : 'Test Pronunciation via Mic'}
                    </span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 text-xs text-amber-700 dark:text-amber-400">
                    <MicOff className="w-4 h-4 shrink-0" />
                    <span>
                      {language === 'ar'
                        ? 'التعرف الصوتي غير مدعوم في هذا المتصفح — استخدم التدريب الذاتي والقائمة المرجعية أدناه.'
                        : 'Browser speech recognition unavailable — use the structured self-practice mode below.'}
                    </span>
                  </div>
                )}
              </div>

              {spokenTranscript && (
                <div dir="ltr" className="font-latin text-left rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-3 text-sm">
                  <strong>Recognized Speech: </strong>
                  {spokenTranscript}
                </div>
              )}
              {speechErr && (
                <div className="text-xs text-rose-600 dark:text-rose-400">
                  {language === 'ar'
                    ? 'تعذر التقاط الصوت؛ يمكنك استخدام التدريب الذاتي الكتابي وقراءة النص بصوت مرتفع.'
                    : `Microphone unavailable (${speechErr}); practice reading aloud using the box below.`}
                </div>
              )}

              <textarea
                dir="ltr"
                rows={3}
                value={selfPracticeText}
                onChange={(e) => setSelfPracticeText(e.target.value)}
                placeholder="Draft your spoken response here and read it aloud twice..."
                className="font-latin text-left w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm"
              />

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {language === 'ar' ? 'قائمة التقييم الذاتي:' : 'Self-Evaluation Checklist:'}
                </div>
                {active.selfChecklistAr.map((item, idx) => (
                  <label key={idx} className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(checklist[idx])}
                      onChange={(e) =>
                        setChecklist((prev) => ({ ...prev, [idx]: e.target.checked }))
                      }
                      className="rounded border-slate-300 text-blue-700"
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>

              <button
                type="button"
                onClick={handleMarkDone}
                className="rounded-lg bg-blue-700 px-5 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 min-h-[44px]"
              >
                {language === 'ar' ? 'تسجيل إتمام درس التحدث' : 'Mark Speaking Lesson Complete'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
