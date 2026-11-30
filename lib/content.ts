// Toàn bộ chữ trên website. Có thể sửa ở đây, hoặc sửa trực tiếp trong trang /admin
// (bản sửa trong /admin được lưu ở Supabase và ghi đè lên giá trị mặc định này).

export type Track = { title: string; artist: string; source: string }; // source: "youtube:<id>" hoặc link file .mp3

export type Content = {
  senderName: string;
  senderNick: string;
  receiverName: string;
  receiverNick: string;
  intro: { title: string; line1: string; warning: string; button: string };
  cv: { rows: [string, string][]; question: string; button: string };
  ai: { rows: [string, string][]; verdict: string; button: string };
  court: {
    defendant: string;
    victim: string;
    charge: string;
    evidence: string[];
    question: string;
    innocent: string;
    guilty: string;
    innocentReply: string;
    guiltyReply: string;
    closing: string;
    button: string;
  };
  hearts: { title: string; lines: string[] }[];
  heartsDone: string;
  gift: { title: string; lines: string[] };
  album: { title: string; captions: string[] };
  future: { from: string; lines: string[]; note: string };
  tired: { lines: string[]; quote: string };
  stars: { word: string; line1: string; line2: string; button: string };
  letter: { greeting: string; paragraphs: string[]; highlight: string; after: string[]; signature: string };
  approval: { question: string; yes: string; time: string; friend: string; messageLabel: string; privacy: string; submit: string };
  yes: { big: string; line1: string; line2: string; thanks: string };
  timeReply: string;
  friendReply: string;
  music: Track[];
  voiceUrl: string; // link file ghi âm giọng nói (để trống thì ẩn)
};

// ⚠️ ĐÂY LÀ BẢN MẪU. Hãy thay mọi chỗ có [ngoặc vuông] và các câu "Viết ..." bằng lời của chính bạn.
// Đừng copy y nguyên: lời thật lòng của bạn mới là thứ khiến người ấy cảm động.
export const defaultContent: Content = {
  senderName: "[Tên bạn]",
  senderNick: "Anh",
  receiverName: "[Tên người ấy]",
  receiverNick: "Em",
  intro: {
    title: "For [Tên người ấy] ♡",
    line1: "Em ơi, đeo tai nghe vào nhé. Anh có một bí mật muốn kể cho em nghe…",
    warning: "Cảnh báo: Website này có thể khiến em cười, ngại hoặc vô tình thích anh thêm một chút.",
    button: "Mở bí mật 💌",
  },
  cv: {
    rows: [
      ["Ứng viên", "[Tên bạn]"],
      ["Biệt danh", "[Biệt danh của bạn]"],
      ["Vị trí ứng tuyển", "Người yêu của [Tên người ấy]"],
      ["Thời gian kể từ ngày nộp CV", "[Ví dụ: 2 tháng]"],
      ["Kinh nghiệm", "Quan tâm và nhớ em"],
      ["Kỹ năng", "Lắng nghe, kể chuyện, chọc em cười"],
      ["Điểm yếu", "Hơi ngốc và ngày càng thích em"],
      ["Mức lương mong muốn", "Một chút yêu thương"],
      ["Nguyện vọng", "Được đồng hành cùng em thật lâu"],
      ["Trạng thái", "Đang chờ em phê duyệt"],
    ],
    question: "Không biết hồ sơ của anh có bị thất lạc không nhỉ?",
    button: "Kiểm tra hồ sơ ứng viên",
  },
  ai: {
    rows: [
      ["Độ dễ thương của em", "100%"],
      ["Mức độ khiến anh cười một mình", "999%"],
      ["Mức độ gây thương nhớ", "Vượt giới hạn"],
      ["Khả năng anh ngừng thích em", "0%"],
      ["Tình trạng trái tim", "Mất quyền kiểm soát"],
    ],
    verdict: "CẢNH BÁO: Phát hiện em có dấu hiệu đánh cắp trái tim anh!",
    button: "Ủa, bằng chứng đâu?",
  },
  court: {
    defendant: "[Tên người ấy]",
    victim: "[Tên bạn]",
    charge: "Vô tình khiến một người ngày càng thích em.",
    evidence: [
      "Khiến anh nhìn điện thoại rồi tự nhiên cười.",
      "Khiến anh mong chờ những cuộc trò chuyện.",
      "[Viết thêm một 'bằng chứng' của riêng hai người]",
    ],
    question: "Em có nhận tội không?",
    innocent: "Em vô tội!",
    guilty: "Chắc em có tội một xíu.",
    innocentReply: "Tòa chấp nhận lời khai. Có lẽ anh tự nguyện thích em mất rồi!",
    guiltyReply: "Bị cáo thành thật quá! Tòa quyết định miễn mọi hình phạt.",
    closing: "Vụ án chưa thể khép lại vì trái tim anh vẫn chưa được trả về.",
    button: "Đi tìm trái tim thất lạc",
  },
  hearts: [
    {
      title: "Trái tim 01 – Điều anh thích ở em",
      lines: ["[Viết điều bạn thích nhất ở người ấy.]", "[Một câu ngắn để kết.]"],
    },
    {
      title: "Trái tim 02 – Một kỷ niệm khiến anh vui",
      lines: ["[Kể một kỷ niệm có thật của hai người.]", "[Vì sao kỷ niệm đó làm bạn vui.]"],
    },
    {
      title: "Trái tim 03 – Một điều anh muốn nói nhưng ngại",
      lines: ["[Điều bạn muốn nói từ lâu nhưng chưa dám.]", "[Một câu ngắn để kết.]"],
    },
  ],
  heartsDone: "Em đã tìm thấy trái tim anh rồi. Nhưng hình như nó vẫn muốn ở lại chỗ em…",
  gift: {
    title: "Phiếu quà tặng bí mật",
    lines: [
      "Phiếu này cho phép em gọi anh bất cứ lúc nào để kể chuyện, than thở hoặc chỉ để nghe anh nói linh tinh.",
      "Hạn sử dụng: không có. Số lần dùng: không giới hạn.",
    ],
  },
  album: {
    title: "Một vài điều khiến anh mỉm cười ♡",
    // Mỗi dòng đi kèm một ảnh theo thứ tự (ảnh 1, ảnh 2, ảnh 3…). Ảnh tải lên trong trang /admin.
    captions: ["[Chú thích ảnh 1]", "[Chú thích ảnh 2]", "[Chú thích ảnh 3]"],
  },
  future: {
    from: "Anh của 10 năm sau",
    lines: [
      "Anh không biết 10 năm nữa chúng ta sẽ như thế nào. Nhưng nếu có thể quay trở lại ngày hôm nay, anh vẫn muốn lấy hết can đảm để nói với em những điều mà bấy lâu nay anh còn ngại.",
      "Bởi vì có những người xuất hiện khiến mình muốn thử bước thêm một bước, dù chưa biết phía trước sẽ ra sao.",
      "Và với anh, người đó là em.",
    ],
    note: "(Một bức thư tưởng tượng thôi nha, không phải lời hứa về tương lai đâu.)",
  },
  tired: {
    lines: [
      "Nếu có một ngày mọi thứ trở nên quá nặng nề với em…",
      "Em chỉ cần gọi tên anh.",
      "Anh vẫn ở đây.",
    ],
    quote: "Em không cần phải lúc nào cũng vui vẻ. Những lúc em mệt, em cũng có thể kể cho anh nghe.",
  },
  stars: {
    word: "[TÊN NGƯỜI ẤY] ♡",
    line1: "Trong rất nhiều người anh có thể gặp…",
    line2: "Anh thật sự rất vui vì đã gặp được em.",
    button: "Có một điều anh muốn nói với em...",
  },
  letter: {
    greeting: "Gửi [Tên người ấy],",
    paragraphs: [
      "[Đoạn 1: mở đầu, ví dụ hai người quen nhau bao lâu rồi.]",
      "[Đoạn 2: điều bạn thích ở người ấy.]",
      "[Đoạn 3: một kỷ niệm làm bạn nhớ mãi.]",
      "[Đoạn 4: cảm xúc của bạn thay đổi thế nào.]",
      "Nhưng anh biết rất rõ một điều…",
    ],
    highlight: "Anh thật sự rất thích em, [Tên người ấy].",
    after: [
      "Anh không muốn sự quan tâm của mình trở thành áp lực đối với em. Anh chỉ muốn em biết rằng những tình cảm anh dành cho em đều xuất phát từ sự chân thành.",
      "Và nếu em cũng có một chút tình cảm dành cho anh…",
      "Liệu em có thể cho anh một cơ hội để trở thành người yêu của em không?",
    ],
    signature: "— [Tên bạn].",
  },
  approval: {
    question: "Em cho anh một danh phận được không? 🥺",
    yes: "Em đồng ý 💗",
    time: "Cho em thêm thời gian 🌷",
    friend: "Em xin lỗi, mình làm bạn nhé ☁️",
    messageLabel: "Em có muốn nhắn gì với anh không?",
    privacy: "Câu trả lời và lời nhắn của em sẽ chỉ được gửi riêng cho [Tên bạn]. Không ai khác xem được.",
    submit: "Gửi câu trả lời cho anh 💌",
  },
  yes: {
    big: "YAAAAAA! 💗",
    line1: "Vậy là cuối cùng anh cũng đã có danh phận rồi, hehe!",
    line2: "Chính thức thoát kiếp crush không danh phận!",
    thanks: "Cảm ơn em đã cho anh một cơ hội. Từ hôm nay, mình cùng tạo thêm thật nhiều kỷ niệm nhé!",
  },
  timeReply: "Không sao đâu em. Em cứ từ từ thôi nhé. Anh tôn trọng cảm xúc và quyết định của em.",
  friendReply:
    "Cảm ơn em vì đã thành thật với anh. Anh vẫn rất vui vì đã có cơ hội được quen em. Mong em luôn vui vẻ và hạnh phúc nhé.",
  // Nhạc (3 bài mẫu, đổi tùy ý): "youtube:<mã video>" (mã là phần sau v= trong link YouTube) hoặc link file .mp3
  music: [
    { title: "Em Là", artist: "MONO", source: "youtube:bpOwZ68fcQE" },
    { title: "Perfect", artist: "Shiki ft. Tyronee", source: "youtube:U1usrHw-GvI" },
    { title: "Nơi Này Có Anh", artist: "Sơn Tùng M-TP", source: "youtube:FN7ALfpGxiI" },
  ],
  voiceUrl: "",
};

// Ghép bản sửa từ /admin lên bản mặc định (chỉ nhận các khóa đã có)
export function mergeContent(over: unknown): Content {
  const merge = (base: unknown, o: unknown): unknown => {
    if (o === undefined || o === null) return base;
    if (Array.isArray(base)) return Array.isArray(o) ? o : base;
    if (typeof base === "object" && base) {
      if (typeof o !== "object") return base;
      const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
      for (const k of Object.keys(out)) out[k] = merge(out[k], (o as Record<string, unknown>)[k]);
      return out;
    }
    return typeof o === typeof base ? o : base;
  };
  return merge(defaultContent, over) as Content;
}
