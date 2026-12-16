(function () {
  function parseInput(input) {
    const values = String(input || '')
      .split(/[,;\s]+/)
      .map(Number)
      .filter(Number.isFinite)
      .slice(0, 10);
    return values.length ? values : [7, 3, 2, 5, 9, 4];
  }

  function buildTrace(input) {
    const array = parseInput(input);
    const frames = [{
      line: 1,
      vars: { n: array.length },
      note: 'البدء بترتيب المصفوفة باستخدام ترتيب سريع.',
      viz: { type: 'array', A: [...array], sorted: [] }
    }];

    function partition(low, high) {
      const pivot = array[high];
      let i = low;
      for (let j = low; j < high; j++) {
        frames.push({
          line: 3,
          vars: { low, high, pivot, i, j, 'A[j]': array[j] },
          note: `مقارنة العنصر ${array[j]} بالمحور ${pivot}.`,
          viz: { type: 'array', A: [...array], i: j, min: high, sorted: [] }
        });
        if (array[j] <= pivot) {
          [array[i], array[j]] = [array[j], array[i]];
          i++;
          frames.push({
            line: 3,
            vars: { pivot, i, j },
            note: `نقل العنصر الأصغر أو المساوي إلى منطقة اليسار.`,
            viz: { type: 'array', A: [...array], swap: [i - 1, j], min: high, sorted: [] }
          });
        }
      }
      [array[i], array[high]] = [array[high], array[i]];
      frames.push({
        line: 3,
        vars: { pivotIndex: i, pivot },
        note: `تثبيت المحور في الموضع ${i}.`,
        viz: { type: 'array', A: [...array], found: i, sorted: [i] }
      });
      return i;
    }

    function quickSort(low, high) {
      if (low >= high) {
        if (low >= 0) {
          frames.push({
            line: 1,
            vars: { low, high },
            note: `اكتمال نطاق فرعي في الموضع ${low}.`,
            viz: { type: 'array', A: [...array], sorted: [low] }
          });
        }
        return;
      }
      const pivotIndex = partition(low, high);
      frames.push({
        line: 4,
        vars: { low, pivotIndex },
        note: `ترتيب الجزء الأيسر قبل الموضع ${pivotIndex}.`,
        viz: { type: 'array', A: [...array], sorted: [pivotIndex] }
      });
      quickSort(low, pivotIndex - 1);
      frames.push({
        line: 5,
        vars: { pivotIndex, high },
        note: `ترتيب الجزء الأيمن بعد الموضع ${pivotIndex}.`,
        viz: { type: 'array', A: [...array], sorted: [pivotIndex] }
      });
      quickSort(pivotIndex + 1, high);
    }

    quickSort(0, array.length - 1);
    frames.push({
      line: 5,
      vars: { result: 'Sorted' },
      note: `اكتمل الترتيب السريع: [${array.join(', ')}].`,
      viz: {
        type: 'array',
        A: [...array],
        sorted: array.map((_, index) => index)
      }
    });
    return frames;
  }

  window.AlgoMasterRegistry.registerAlgorithm({
    id: 'quick_sort',
    num: 24,
    cat: 'sort',
    catAr: 'ترتيب',
    nameAr: 'ترتيب سريع',
    nameEn: 'Quick Sort',
    summary: 'تقسيم المصفوفة حول محور، وترتيب الأجزاء اليسرى واليمنى بشكل متكرر.',
    summaryEn: 'Partition an array around a pivot and recursively sort the left and right parts.',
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
    steps: [
      'اختيار آخر عنصر كمحور.',
      'تقسيم العناصر أصغر أو أكبر من المحور.',
      'تثبيت المحور في موضعه النهائي.',
      'تطبيق الترتيب سريعاً على الجزئين بشكل متكرر.'
    ],
    traceText: 'ترتب المصفوفة حول المحور قبل تكرار الفرز على الأجزاء الأصغر.',
    complexity: {
      best: 'Θ(n log n)',
      avg: 'Θ(n log n)',
      worst: 'Θ(n²)',
      space: 'Θ(log n)'
    },
    optimizations: 'اختيار المحور عشوائياً أو باستخدام الوسيط يقلل احتمال أسوأ حالة.',
    inputLabel: 'عناصر المصفوفة',
    defaultInput: '7, 3, 2, 5, 9, 4',
    randomGen: () => Array.from({ length: 6 }, () =>
      1 + Math.floor(Math.random() * 15)
    ).join(', '),
    buildTrace
  });
})();
