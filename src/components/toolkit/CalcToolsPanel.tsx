import React, { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import type { UniversityToolId } from '../../data/universityToolsData';
import {
  calculateGpa,
  convertScientificUnit,
  GPA_GRADE_OPTIONS,
  type GpaCourseInput,
  type GpaScale,
  type UnitCategory,
} from '../../utils/universityToolsLogic';
import {
  INPUT_CLS,
  LABEL_CLS,
  STAT_BOX_CLS,
  ToolActionBar,
  useLocalStorageState,
} from './toolkitShared';

interface Props {
  toolId: UniversityToolId;
  isEn: boolean;
}

const DEFAULT_GPA_COURSES: GpaCourseInput[] = [
  { id: 'c1', name: 'مقرر التخصص 1', credits: 3, grade: 'A+' },
  { id: 'c2', name: 'مقرر المهارات', credits: 2, grade: 'A' },
  { id: 'c3', name: 'التحليل والتصميم', credits: 3, grade: 'B+' },
];

export function CalcToolsPanel({ toolId, isEn }: Props) {
  // 1. GPA Calculator
  const [gpaScale, setGpaScale] = useLocalStorageState<GpaScale>('artdom_tk_gpa_scale', 5);
  const [prevGpa, setPrevGpa] = useLocalStorageState<number>('artdom_tk_prev_gpa', 4.2);
  const [prevCredits, setPrevCredits] = useLocalStorageState<number>('artdom_tk_prev_credits', 45);
  const [gpaCourses, setGpaCourses] = useLocalStorageState<GpaCourseInput[]>(
    'artdom_tk_gpa_courses',
    DEFAULT_GPA_COURSES,
  );

  // 5. Course Grade Distribution
  const [gradeItems, setGradeItems] = useLocalStorageState<
    Array<{ id: string; label: string; max: number; earned: number }>
  >('artdom_tk_grade_dist', [
    { id: 'g1', label: 'الاختبار النصفي (ميدتيرم)', max: 25, earned: 22 },
    { id: 'g2', label: 'الكويزات والواجبات', max: 20, earned: 18 },
    { id: 'g3', label: 'الحضور والمشاركة', max: 10, earned: 9 },
    { id: 'g4', label: 'الاختبار النهائي', max: 45, earned: 39 },
  ]);

  // 8. Scientific Unit Converter
  const [unitCat, setUnitCat] = useState<UnitCategory>('length');
  const [unitVal, setUnitVal] = useState(2.5);
  const [unitFrom, setUnitFrom] = useState('km');
  const [unitTo, setUnitTo] = useState('m');

  // 9. Student Budget
  const [budgetIncome, setBudgetIncome] = useLocalStorageState<number>('artdom_tk_budget_inc', 1500);
  const [budgetItems, setBudgetItems] = useLocalStorageState<
    Array<{ id: string; label: string; amount: number }>
  >('artdom_tk_budget_items', [
    { id: 'b1', label: 'المواصلات والوقود', amount: 300 },
    { id: 'b2', label: 'الطعام والقهوة', amount: 450 },
    { id: 'b3', label: 'الطباعة والكتب', amount: 150 },
    { id: 'b4', label: 'الإنترنت والاتصالات', amount: 120 },
  ]);

  const gpaRes = useMemo(
    () => calculateGpa(gpaCourses, gpaScale, prevGpa, prevCredits),
    [gpaCourses, gpaScale, prevGpa, prevCredits],
  );

  if (toolId === 'gpa-calc') {
    const copySummary = `GPA (${gpaScale}.0): Term ${gpaRes.semesterGpa} (${gpaRes.semesterCredits} cr) | Cumulative ${gpaRes.cumulativeGpa} (${gpaRes.totalCredits} cr) - ${isEn ? gpaRes.standingEn : gpaRes.standingAr}`;
    return (
      <div className="w-full min-w-0 max-w-full space-y-4">
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
          <div className="inline-flex max-w-full flex-wrap rounded-xl border border-[#0F2942]/15 bg-white p-1">
            {([5, 4] as GpaScale[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setGpaScale(s)}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors ${
                  gpaScale === s ? 'bg-[#142D8C] text-white' : 'text-[#334E68] hover:bg-slate-100'
                }`}
              >
                {isEn ? `Scale ${s}.0` : `نظام من ${s}`}
              </button>
            ))}
          </div>
          <div className="grid w-full min-w-0 grid-cols-1 gap-2.5 md:grid-cols-2 sm:w-auto">
            <div className="min-w-0">
              <label className={LABEL_CLS}>{isEn ? 'Prev GPA' : 'المعدل السابق'}</label>
              <input
                type="number"
                step="0.01"
                min={0}
                max={gpaScale}
                value={prevGpa}
                onChange={(e) => setPrevGpa(Number(e.target.value))}
                className={INPUT_CLS}
              />
            </div>
            <div className="min-w-0">
              <label className={LABEL_CLS}>{isEn ? 'Prev Credits' : 'الساعات السابقة'}</label>
              <input
                type="number"
                min={0}
                value={prevCredits}
                onChange={(e) => setPrevCredits(Number(e.target.value))}
                className={INPUT_CLS}
              />
            </div>
          </div>
        </div>

        <div className="w-full min-w-0 space-y-2">
          {gpaCourses.map((course, idx) => (
            <div key={course.id} className="grid w-full min-w-0 grid-cols-1 items-center gap-2 rounded-xl border border-[#0F2942]/10 bg-white/70 p-2.5 md:grid-cols-12 md:border-0 md:bg-transparent md:p-0">
              <input
                type="text"
                value={course.name}
                placeholder={`${isEn ? 'Course' : 'المادة'} ${idx + 1}`}
                onChange={(e) =>
                  setGpaCourses((prev) =>
                    prev.map((c) => (c.id === course.id ? { ...c, name: e.target.value } : c)),
                  )
                }
                className={`${INPUT_CLS} md:col-span-5`}
              />
              <input
                type="number"
                min={1}
                max={10}
                value={course.credits}
                aria-label="credits"
                onChange={(e) =>
                  setGpaCourses((prev) =>
                    prev.map((c) =>
                      c.id === course.id ? { ...c, credits: Number(e.target.value) } : c,
                    ),
                  )
                }
                className={`${INPUT_CLS} md:col-span-3`}
              />
              <select
                value={course.grade}
                onChange={(e) =>
                  setGpaCourses((prev) =>
                    prev.map((c) => (c.id === course.id ? { ...c, grade: e.target.value } : c)),
                  )
                }
                className={`${INPUT_CLS} md:col-span-3`}
              >
                {GPA_GRADE_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              <button
                type="button"
                aria-label="remove course"
                onClick={() =>
                  setGpaCourses((prev) =>
                    prev.length > 1 ? prev.filter((c) => c.id !== course.id) : prev,
                  )
                }
                className="flex h-9 w-full items-center justify-center rounded-xl text-rose-600 hover:bg-rose-50 md:col-span-1"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setGpaCourses((prev) => [
                ...prev,
                { id: `c_${Date.now()}`, name: '', credits: 3, grade: 'A' },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#00A884]/35 bg-[#00A884]/10 px-3 py-1.5 text-xs font-extrabold text-[#007A65] hover:bg-[#00A884]/20"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{isEn ? 'Add Course' : 'إضافة مادة'}</span>
          </button>
        </div>

        <div className="grid w-full min-w-0 grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          <div className={STAT_BOX_CLS}>
            <p className="text-xs font-bold text-[#46607A]">{isEn ? 'Term GPA' : 'المعدل الفصلي'}</p>
            <p className="mt-1 font-mono text-xl font-black text-[#142D8C]" dir="ltr">
              {gpaRes.semesterGpa} / {gpaScale}
            </p>
          </div>
          <div className={STAT_BOX_CLS}>
            <p className="text-xs font-bold text-[#46607A]">
              {isEn ? 'Cumulative GPA' : 'المعدل التراكمي'}
            </p>
            <p className="mt-1 font-mono text-xl font-black text-[#007A65]" dir="ltr">
              {gpaRes.cumulativeGpa} / {gpaScale}
            </p>
          </div>
          <div className={STAT_BOX_CLS}>
            <p className="text-xs font-bold text-[#46607A]">
              {isEn ? 'Total Credits' : 'إجمالي الساعات'}
            </p>
            <p className="mt-1 font-mono text-xl font-black text-[#0F2942]" dir="ltr">
              {gpaRes.totalCredits}
            </p>
          </div>
          <div className={STAT_BOX_CLS}>
            <p className="text-xs font-bold text-[#46607A]">{isEn ? 'Standing' : 'التقدير العام'}</p>
            <p className="mt-1 text-sm font-black text-[#0F2942]">
              {isEn ? gpaRes.standingEn : gpaRes.standingAr}
            </p>
          </div>
        </div>

        <ToolActionBar
          isEn={isEn}
          copyText={copySummary}
          onClear={() => {
            setPrevGpa(0);
            setPrevCredits(0);
            setGpaCourses([{ id: 'c_reset', name: '', credits: 3, grade: 'A' }]);
          }}
        />
      </div>
    );
  }

  if (toolId === 'course-grade-dist') {
    const totalWeight = gradeItems.reduce((s, i) => s + i.max, 0);
    const totalEarned = gradeItems.reduce((s, i) => s + Math.min(i.max, Math.max(0, i.earned)), 0);
    const summary =
      gradeItems.map((i) => `${i.label}: ${i.earned}/${i.max}`).join(' | ') +
      ` => ${totalEarned}/${totalWeight}`;

    return (
      <div className="w-full min-w-0 max-w-full space-y-4">
        <div className="w-full min-w-0 space-y-2">
          {gradeItems.map((item) => (
            <div key={item.id} className="grid w-full min-w-0 grid-cols-1 items-center gap-2 rounded-xl border border-[#0F2942]/10 bg-white/70 p-2.5 md:grid-cols-12 md:border-0 md:bg-transparent md:p-0">
              <input
                type="text"
                value={item.label}
                onChange={(e) =>
                  setGradeItems((prev) =>
                    prev.map((x) => (x.id === item.id ? { ...x, label: e.target.value } : x)),
                  )
                }
                className={`${INPUT_CLS} md:col-span-5`}
              />
              <input
                type="number"
                min={0}
                value={item.earned}
                aria-label="earned"
                onChange={(e) =>
                  setGradeItems((prev) =>
                    prev.map((x) =>
                      x.id === item.id ? { ...x, earned: Number(e.target.value) } : x,
                    ),
                  )
                }
                className={`${INPUT_CLS} md:col-span-3`}
              />
              <input
                type="number"
                min={1}
                value={item.max}
                aria-label="max"
                onChange={(e) =>
                  setGradeItems((prev) =>
                    prev.map((x) =>
                      x.id === item.id ? { ...x, max: Number(e.target.value) } : x,
                    ),
                  )
                }
                className={`${INPUT_CLS} md:col-span-3`}
              />
              <button
                type="button"
                aria-label="delete grade item"
                onClick={() =>
                  setGradeItems((prev) =>
                    prev.length > 1 ? prev.filter((x) => x.id !== item.id) : prev,
                  )
                }
                className="flex h-9 w-full items-center justify-center rounded-xl text-rose-600 hover:bg-rose-50 md:col-span-1"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              setGradeItems((prev) => [
                ...prev,
                { id: `gi_${Date.now()}`, label: isEn ? 'Quiz' : 'تقييم إضافي', max: 10, earned: 0 },
              ])
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#00A884]/35 bg-[#00A884]/10 px-3 py-1.5 text-xs font-extrabold text-[#007A65]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{isEn ? 'Add Component' : 'إضافة بند تقييم'}</span>
          </button>
        </div>

        <div className="grid w-full min-w-0 grid-cols-1 gap-3 md:grid-cols-3">
          <div className={STAT_BOX_CLS}>
            <p className="text-xs font-bold text-[#46607A]">{isEn ? 'Total Score' : 'مجموعك الحالي'}</p>
            <p className="mt-1 font-mono text-xl font-black text-[#142D8C]">{totalEarned}</p>
          </div>
          <div className={STAT_BOX_CLS}>
            <p className="text-xs font-bold text-[#46607A]">{isEn ? 'Weights Sum' : 'مجموع الأوزان'}</p>
            <p
              className={`mt-1 font-mono text-xl font-black ${
                totalWeight === 100 ? 'text-[#007A65]' : 'text-amber-600'
              }`}
            >
              {totalWeight}%
            </p>
          </div>
          <div className={STAT_BOX_CLS}>
            <p className="text-xs font-bold text-[#46607A]">{isEn ? 'Current %' : 'النسبة المئوية'}</p>
            <p className="mt-1 font-mono text-xl font-black text-[#0F2942]">
              {totalWeight > 0 ? Math.round((totalEarned / totalWeight) * 100) : 0}%
            </p>
          </div>
        </div>

        <ToolActionBar
          isEn={isEn}
          copyText={summary}
          onClear={() =>
            setGradeItems((prev) => prev.map((x) => ({ ...x, earned: 0 })))
          }
        />
      </div>
    );
  }

  if (toolId === 'unit-converter') {
    const unitsMap: Record<UnitCategory, string[]> = {
      length: ['m', 'km', 'cm', 'mm', 'in', 'ft'],
      mass: ['kg', 'g', 'mg', 'lb'],
      temp: ['C', 'F', 'K'],
      data: ['B', 'KB', 'MB', 'GB', 'TB'],
      pressure: ['Pa', 'kPa', 'bar', 'psi', 'atm'],
      energy: ['J', 'kJ', 'cal', 'kcal', 'kWh'],
      speed: ['m/s', 'km/h', 'mph'],
    };
    const catLabels: Record<UnitCategory, string> = {
      length: isEn ? 'Length' : 'الطول',
      mass: isEn ? 'Mass' : 'الكتلة',
      temp: isEn ? 'Temperature' : 'الحرارة',
      data: isEn ? 'Data' : 'البيانات',
      pressure: isEn ? 'Pressure' : 'الضغط',
      energy: isEn ? 'Energy' : 'الطاقة',
      speed: isEn ? 'Speed' : 'السرعة',
    };

    const currentUnits = unitsMap[unitCat];
    const safeFrom = currentUnits.includes(unitFrom) ? unitFrom : currentUnits[0];
    const safeTo = currentUnits.includes(unitTo) ? unitTo : currentUnits[1] ?? currentUnits[0];
    const converted = convertScientificUnit(unitCat, unitVal, safeFrom, safeTo);
    const copyText = `${unitVal} ${safeFrom} = ${converted} ${safeTo}`;

    return (
      <div className="w-full min-w-0 max-w-full space-y-4">
        <div className="flex w-full min-w-0 max-w-full flex-wrap gap-1.5">
          {(Object.keys(unitsMap) as UnitCategory[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setUnitCat(c);
                setUnitFrom(unitsMap[c][0]);
                setUnitTo(unitsMap[c][1] ?? unitsMap[c][0]);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors ${
                unitCat === c
                  ? 'bg-[#142D8C] text-white'
                  : 'bg-[#0F2942]/8 text-[#334E68] hover:bg-[#0F2942]/14'
              }`}
            >
              {catLabels[c]}
            </button>
          ))}
        </div>

        <div className="grid w-full min-w-0 grid-cols-1 items-end gap-3 md:grid-cols-3">
          <div className="min-w-0">
            <label className={LABEL_CLS}>{isEn ? 'Value' : 'القيمة'}</label>
            <input
              type="number"
              value={unitVal}
              onChange={(e) => setUnitVal(Number(e.target.value))}
              className={INPUT_CLS}
            />
          </div>
          <div className="min-w-0">
            <label className={LABEL_CLS}>{isEn ? 'From Unit' : 'من وحدة'}</label>
            <select
              value={safeFrom}
              onChange={(e) => setUnitFrom(e.target.value)}
              className={INPUT_CLS}
            >
              {currentUnits.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
          <div className="min-w-0">
            <label className={LABEL_CLS}>{isEn ? 'To Unit' : 'إلى وحدة'}</label>
            <select
              value={safeTo}
              onChange={(e) => setUnitTo(e.target.value)}
              className={INPUT_CLS}
            >
              {currentUnits.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={STAT_BOX_CLS}>
          <p className="text-xs font-bold text-[#46607A]">{isEn ? 'Converted Result' : 'النتيجة الفورية'}</p>
          <p className="mt-1 font-mono text-lg font-black text-[#007A65] break-words sm:text-2xl" dir="ltr">
            {unitVal} {safeFrom} = {converted} {safeTo}
          </p>
        </div>

        <ToolActionBar
          isEn={isEn}
          copyText={copyText}
          onClear={() => setUnitVal(0)}
        />
      </div>
    );
  }

  // 9. student-budget
  const totalExp = budgetItems.reduce((s, i) => s + Math.max(0, i.amount), 0);
  const remaining = budgetIncome - totalExp;
  const dailySafe = Math.max(0, Math.round(remaining / 30));
  const savingsRate = budgetIncome > 0 ? Math.round((remaining / budgetIncome) * 100) : 0;
  const copyBudget = isEn
    ? `Income: ${budgetIncome}, Expenses: ${totalExp}, Remaining: ${remaining} (${savingsRate}%), Daily Safe: ${dailySafe}`
    : `الدخل: ${budgetIncome} | المصروفات: ${totalExp} | المتبقي: ${remaining} (ادخار ${savingsRate}%) | الحد اليومي الآمن: ${dailySafe}`;

  return (
    <div className="w-full min-w-0 max-w-full space-y-4">
      <div className="min-w-0">
        <label className={LABEL_CLS}>{isEn ? 'Monthly Income / Allowance' : 'المكافأة / الدخل الشهري'}</label>
        <input
          type="number"
          min={0}
          value={budgetIncome}
          onChange={(e) => setBudgetIncome(Number(e.target.value))}
          className={INPUT_CLS}
        />
      </div>

      <div className="w-full min-w-0 space-y-2">
        {budgetItems.map((item) => (
          <div key={item.id} className="grid w-full min-w-0 grid-cols-1 items-center gap-2 rounded-xl border border-[#0F2942]/10 bg-white/70 p-2.5 md:grid-cols-12 md:border-0 md:bg-transparent md:p-0">
            <input
              type="text"
              value={item.label}
              onChange={(e) =>
                setBudgetItems((prev) =>
                  prev.map((x) => (x.id === item.id ? { ...x, label: e.target.value } : x)),
                )
              }
              className={`${INPUT_CLS} md:col-span-7`}
            />
            <input
              type="number"
              min={0}
              value={item.amount}
              onChange={(e) =>
                setBudgetItems((prev) =>
                  prev.map((x) =>
                    x.id === item.id ? { ...x, amount: Number(e.target.value) } : x,
                  ),
                )
              }
              className={`${INPUT_CLS} md:col-span-4`}
            />
            <button
              type="button"
              aria-label="delete expense"
              onClick={() =>
                setBudgetItems((prev) =>
                  prev.length > 1 ? prev.filter((x) => x.id !== item.id) : prev,
                )
              }
              className="flex h-9 w-full items-center justify-center rounded-xl text-rose-600 hover:bg-rose-50 md:col-span-1"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() =>
            setBudgetItems((prev) => [
              ...prev,
              { id: `bi_${Date.now()}`, label: isEn ? 'Other Expense' : 'بند صرف جديد', amount: 0 },
            ])
          }
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#00A884]/35 bg-[#00A884]/10 px-3 py-1.5 text-xs font-extrabold text-[#007A65]"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{isEn ? 'Add Expense' : 'إضافة مصروف'}</span>
        </button>
      </div>

      <div className="grid w-full min-w-0 grid-cols-1 gap-3 md:grid-cols-3">
        <div className={STAT_BOX_CLS}>
          <p className="text-xs font-bold text-[#46607A]">{isEn ? 'Total Expenses' : 'إجمالي المصروفات'}</p>
          <p className="mt-1 font-mono text-lg font-black text-[#142D8C]">{totalExp}</p>
        </div>
        <div className={STAT_BOX_CLS}>
          <p className="text-xs font-bold text-[#46607A]">{isEn ? 'Remaining' : 'الفائض / المتبقي'}</p>
          <p
            className={`mt-1 font-mono text-lg font-black ${
              remaining < 0 ? 'text-rose-600' : 'text-[#007A65]'
            }`}
          >
            {remaining} ({savingsRate}%)
          </p>
        </div>
        <div className={STAT_BOX_CLS}>
          <p className="text-xs font-bold text-[#46607A]">{isEn ? 'Daily Safe Spend' : 'الصرف اليومي الآمن'}</p>
          <p className="mt-1 font-mono text-lg font-black text-[#0F2942]">{dailySafe}</p>
        </div>
      </div>

      <ToolActionBar
        isEn={isEn}
        copyText={copyBudget}
        onClear={() => setBudgetItems((prev) => prev.map((i) => ({ ...i, amount: 0 })))}
      />
    </div>
  );
}
