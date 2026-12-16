# إضافة خوارزمية إلى AlgoMaster

تعتمد المنصة على سجل مركزي متاح عبر `window.AlgoMasterRegistry`. يسمح التسجيل بإظهار الخوارزمية في البحث والتنقل والتصنيفات دون إنشاء بطاقة HTML جديدة.

## 1. تعريف الخوارزمية

أضف ملفًا مستقلاً داخل `algorithms/` مثلاً `algorithms/sorting/quick-sort.js`.

يجب أن يحتوي التعريف على الحقول الأساسية:

```js
window.AlgoMasterRegistry.registerAlgorithm({
  id: 'quick_sort',
  num: 24,
  cat: 'sort',
  catAr: 'ترتيب',
  nameAr: 'ترتيب سريع',
  nameEn: 'Quick Sort',
  summary: 'شرح مختصر بالعربية.',
  summaryEn: 'Short English summary.',
  difficulty: 'medium',
  published: true,
  keywords: ['sorting', 'quick sort', 'divide and conquer', 'ترتيب سريع'],
  code: [
    'Algorithm QuickSort(A, low, high)',
    'if low < high then',
    '    pivot ← Partition(A, low, high)',
    '    QuickSort(A, low, pivot - 1)',
    '    QuickSort(A, pivot + 1, high)'
  ],
  steps: ['اختيار المحور.', 'تقسيم المصفوفة.', 'تكرار الجزء الأيسر والأيمن.'],
  traceText: 'مثال تتبع...',
  complexity: {
    best: 'Θ(n log n)',
    avg: 'Θ(n log n)',
    worst: 'Θ(n²)',
    space: 'Θ(log n)'
  },
  optimizations: 'يمكن تحسين اختيار المحور لتقليل أسوأ الحالة.',
  inputLabel: 'عناصر المصفوفة',
  defaultInput: '7, 3, 2, 5, 9, 4',
  randomGen: () => [7, 3, 2, 5, 9, 4].join(', '),
  buildTrace(input) {
    const values = String(input).split(',').map(Number).filter(Number.isFinite);
    const array = values.length ? values : [7, 3, 2, 5, 9, 4];
    return [
      {
        line: 1,
        vars: { n: array.length },
        note: 'البدء بترتيب المصفوفة.',
        viz: { type: 'array', A: [...array], sorted: [] }
      }
    ];
  }
});
```

لا تستخدم `eval()` أو `new Function()`. يجب أن يعيد `buildTrace()` مصفوفة إطارات بوحدات مدخلات آمنة.

## 2. ربط ملف الخوارزمية

حاليًا حمّل الملف من `index.html` قبل نهاية وسم `<script>` الرئيسي أو أضفه كمخطط منفرد قبل `<script>` الرئيسي:

```html
<script src="algorithms/sorting/quick-sort.js"></script>
```

سيظهر التعريف تلقائيًا في التنقل والبحث والتصنيفات عند نجاح التسجيل.

## 3. التصنيف الجديد

لإضافة تصنيف جديد:

```js
window.AlgoMasterRegistry.registerCategory({
  id: 'greedy',
  label: 'خوارزميات جشعة'
});
```

تأكد أن قيمة `cat` في الخوارزمية تطابق `id`.

## 4. المحاكاة

كل إطار يمرر:

- `line`: رقم سطر الكود النشط.
- `vars`: المتغيرات المراد عرضها.
- `note`: شرح الإطار.
- `viz`: كائن العرض الخاص بالمحاكاة.

يمكن استخدام نوعاً مدعومًا مثل `array`, `graph`, `matrix1`, `matrix2`, `geom`, `string`, `bits`, `table`, أو `gcd`. لإضافة عرض مختلف يمكن توسيع دالة `renderSVG()` في الملف الرئيسي دون التأثير على الخوارزميات الأخرى.

## 5. الاختبار

اختبر عند المدخلات التالية:

1. المدخل الافتراضي.
2. المدخل العشوائي.
3. الإدخال الفارغ.
4. الإدخال الذي يحتوي نصًا غير صالح.
5. حالة عنصر واحد.
6. حالة بيانات متجاورة أو مكررة.
7. خطوات تشغيل وإيقاف وإعادة وسابق/تالي.
8. العربية والإنجليزية والأوضاع الفاتحة والداكنة.
9. بحث الخوارزمية وفلتر التصنيف.

لا تنشر خوارزمية إذا كانت `published: true` وتعطي نتائج أو تعقيدًا غير موثقين.

## 6. النشر على GitHub Pages

```bash
git add index.html algorithms README.md ADDING_ALGORITHMS.md
git commit -m "Add Quick Sort algorithm"
git push origin main
```

فعّل GitHub Pages من إعدادات المستودع واختر الفرع `main` والمسار الجذر `/`.
