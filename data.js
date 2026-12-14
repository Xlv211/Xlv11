// ===== DỮ LIỆU CHUYÊN ĐỀ =====
const TOPICS = [
  // ĐẠI SỐ
  { slug: "menh-de-tap-hop", title: "Mệnh đề và tập hợp", category: "algebra", icon: "🔷", desc: "Logic toán học, các phép toán trên tập hợp." },
  { slug: "bpt-he-bpt-bac-nhat-2-an", title: "Bất phương trình và hệ BPT bậc nhất hai ẩn", category: "algebra", icon: "📈", desc: "Miền nghiệm, biểu diễn hình học." },
  { slug: "ham-so-do-thi", title: "Hàm số và đồ thị", category: "algebra", icon: "📊", desc: "Khái niệm hàm số, tính đơn điệu, đồ thị." },
  { slug: "ham-so-bac-hai", title: "Hàm số bậc hai", category: "algebra", icon: "🅿️", desc: "Parabol, đỉnh, trục đối xứng." },
  { slug: "dai-so-to-hop", title: "Đại số tổ hợp", category: "algebra", icon: "🎲", desc: "Hoán vị, chỉnh hợp, tổ hợp." },
  { slug: "so-dac-trung-mau", title: "Các số đặc trưng của mẫu số liệu", category: "algebra", icon: "📉", desc: "Trung bình, trung vị, phương sai." },

  // HÌNH HỌC
  { slug: "vecto", title: "Vectơ", category: "geometry", icon: "➡️", desc: "Khái niệm vectơ, hai vectơ cùng phương." },
  { slug: "phep-toan-vecto", title: "Các phép toán vectơ", category: "geometry", icon: "➕", desc: "Tổng, hiệu, tích vô hướng." },
  { slug: "toa-do-vecto", title: "Tọa độ của vectơ", category: "geometry", icon: "🔢", desc: "Biểu diễn vectơ theo tọa độ." },
  { slug: "toa-do-mat-phang", title: "Tọa độ trong mặt phẳng", category: "geometry", icon: "🗺️", desc: "Điểm, vectơ, khoảng cách, góc." },
  { slug: "duong-thang", title: "Đường thẳng", category: "geometry", icon: "➖", desc: "Phương trình tổng quát, tham số." },
  { slug: "duong-tron", title: "Đường tròn", category: "geometry", icon: "⭕", desc: "Phương trình đường tròn, tiếp tuyến." },
  { slug: "ba-duong-conic", title: "Ba đường conic", category: "geometry", icon: "🥚", desc: "Elip, Hypebol, Parabol." },

  // THỐNG KÊ & XÁC SUẤT
  { slug: "phan-tich-xu-ly-so-lieu", title: "Phân tích và xử lý số liệu", category: "statistics", icon: "📊", desc: "Bảng tần số, biểu đồ." },
  { slug: "xac-suat-bien-co", title: "Xác suất của biến cố", category: "statistics", icon: "🎯", desc: "Xác suất cổ điển." },
  { slug: "quy-tac-dem", title: "Quy tắc đếm và ứng dụng", category: "statistics", icon: "🔢", desc: "Quy tắc cộng, nhân." },
  { slug: "on-tap-cuoi-nam", title: "Ôn tập cuối năm", category: "algebra", icon: "🏆", desc: "Hệ thống hóa kiến thức." }
];

// ===== BÀI HỌC =====
const LESSONS = {
  "menh-de-tap-hop": [
    {
      title: "Mệnh đề logic",
      theory: [
        { type: "h3", text: "1. Mệnh đề" },
        { type: "p", text: "**Mệnh đề** là một câu khẳng định đúng hoặc sai." },
        { type: "p", text: "Ví dụ: $1 + 1 = 2$ là mệnh đề đúng; $\\pi < 3$ là mệnh đề sai." },
        { type: "h3", text: "2. Phủ định" },
        { type: "p", text: "Phủ định của mệnh đề $P$ kí hiệu là $\\overline{P}$." },
        { type: "h3", text: "3. Mệnh đề kéo theo" },
        { type: "p", text: "$P \\Rightarrow Q$ chỉ sai khi $P$ đúng và $Q$ sai." },
        { type: "h3", text: "4. Mệnh đề tương đương" },
        { type: "p", text: "$P \\Leftrightarrow Q$ đúng khi $P$ và $Q$ cùng chân trị." }
      ],
      formulas: [
        { name: "Phủ định", formula: "\\overline{P}" },
        { name: "Kéo theo", formula: "P \\Rightarrow Q" },
        { name: "Tương đương", formula: "P \\Leftrightarrow Q" }
      ],
      examples: [
        {
          problem: "Xét tính đúng sai: $\\forall x \\in \\mathbb{R}, x^2 \\ge 0$.",
          steps: ["Bình phương mọi số thực đều không âm.", "Do đó mệnh đề đúng."],
          answer: "Đúng"
        }
      ]
    },
    {
      title: "Tập hợp và các phép toán",
      theory: [
        { type: "h3", text: "1. Tập con" },
        { type: "p", text: "$A \\subset B \\Leftrightarrow \\forall x\\in A \\Rightarrow x\\in B$." },
        { type: "h3", text: "2. Giao của hai tập hợp" },
        { type: "p", text: "$A \\cap B = \\{x \\mid x\\in A \\text{ và } x\\in B\\}$." },
        { type: "h3", text: "3. Hợp của hai tập hợp" },
        { type: "p", text: "$A \\cup B = \\{x \\mid x\\in A \\text{ hoặc } x\\in B\\}$." }
      ],
      formulas: [
        { name: "Giao", formula: "A \\cap B" },
        { name: "Hợp", formula: "A \\cup B" },
        { name: "Hiệu", formula: "A \\setminus B" }
      ],
      examples: [
        {
          problem: "Cho $A=\\{1,2,3\\}, B=\\{2,3,4\\}$. Tìm $A\\cap B, A\\cup B$.",
          steps: ["Phần tử chung: $\\{2,3\\}$.", "Gộp tất cả: $\\{1,2,3,4\\}$."],
          answer: "$A\\cap B=\\{2,3\\}$; $A\\cup B=\\{1,2,3,4\\}$"
        }
      ]
    }
  ],
  "ham-so-bac-hai": [
    {
      title: "Parabol và đồ thị hàm số bậc hai",
      theory: [
        { type: "h3", text: "1. Dạng tổng quát" },
        { type: "p", text: "$y = ax^2 + bx + c$ với $a \\ne 0$." },
        { type: "h3", text: "2. Tọa độ đỉnh" },
        { type: "p", text: "$I\\left(-\\frac{b}{2a}; -\\frac{\\Delta}{4a}\\right)$ với $\\Delta = b^2 - 4ac$." },
        { type: "h3", text: "3. Trục đối xứng" },
        { type: "p", text: "Đường thẳng $x = -\\frac{b}{2a}$." },
        { type: "h3", text: "4. Hướng bề lõm" },
        { type: "p", text: "$a > 0$: bề lõm hướng lên. $a < 0$: bề lõm hướng xuống." }
      ],
      formulas: [
        { name: "Đỉnh", formula: "I\\left(-\\frac{b}{2a}; -\\frac{\\Delta}{4a}\\right)" },
        { name: "Trục đối xứng", formula: "x = -\\frac{b}{2a}" }
      ],
      examples: [
        {
          problem: "Tìm đỉnh của $y = x^2 - 2x + 3$.",
          steps: ["$a=1, b=-2, c=3$.", "$x_I = -\\frac{-2}{2} = 1$.", "$y_I = 1 - 2 + 3 = 2$.", "Đỉnh $I(1;2)$."],
          answer: "$I(1;2)$"
        }
      ]
    }
  ],
  "vecto": [
    {
      title: "Khái niệm vectơ",
      theory: [
        { type: "h3", text: "1. Định nghĩa" },
        { type: "p", text: "Vectơ là đoạn thẳng có hướng. Kí hiệu $\\vec{AB}$ với A là điểm đầu, B là điểm cuối." },
        { type: "h3", text: "2. Hai vectơ cùng phương" },
        { type: "p", text: "Hai vectơ cùng phương nếu giá của chúng song song hoặc trùng nhau." },
        { type: "h3", text: "3. Hai vectơ bằng nhau" },
        { type: "p", text: "Hai vectơ bằng nhau khi cùng hướng và cùng độ dài." }
      ],
      formulas: [
        { name: "Độ dài vectơ", formula: "|\\vec{AB}| = AB" },
        { name: "Vectơ không", formula: "\\vec{0}" }
      ],
      examples: [
        {
          problem: "Cho tam giác đều ABC cạnh a. Tính $|\\vec{AB}|$.",
          steps: ["Độ dài vectơ bằng độ dài đoạn thẳng AB.", "AB = a."],
          answer: "$|\\vec{AB}| = a$"
        }
      ]
    }
  ],
  "duong-tron": [
    {
      title: "Phương trình đường tròn",
      theory: [
        { type: "h3", text: "1. Phương trình chính tắc" },
        { type: "p", text: "Đường tròn tâm $I(a;b)$, bán kính $R$: $(x-a)^2 + (y-b)^2 = R^2$." },
        { type: "h3", text: "2. Phương trình tổng quát" },
        { type: "p", text: "$x^2 + y^2 - 2ax - 2by + c = 0$ với $a^2 + b^2 - c > 0$." }
      ],
      formulas: [
        { name: "Chính tắc", formula: "(x-a)^2 + (y-b)^2 = R^2" },
        { name: "Tổng quát", formula: "x^2 + y^2 - 2ax - 2by + c = 0" }
      ],
      examples: [
        {
          problem: "Viết phương trình đường tròn tâm $I(1;2)$, bán kính $R=3$.",
          steps: ["Áp dụng dạng chính tắc.", "$(x-1)^2 + (y-2)^2 = 9$."],
          answer: "$(x-1)^2 + (y-2)^2 = 9$"
        }
      ]
    }
  ]
};

// ===== CÂU HỎI LUYỆN TẬP =====
const QUESTIONS = [
  {
    type: "mcq",
    stem: "Mệnh đề nào sau đây là mệnh đề?",
    options: [
      { key: "A", text: "Hôm nay trời đẹp quá!" },
      { key: "B", text: "Bạn có khỏe không?" },
      { key: "C", text: "$2 + 2 = 4$." },
      { key: "D", text: "Hãy làm bài tập đi." }
    ],
    answer: "C",
    explanation: "Mệnh đề là câu khẳng định đúng hoặc sai. Chỉ C là câu khẳng định."
  },
  {
    type: "mcq",
    stem: "Tập hợp $A = \\{1,2,3,4\\}$, $B = \\{2,4,6\\}$. $A \\cap B$ bằng:",
    options: [
      { key: "A", text: "$\\{1,2,3,4,6\\}$" },
      { key: "B", text: "$\\{2,4\\}$" },
      { key: "C", text: "$\\{6\\}$" },
      { key: "D", text: "$\\emptyset$" }
    ],
    answer: "B",
    explanation: "Phần tử chung của A và B là 2 và 4."
  },
  {
    type: "truefalse",
    stem: "Mệnh đề $\\forall x \\in \\mathbb{R}, x^2 > 0$ là mệnh đề đúng.",
    answer: false,
    explanation: "Sai vì khi $x = 0$ thì $x^2 = 0$, không lớn hơn 0."
  },
  {
    type: "fill",
    stem: "Cho $y = x^2 - 4x + 5$. Hoành độ đỉnh parabol là bao nhiêu?",
    answer: "2",
    explanation: "$x_I = -\\frac{b}{2a} = -\\frac{-4}{2} = 2$."
  },
  {
    type: "mcq",
    stem: "Số tập con của tập $A = \\{a, b, c\\}$ là:",
    options: [
      { key: "A", text: "6" },
      { key: "B", text: "7" },
      { key: "C", text: "8" },
      { key: "D", text: "9" }
    ],
    answer: "C",
    explanation: "Tập có $n$ phần tử có $2^n$ tập con. $2^3 = 8$."
  },
  {
    type: "mcq",
    stem: "Vectơ $\\vec{AB}$ có điểm đầu và điểm cuối lần lượt là:",
    options: [
      { key: "A", text: "A và A" },
      { key: "B", text: "B và A" },
      { key: "C", text: "A và B" },
      { key: "D", text: "Tùy ý" }
    ],
    answer: "C",
    explanation: "$\\vec{AB}$ có điểm đầu A, điểm cuối B."
  },
  {
    type: "truefalse",
    stem: "Hai vectơ cùng phương thì cùng hướng.",
    answer: false,
    explanation: "Cùng phương có thể cùng hướng hoặc ngược hướng."
  },
  {
    type: "fill",
    stem: "Phương trình đường tròn tâm $I(0;0)$, bán kính 5 có dạng $x^2 + y^2 = ?$",
    answer: "25",
    explanation: "$(x-0)^2 + (y-0)^2 = 5^2 = 25$."
  }
];

// ===== CÔNG THỨC =====
const FORMULAS = [
  { name: "Đỉnh parabol", formula: "I\\left(-\\frac{b}{2a}; -\\frac{\\Delta}{4a}\\right)" },
  { name: "Định lý cosin", formula: "a^2 = b^2 + c^2 - 2bc\\cos A" },
  { name: "Diện tích tam giác", formula: "S = \\frac{1}{2}bc\\sin A" },
  { name: "Khoảng cách điểm–đường thẳng", formula: "d(M,\\Delta) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}" },
  { name: "Phương trình đường tròn", formula: "(x - a)^2 + (y - b)^2 = R^2" },
  { name: "Tổ hợp", formula: "C_n^k = \\frac{n!}{k!(n-k)!}" }
];
