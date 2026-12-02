window.AssemblyMidtermQuestions = {
  "implementation": [
    {
      "id": "read-char-sequence",
      "difficulty": "easy",
      "level": "سهل",
      "title": "الأحرف التالية",
      "prompt": "اكتب برنامجًا يقرأ حرفًا واحدًا من المستخدم، ثم يطبع الأحرف العشرة التي تليه مباشرة حسب ترتيب ASCII.",
      "solution": "INCLUDE Irvine32.inc\n\n.code\nmain PROC\n    call ReadChar\n    mov ecx, 10\nL1:\n    inc al\n    call WriteChar\n    loop L1\n    call Crlf\n    exit\nmain ENDP\nEND main",
      "note": "يزيد البرنامج قيمة الحرف في AL قبل طباعته، لذلك لا يطبع الحرف المدخل نفسه."
    },
    {
      "id": "person-age",
      "difficulty": "easy",
      "level": "سهل",
      "title": "حساب العمر",
      "prompt": "اكتب برنامج بلغة Assembly يقوم بما يلي: يقرأ اسم الشخص (string)، يقرأ سنة الميلاد، يطرحها من السنة الحالية 2025 لحساب العمر.",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nnameBuffer BYTE 31 DUP(0)\nageValue DWORD ?\nnamePrompt BYTE \"Enter your name: \", 0\nyearPrompt BYTE \"Enter birth year: \", 0\nageLabel BYTE \"Age: \", 0\n\n.code\nmain PROC\n    mov edx, OFFSET namePrompt\n    call WriteString\n    mov edx, OFFSET nameBuffer\n    mov ecx, 30\n    call ReadString\n    mov edx, OFFSET yearPrompt\n    call WriteString\n    call ReadDec\n    mov ebx, 2025\n    sub ebx, eax\n    mov ageValue, ebx\n    mov edx, OFFSET nameBuffer\n    call WriteString\n    call Crlf\n    mov edx, OFFSET ageLabel\n    call WriteString\n    mov eax, ageValue\n    call WriteDec\n    call Crlf\n    exit\nmain ENDP\nEND main",
      "note": "المخزن يسمح بثلاثين حرفًا مع مساحة لمحرف نهاية النص."
    },
    {
      "id": "sum-five-inputs",
      "difficulty": "easy",
      "level": "سهل",
      "title": "مجموع خمسة أعداد",
      "prompt": "اكتب برنامجًا يقرأ خمسة أعداد صحيحة، ويخزنها في مصفوفة، ثم يحسب مجموعها ويطبعه.",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nvalues DWORD 5 DUP(?)\ntotal DWORD 0\n\n.code\nmain PROC\n    mov esi, OFFSET values\n    mov ecx, LENGTHOF values\nL1:\n    call ReadInt\n    mov [esi], eax\n    add total, eax\n    add esi, TYPE values\n    loop L1\n    mov eax, total\n    call WriteInt\n    call Crlf\n    exit\nmain ENDP\nEND main",
      "note": "حجم كل عنصر DWORD أربعة بايتات، والمؤشر ينتقل بهذا المقدار بعد كل إدخال."
    },
    {
      "id": "rotate-array",
      "difficulty": "medium",
      "level": "متوسط",
      "title": "إزاحة دائرية للمصفوفة",
      "prompt": "اكتب برنامجًا يعرّف مصفوفة من أربعة أعداد، ثم يزيح عناصرها خطوة واحدة إلى اليمين إزاحة دائرية. مثال: 1، 2، 3، 4 تصبح 4، 1، 2، 3.",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nvalues DWORD 1, 2, 3, 4\n\n.code\nmain PROC\n    mov eax, values + 12\n    mov ebx, values + 8\n    mov values + 12, ebx\n    mov ebx, values + 4\n    mov values + 8, ebx\n    mov ebx, values\n    mov values + 4, ebx\n    mov values, eax\n    mov esi, OFFSET values\n    mov ecx, LENGTHOF values\n    mov ebx, TYPE values\n    call DumpMem\n    exit\nmain ENDP\nEND main",
      "note": "يُحفظ العنصر الأخير قبل تحريك العناصر حتى لا تضيع قيمته."
    },
    {
      "id": "multiply-array",
      "difficulty": "medium",
      "level": "متوسط",
      "title": "ضرب عناصر مصفوفة",
      "prompt": "اكتب برنامجًا يقرأ عددًا غير سالب، ثم يضرب كل عنصر في المصفوفة (10، 20، 30، 40) بهذا العدد ويحفظ النتائج في مصفوفة جديدة. افترض أن كل نتيجة تقع ضمن مجال DWORD.",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nsourceValues DWORD 10, 20, 30, 40\nresults DWORD 4 DUP(?)\n\n.code\nmain PROC\n    call ReadDec\n    mov ebx, eax\n    mov esi, OFFSET sourceValues\n    mov edi, OFFSET results\n    mov ecx, LENGTHOF sourceValues\nL1:\n    mov eax, [esi]\n    mul ebx\n    mov [edi], eax\n    add esi, TYPE sourceValues\n    add edi, TYPE results\n    loop L1\n    mov esi, OFFSET results\n    mov ecx, LENGTHOF results\n    mov ebx, TYPE results\n    call DumpMem\n    exit\nmain ENDP\nEND main",
      "note": "??????? ReadDec ??? ???? ????? ??? ?????? ?????? ?? ??????? ??? ??? ???? DWORD."
    },
    {
      "id": "reverse-word-array",
      "difficulty": "medium",
      "level": "متوسط",
      "title": "عكس مصفوفة WORD",
      "prompt": "اكتب برنامج لتعريف مصفوفتين من نوع word، المصفوفة الأولى تحتوي على قيمة (1, 2, 3, 4, 5, 6)، المطلوب عكس عناصر المصفوفة الأولى وتخزين الناتج في المصفوفة الثانية (لازم تكون عناصرها 6, 5, 4, 3, 2, 1) مع طباعة قبل وبعد العكس؟",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nsourceValues WORD 1, 2, 3, 4, 5, 6\nreversed WORD 6 DUP(?)\n\n.code\nmain PROC\n    mov esi, OFFSET sourceValues\n    mov ecx, LENGTHOF sourceValues\n    mov ebx, TYPE sourceValues\n    call DumpMem\n    mov esi, OFFSET sourceValues\n    mov edi, OFFSET reversed\n    add edi, 10\n    mov ecx, LENGTHOF sourceValues\nL1:\n    mov ax, [esi]\n    mov [edi], ax\n    add esi, TYPE sourceValues\n    sub edi, TYPE reversed\n    loop L1\n    mov esi, OFFSET reversed\n    mov ecx, LENGTHOF reversed\n    mov ebx, TYPE reversed\n    call DumpMem\n    exit\nmain ENDP\nEND main",
      "note": "حجم WORD بايتان؛ مؤشر الوجهة يبدأ من آخر عنصر ويتحرك للخلف."
    },
    {
      "id": "adjacent-pairs",
      "difficulty": "medium",
      "level": "متوسط",
      "title": "جمع العناصر المتجاورة",
      "prompt": "/ اكتب برنامج لتعريف مصفوفتين، المصفوفة الأولى مكونة من 6 عناصر، المطلوب: إجراء عملية جمع لكل عنصرين متجاورين وخزن الناتج في المصفوفة الثانية؟",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nsourceValues DWORD 1, 2, 3, 4, 5, 6\npairSums DWORD 5 DUP(?)\n\n.code\nmain PROC\n    mov esi, OFFSET sourceValues\n    mov edi, OFFSET pairSums\n    mov ecx, LENGTHOF pairSums\nL1:\n    mov eax, [esi]\n    add eax, [esi + TYPE sourceValues]\n    mov [edi], eax\n    add esi, TYPE sourceValues\n    add edi, TYPE pairSums\n    loop L1\n    mov esi, OFFSET pairSums\n    mov ecx, LENGTHOF pairSums\n    mov ebx, TYPE pairSums\n    call DumpMem\n    exit\nmain ENDP\nEND main",
      "note": "ستة عناصر تنتج خمسة مجاميع متجاورة."
    },
    {
      "id": "swap-arrays",
      "difficulty": "medium",
      "level": "متوسط",
      "title": "تبادل محتوى مصفوفتين",
      "prompt": "اكتب برنامجًا يعرّف مصفوفتين متساويتين في الحجم والنوع، ثم يبدّل محتوى كل عنصر في الأولى مع العنصر المقابل له في الثانية، ويعرض المصفوفتين بعد التبديل.",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nfirstArray DWORD 1, 2, 3, 4\nsecondArray DWORD 5, 6, 7, 8\n\n.code\nmain PROC\n    mov esi, OFFSET firstArray\n    mov edi, OFFSET secondArray\n    mov ecx, LENGTHOF firstArray\nL1:\n    mov eax, [esi]\n    mov ebx, [edi]\n    mov [esi], ebx\n    mov [edi], eax\n    add esi, TYPE firstArray\n    add edi, TYPE secondArray\n    loop L1\n    mov esi, OFFSET firstArray\n    mov ecx, LENGTHOF firstArray\n    mov ebx, TYPE firstArray\n    call DumpMem\n    mov esi, OFFSET secondArray\n    mov ecx, LENGTHOF secondArray\n    mov ebx, TYPE secondArray\n    call DumpMem\n    exit\nmain ENDP\nEND main",
      "note": "يُحفظ كل عنصر مؤقتًا قبل استبداله بقيمة العنصر المقابل."
    },
    {
      "id": "student-average",
      "difficulty": "medium",
      "level": "متوسط",
      "title": "معدل درجات المواد",
      "prompt": "اكتب برنامجًا يقرأ عدد المواد، ثم يقرأ درجة كل مادة ويحسب المعدل الحسابي ويطبعه. اطبع الجزء الصحيح من المعدل فقط، وافترض أن عدد المواد أكبر من صفر.",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nwelcomeText BYTE \"Welcome\", 0\ncountPrompt BYTE \"How many subjects? \", 0\ngradePrompt BYTE \"Enter a grade: \", 0\naverageText BYTE \"Average: \", 0\nsubjectCount DWORD ?\ntotalGrades DWORD 0\n\n.code\nmain PROC\n    mov edx, OFFSET welcomeText\n    call WriteString\n    call Crlf\n    mov edx, OFFSET countPrompt\n    call WriteString\n    call ReadDec\n    mov subjectCount, eax\n    mov ecx, eax\nL1:\n    mov edx, OFFSET gradePrompt\n    call WriteString\n    call ReadDec\n    add totalGrades, eax\n    loop L1\n    mov edx, OFFSET averageText\n    call WriteString\n    mov eax, totalGrades\n    mov edx, 0\n    mov ebx, subjectCount\n    div ebx\n    call WriteDec\n    call Crlf\n    exit\nmain ENDP\nEND main",
      "note": "DIV يعطي خارج قسمة صحيحًا في EAX؛ لذلك لا يظهر الجزء الكسري. راجعوا أن تعليمة DIV مشمولة بمحاضراتكم قبل اعتماد هذا السؤال."
    },
    {
      "id": "fibonacci",
      "difficulty": "medium",
      "level": "متوسط",
      "title": "متسلسلة فيبوناتشي",
      "prompt": "اكتب برنامجًا يقرأ عدد الحدود المطلوب، ثم يطبع الحدود الأولى من متسلسلة فيبوناتشي ابتداءً من 0 و1. افترض أن عدد الحدود أكبر من صفر.",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nprevious DWORD 0\ncurrent DWORD 1\n\n.code\nmain PROC\n    call ReadDec\n    mov ecx, eax\nL1:\n    mov eax, previous\n    call WriteDec\n    call Crlf\n    mov eax, previous\n    add eax, current\n    mov ebx, current\n    mov previous, ebx\n    mov current, eax\n    loop L1\n    exit\nmain ENDP\nEND main",
      "note": "كل حد جديد مجموع الحدين السابقين؛ قد تتجاوز القيم الكبيرة مجال DWORD."
    },
    {
      "id": "reverse-six-values",
      "difficulty": "hard",
      "level": "متقدم",
      "title": "عكس ثلاثة أعداد وثلاثة أحرف",
      "prompt": "اكتب برنامجًا يقرأ 3 أرقام و3 أحرف صغيرة من المستخدم، ثم يطبع الأرقام بترتيب عكسي، وبعدها الأحرف بترتيب عكسي. حوّل الأحرف إلى كبيرة أثناء الطباعة.",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nd1 DWORD ?\nd2 DWORD ?\nd3 DWORD ?\nc1 BYTE ?\nc2 BYTE ?\nc3 BYTE ?\n\n.code\nmain PROC\n    call ReadDec\n    mov d1, eax\n    call ReadDec\n    mov d2, eax\n    call ReadDec\n    mov d3, eax\n    call ReadChar\n    mov c1, al\n    call ReadChar\n    mov c2, al\n    call ReadChar\n    mov c3, al\n    mov al, c3\n    sub al, 32\n    call WriteChar\n    mov al, c2\n    sub al, 32\n    call WriteChar\n    mov al, c1\n    sub al, 32\n    call WriteChar\n    mov al, ' '\n    call WriteChar\n    mov eax, d3\n    call WriteDec\n    mov al, ' '\n    call WriteChar\n    mov eax, d2\n    call WriteDec\n    mov al, ' '\n    call WriteChar\n    mov eax, d1\n    call WriteDec\n    call Crlf\n    exit\nmain ENDP\nEND main",
      "note": "يفترض الحل أن الأرقام غير سالبة، وأن الأحرف المدخلة صغيرة من a إلى z.",
    },
    {
      "id": "sum-squares",
      "difficulty": "hard",
      "level": "متقدم",
      "title": "مجموع مربعات الأعداد",
      "prompt": "اكتب برنامجًا يحسب مجموع مربعات الأعداد من 1 إلى عدد يدخله المستخدم. مثال: عند إدخال 4 يكون الناتج 1² + 2² + 3² + 4² = 30.",
      "solution": "INCLUDE Irvine32.inc\n\n.code\nmain PROC\n    call ReadDec\n    mov ecx, eax\n    mov ebx, 1\n    mov edi, 0\nL1:\n    mov eax, ebx\n    mul ebx\n    add edi, eax\n    inc ebx\n    loop L1\n    mov eax, edi\n    call WriteDec\n    call Crlf\n    exit\nmain ENDP\nEND main",
      "note": "يفترض الحل أن العدد المدخل موجب وأن المجموع يبقى ضمن DWORD. حُفظ المجموع في EDI لأن MUL تستخدم EDX:EAX."
    },
    {
      "id": "factorial-expression",
      "difficulty": "hard",
      "level": "متقدم",
      "title": "تعبير ثم مضروب الناتج",
      "prompt": "اكتب برنامجًا يقرأ عددين موجبين a وb، ويحسب c = (a + b) × 3، ثم يحسب c! ويطبع c والمضروب. اختر قيمًا تجعل c لا يتجاوز 12.",
      "solution": "INCLUDE Irvine32.inc\n\n.data\ncValue DWORD ?\n\n.code\nmain PROC\n    call ReadDec\n    mov ebx, eax\n    call ReadDec\n    add eax, ebx\n    mov ebx, 3\n    mul ebx\n    mov cValue, eax\n    mov eax, cValue\n    call WriteDec\n    call Crlf\n    mov ecx, cValue\n    mov eax, 1\nL1:\n    mul ecx\n    loop L1\n    call WriteDec\n    call Crlf\n    exit\nmain ENDP\nEND main",
      "note": "حُدّد c بـ12 حتى يبقى c! ضمن DWORD؛ والقيم الموجبة تجعل ECX أكبر من صفر."
    },
    {
      "id": "even-and-odd-sums",
      "difficulty": "medium",
      "level": "متوسط",
      "title": "مجموع الأعداد الزوجية والفردية",
      "prompt": "/ اكتب برنامج بلغة Assembly يقوم بما يلي:\n\nيبدأ من 1 ويصل إلى العدد 100 باستخدام لوب.\n\nيجمع كل الأعداد الموجودة في المواقع الزوجية (أي: 2, 4, 6, ... , 100).\n\nيجمع جميع الأعداد في المواقع الفردية (أي: 1, 3, 5, ... , 99).\n\nفي النهاية يطبع: ناتج الجمع للأماكن الزوجية، وناتج الجمع للأماكن الفردية.",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nevenSum DWORD 0\nevenValue DWORD 2\noddSum DWORD 0\noddValue DWORD 1\nevenLabel BYTE \"Even sum: \", 0\noddLabel BYTE \"Odd sum: \", 0\n\n.code\nmain PROC\n    mov ecx, 50\nL1:\n    mov eax, evenValue\n    add evenSum, eax\n    add evenValue, 2\n    mov eax, oddValue\n    add oddSum, eax\n    add oddValue, 2\n    loop L1\n    mov edx, OFFSET evenLabel\n    call WriteString\n    mov eax, evenSum\n    call WriteDec\n    call Crlf\n    mov edx, OFFSET oddLabel\n    call WriteString\n    mov eax, oddSum\n    call WriteDec\n    call Crlf\n    exit\nmain ENDP\nEND main",
      "note": "الناتج المتوقع لمجموع الأعداد الزوجية 2550، ولمجموع الأعداد الفردية 2500."
    }
  ],
  "correction": [
    {
      "id": "fix-word-dword",
      "difficulty": "easy",
      "level": "سهل",
      "title": "أحجام السجلات والمتغيرات",
      "prompt": "INCLUDE Irvine32.inc\n.data\nvar1 WORD 100\nvar2 WORD ?\n.code\nmain PROC\n    mov var2, var1\n    mov eax, 25h\n    mov bl, eax\n    mov ecx, 3\nL1:\n    add var1, ecx\n    loop L1\n    exit\nmain ENDP\nEND main",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nvar1 WORD 100\nvar2 WORD ?\n\n.code\nmain PROC\n    mov ax, var1\n    mov var2, ax\n    mov eax, 25h\n    mov bl, al\n    mov ecx, 3\nL1:\n    add var1, cx\n    loop L1\n    movzx eax, var1\n    call WriteDec\n    exit\nmain ENDP\nEND main",
      "note": "?????? ????? ???? ????????? ??? ???????. ????? var1 ?????? 3 ?? 2 ?? 1? ????? ????? ???????? 106."
    },
    {
      "id": "fix-array-loop",
      "difficulty": "easy",
      "level": "سهل",
      "title": "مؤشر المصفوفة والحلقة",
      "prompt": "INCLUDE Irvine32.inc\n.data\narr WORD 1, 2, 3, 4\n.code\nmain PROC\n    mov esi, OFFSET arr\nL1:\n    movzx eax, WORD PTR [esi]\n    call WriteDec\n    inc esi\n    mov ecx, 4\n    loop L1\n    exit\nmain ENDP\nEND main",
      "solution": "INCLUDE Irvine32.inc\n\n.data\narr WORD 1, 2, 3, 4\n\n.code\nmain PROC\n    mov esi, OFFSET arr\n    mov ecx, LENGTHOF arr\nL1:\n    movzx eax, WORD PTR [esi]\n    call WriteDec\n    call Crlf\n    add esi, TYPE arr\n    loop L1\n    exit\nmain ENDP\nEND main",
      "note": "يُحدد عدد الدورات قبل الحلقة، ويتحرك المؤشر بمقدار حجم WORD."
    },
    {
      "id": "fix-byte-multiply",
      "difficulty": "medium",
      "level": "متوسط",
      "title": "ناتج ضرب BYTE",
      "prompt": "INCLUDE Irvine32.inc\n.data\nnum1 BYTE 5\nnum2 BYTE 10\n.code\nmain PROC\n    mov al, num1\n    mul num2\n    mov eax, edx\n    mov edx, num1\n    call MsgBox\n    exit\nmain ENDP\nEND main",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nnum1 BYTE 5\nnum2 BYTE 10\n\n.code\nmain PROC\n    mov al, num1\n    mul num2\n    movzx eax, ax\n    call WriteDec\n    call Crlf\n    exit\nmain ENDP\nEND main",
      "note": "ناتج ضرب قيمتين BYTE يكون في AX؛ يُوسّع إلى EAX قبل الطباعة. استُخدم WriteDec بدل MsgBox لأن MsgBox يحتاج عنوان نص، لا قيمة رقمية مباشرة."
    },
    {
      "id": "fix-read-string",
      "difficulty": "easy",
      "level": "سهل",
      "title": "قراءة النص وعرضه",
      "prompt": "INCLUDE Irvine32.inc\n.data\nbuffer BYTE 10 DUP(?)\n.code\nmain PROC\n    mov edx, buffer\n    mov ecx, 15\n    call ReadString\n    call WriteString\n    exit\nmain ENDP\nEND main",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nbuffer BYTE 10 DUP(?)\n\n.code\nmain PROC\n    mov edx, OFFSET buffer\n    mov ecx, SIZEOF buffer - 1\n    call ReadString\n    mov edx, OFFSET buffer\n    call WriteString\n    exit\nmain ENDP\nEND main",
      "note": "يُمرّر عنوان المخزن، ويُحدد طول إدخال لا يتجاوز سعته مع ترك مكان لمحرف النهاية."
    },
    {
      "id": "fix-data-transfer-offset",
      "difficulty": "medium",
      "level": "متوسط",
      "title": "التبادل والإزاحات المباشرة",
      "prompt": "INCLUDE Irvine32.inc\n.data\nvar1 DWORD 10\nvar2 DWORD 20\narr DWORD 1, 2, 3\n.code\nmain PROC\n    xchg var1, var2\n    mov ax, arr+4\n    mov ebx, arr+2\n    exit\nmain ENDP\nEND main",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nvar1 DWORD 10\nvar2 DWORD 20\narr DWORD 1, 2, 3\n\n.code\nmain PROC\n    mov eax, var1\n    mov ebx, var2\n    mov var1, ebx\n    mov var2, eax\n    mov eax, arr + 4\n    mov ebx, arr + 8\n    call DumpRegs\n    exit\nmain ENDP\nEND main",
      "note": "يُستخدم سجل وسيط لتبادل قيم الذاكرة، وتُحسب الإزاحة بحسب حجم DWORD."
    },
    {
      "id": "fix-signed-loop",
      "difficulty": "hard",
      "level": "متقدم",
      "title": "التوسيع الموقّع والحلقة",
      "prompt": "INCLUDE Irvine32.inc\n.data\nvalS SBYTE -10\n.code\nmain PROC\n    mov ecx, 0\n    movzx eax, valS\nL1:\n    dec ecx\n    loop L1\n    exit\nmain ENDP\nEND main",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nvalS SBYTE -10\n\n.code\nmain PROC\n    mov ecx, 3\n    movsx eax, valS\nL1:\n    call WriteInt\n    call Crlf\n    loop L1\n    exit\nmain ENDP\nEND main",
      "note": "تُحفظ إشارة SBYTE باستخدام MOVSX، ويبدأ عدّاد LOOP بقيمة موجبة؛ LOOP تنقصه بنفسها."
    },
    {
      "id": "fix-read-dec",
      "difficulty": "easy",
      "level": "سهل",
      "title": "قراءة العدد وطباعته",
      "prompt": "INCLUDE Irvine32.inc\n.data\nval DWORD ?\n.code\nmain PROC\n    call ReadDec\n    mov val, ebx\n    call WriteInt\n    exit\nmain ENDP\nEND main",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nval DWORD ?\n\n.code\nmain PROC\n    call ReadDec\n    mov val, eax\n    mov eax, val\n    call WriteDec\n    exit\nmain ENDP\nEND main",
      "note": "ReadDec ???? ????? ??? ????? ?????? ?? EAX? ?WriteDec ???? ???? EAX ??? ????????."
    },
    {
      "id": "fix-squares-dumpmem",
      "difficulty": "medium",
      "level": "متوسط",
      "title": "تخزين المربعات وعرض المصفوفة",
      "prompt": "INCLUDE Irvine32.inc\n.data\nsquares DWORD 5 DUP(?)\n.code\nmain PROC\n    mov esi, OFFSET squares\n    mov ecx, 5\n    mov ebx, 1\nL1:\n    mov eax, ebx\n    mul ebx\n    mov [esi], edx\n    add esi, 4\n    inc ebx\n    loop L1\n    mov ebx, 4\n    call DumpMem\n    exit\nmain ENDP\nEND main",
      "solution": "INCLUDE Irvine32.inc\n\n.data\nsquares DWORD 5 DUP(?)\n\n.code\nmain PROC\n    mov esi, OFFSET squares\n    mov ecx, LENGTHOF squares\n    mov ebx, 1\nL1:\n    mov eax, ebx\n    mul ebx\n    mov [esi], eax\n    add esi, TYPE squares\n    inc ebx\n    loop L1\n    mov esi, OFFSET squares\n    mov ecx, LENGTHOF squares\n    mov ebx, TYPE squares\n    call DumpMem\n    exit\nmain ENDP\nEND main",
      "note": "القيم 1 إلى 5 مربعاتها ضمن الجزء المنخفض EAX؛ ويجب إعادة المؤشر والعداد قبل DumpMem."
    },
    {
      "id": "fix-sign-extension",
      "difficulty": "medium",
      "level": "متوسط",
      "title": "التمديد الموقّع وغير الموقّع",
      "prompt": "INCLUDE Irvine32.inc\n.data\na SBYTE -10\nb BYTE 200\n.code\nmain PROC\n    movzx eax, a\n    call WriteInt\n    movsx eax, b\n    call WriteDec\n    call Crlf\n    exit\nmain ENDP\nEND main",
      "solution": "INCLUDE Irvine32.inc\n\n.data\na SBYTE -10\nb BYTE 200\n\n.code\nmain PROC\n    movsx eax, a\n    call WriteInt\n    call Crlf\n    movzx eax, b\n    call WriteDec\n    call Crlf\n    exit\nmain ENDP\nEND main",
      "note": "تُوسّع SBYTE الموقعة بـMOVSX، وBYTE غير الموقعة بـMOVZX."
    }
  ]
};
