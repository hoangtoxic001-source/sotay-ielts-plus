/* ==========================================================================
   CHỦ ĐỀ MỚI: SCHOOL & EDUCATION (LỘ TRÌNH IELTS A1 → A1+ • 7 NGÀY)
   Trích xuất đầy đủ & mở rộng từ Google Docs của Hoàng:
   - 6 Trường từ vựng (Lexical Fields) + Hình minh họa SVG Pastel riêng
   - 135 Từ vựng cốt lõi & Collocations trọng tâm (Ngày 1 -> Ngày 7)
   - 22 Cặp Paraphrase IELTS kinh điển + 22 Thử thách Ghép câu
   - 7 Bộ bài tập Điền từ & Giới từ + 7 Bài đọc IELTS tương tác có tô sáng Clue
   ========================================================================== */

window.SCHOOL_FIELDS = [
  { id: 'sch_people',    topic: 'school', name: 'Con người ở trường',       icon: '👨‍🏫', bg: '#EFEBFD', border: '#D4CAFA', text: '#4A35A8', art: 'sch_people' },
  { id: 'sch_places',    topic: 'school', name: 'Không gian & Cơ sở vật chất', icon: '🏫', bg: '#E5F1FD', border: '#BFE0FA', text: '#185899', art: 'sch_places' },
  { id: 'sch_tools',     topic: 'school', name: 'Đồ dùng & Hành trang',     icon: '🎒', bg: '#FEF7DC', border: '#F4DF95', text: '#8A6100', art: 'sch_tools' },
  { id: 'sch_actions',   topic: 'school', name: 'Hoạt động Dạy & Học',      icon: '✍️', bg: '#E3F6EC', border: '#B7E6CD', text: '#1B6542', art: 'sch_actions' },
  { id: 'sch_exams',     topic: 'school', name: 'Thi cử & Đánh giá',        icon: '🏆', bg: '#FDEBE6', border: '#F8C9BC', text: '#B23A1D', art: 'sch_exams' },
  { id: 'sch_qualities', topic: 'school', name: 'Tính chất & Trạng thái',   icon: '🌟', bg: '#FCE8F1', border: '#F7BFD8', text: '#9D1D58', art: 'sch_qualities' }
];

window.SCHOOL_SVG_ARTS = {
  sch_people: `
    <svg viewBox="0 0 260 150" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="150" fill="#F4F0FE"/>
      <rect x="135" y="24" width="98" height="66" rx="10" fill="#FFFDF9" stroke="#25283D" stroke-width="2.5"/>
      <line x1="150" y1="44" x2="215" y2="44" stroke="#8B78E6" stroke-width="4" stroke-linecap="round"/>
      <line x1="150" y1="58" x2="200" y2="58" stroke="#52B788" stroke-width="4" stroke-linecap="round"/>
      <line x1="150" y1="72" x2="186" y2="72" stroke="#F3C446" stroke-width="4" stroke-linecap="round"/>
      <circle cx="78" cy="54" r="22" fill="#FEF7DC" stroke="#25283D" stroke-width="2.5"/>
      <circle cx="71" cy="51" r="2.5" fill="#25283D"/>
      <circle cx="85" cy="51" r="2.5" fill="#25283D"/>
      <path d="M72 60 Q78 66 84 60" fill="none" stroke="#25283D" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M46 126 C46 96 110 96 110 126 Z" fill="#8B78E6" stroke="#25283D" stroke-width="2.5"/>
      <line x1="104" y1="96" x2="152" y2="62" stroke="#EE7E62" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`,
  sch_places: `
    <svg viewBox="0 0 260 150" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="150" fill="#EAF4FE"/>
      <circle cx="42" cy="36" r="16" fill="#FEF7DC" stroke="#F3C446" stroke-width="2"/>
      <polygon points="130,22 62,56 198,56" fill="#EE7E62" stroke="#25283D" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="74" y="56" width="112" height="72" fill="#FFFDF9" stroke="#25283D" stroke-width="2.5"/>
      <circle cx="130" cy="43" r="8" fill="#FFFDF9" stroke="#25283D" stroke-width="2"/>
      <rect x="90" y="70" width="18" height="20" rx="4" fill="#E5F1FD" stroke="#25283D" stroke-width="2"/>
      <rect x="152" y="70" width="18" height="20" rx="4" fill="#E5F1FD" stroke="#25283D" stroke-width="2"/>
      <rect x="118" y="92" width="24" height="36" rx="5" fill="#F3C446" stroke="#25283D" stroke-width="2"/>
      <circle cx="48" cy="110" r="16" fill="#52B788" stroke="#25283D" stroke-width="2"/>
      <circle cx="214" cy="110" r="16" fill="#52B788" stroke="#25283D" stroke-width="2"/>
    </svg>`,
  sch_tools: `
    <svg viewBox="0 0 260 150" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="150" fill="#FFF9E6"/>
      <rect x="52" y="38" width="76" height="86" rx="14" fill="#569EE6" stroke="#25283D" stroke-width="2.5"/>
      <rect x="64" y="74" width="52" height="38" rx="8" fill="#E5F1FD" stroke="#25283D" stroke-width="2"/>
      <path d="M76 38 V28 A14 14 0 0 1 104 28 V38" fill="none" stroke="#25283D" stroke-width="2.5"/>
      <rect x="144" y="46" width="66" height="78" rx="8" fill="#FFFDF9" stroke="#25283D" stroke-width="2.5"/>
      <rect x="144" y="46" width="14" height="78" rx="4" fill="#52B788" stroke="#25283D" stroke-width="2"/>
      <line x1="168" y1="68" x2="198" y2="68" stroke="#25283D" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="168" y1="84" x2="194" y2="84" stroke="#8B78E6" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`,
  sch_actions: `
    <svg viewBox="0 0 260 150" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="150" fill="#E9F8F0"/>
      <path d="M58 40 Q94 32 130 44 Q166 32 202 40 V114 Q166 106 130 118 Q94 106 58 114 Z" fill="#FFFDF9" stroke="#25283D" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="130" y1="44" x2="130" y2="118" stroke="#25283D" stroke-width="2.5"/>
      <line x1="74" y1="60" x2="114" y2="60" stroke="#52B788" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="74" y1="76" x2="110" y2="76" stroke="#CFC3AE" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="146" y1="60" x2="186" y2="60" stroke="#569EE6" stroke-width="3.5" stroke-linecap="round"/>
      <g transform="translate(155, 72) rotate(-32)">
        <rect x="0" y="0" width="46" height="12" rx="3" fill="#F3C446" stroke="#25283D" stroke-width="2"/>
        <polygon points="-10,6 0,0 0,12" fill="#EE7E62" stroke="#25283D" stroke-width="2"/>
      </g>
    </svg>`,
  sch_exams: `
    <svg viewBox="0 0 260 150" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="150" fill="#FEF1ED"/>
      <rect x="64" y="24" width="96" height="104" rx="12" fill="#FFFDF9" stroke="#25283D" stroke-width="2.5"/>
      <text x="80" y="58" font-family="Nunito, sans-serif" font-weight="900" font-size="24" fill="#1B6542">A+</text>
      <line x1="80" y1="76" x2="142" y2="76" stroke="#25283D" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="80" y1="92" x2="132" y2="92" stroke="#CFC3AE" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="182" cy="76" r="26" fill="#F3C446" stroke="#25283D" stroke-width="2.5"/>
      <path d="M172 76 L179 83 L194 68" fill="none" stroke="#25283D" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  sch_qualities: `
    <svg viewBox="0 0 260 150" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
      <rect width="260" height="150" fill="#FDF0F6"/>
      <circle cx="130" cy="76" r="42" fill="#FEF7DC" stroke="#25283D" stroke-width="2.5"/>
      <circle cx="115" cy="68" r="4" fill="#25283D"/>
      <circle cx="145" cy="68" r="4" fill="#25283D"/>
      <path d="M112 85 Q130 101 148 85" fill="none" stroke="#25283D" stroke-width="3" stroke-linecap="round"/>
      <polygon points="56,36 60,46 70,48 62,55 64,65 56,59 48,65 50,55 42,48 52,46" fill="#8B78E6" stroke="#25283D" stroke-width="1.8"/>
      <polygon points="204,40 207,48 216,50 209,56 211,64 204,59 197,64 199,56 192,50 201,48" fill="#52B788" stroke="#25283D" stroke-width="1.8"/>
    </svg>`
};

window.SCHOOL_ROADMAP = [
  { day: 'Ngày 1', title: 'A Typical School Day', vi: 'Một ngày đi học bình thường', grammar: 'Hiện tại đơn & Giới từ at/on/in', readingType: 'T/F/NG + Sentence Completion', icon: '⏰' },
  { day: 'Ngày 2', title: 'Favorite Subjects & Teachers', vi: 'Môn học & Giáo viên yêu thích', grammar: 'Adj + Giới từ + V-ing & Because/Because of', readingType: 'MCQ + Short-Answer', icon: '👩‍🏫' },
  { day: 'Ngày 3', title: 'Inside Our School Library', vi: 'Bên trong thư viện trường', grammar: 'There is/are & Must / Mustn\'t / Can', readingType: 'T/F/NG + Summary Completion', icon: '📚' },
  { day: 'Ngày 4', title: 'School Clubs & Activities', vi: 'Câu lạc bộ & Ngoại khóa', grammar: 'Phân biệt So / That / So that & V-ing chủ ngữ', readingType: 'Matching Info + Completion', icon: '🎨' },
  { day: 'Ngày 5', title: 'Preparing for Final Exams', vi: 'Chuẩn bị kỳ thi cuối kỳ', grammar: 'Be going to vs Will & Điều kiện loại 1', readingType: 'T/F/NG + Multiple Choice', icon: '📝' },
  { day: 'Ngày 6', title: 'A Special School Field Trip', vi: 'Chuyến đi thực tế đáng nhớ', grammar: 'Quá khứ đơn & Look forward to + V-ing', readingType: 'Matching Headings + Short-Answer', icon: '🚌' },
  { day: 'Ngày 7', title: 'Online vs. Traditional Classes', vi: 'Học trực tuyến & Học trên lớp', grammar: 'So sánh hơn, Allow sb to V & Từ nối đối lập', readingType: 'Mini IELTS Test (8 câu)', icon: '💻' }
];

/* ==========================================================================
   135 TỪ VỰNG CỐT LÕI & COLLOCATIONS CHỦ ĐỀ SCHOOL (NGÀY 1 -> NGÀY 7)
   ========================================================================== */
window.SCHOOL_VOCAB = [
  // --- NHÓM 1: CON NGƯỜI TRONG TRƯỜNG HỌC (sch_people) ---
  { id: 'sv01', topic: 'school', term: 'student', type: 'keyword', pos: 'n', ipa: '/ˈstjuː.dənt/', vi: 'học sinh, sinh viên', field: 'sch_people', related: ['pupil', 'learner', 'classmate'], example: 'Minh is a high school student in Ho Chi Minh City.', exampleVi: 'Minh là một học sinh cấp ba tại TP. Hồ Chí Minh.', tip: 'Paraphrase IELTS: student = pupil (học sinh nhỏ) = learner (người học).', day: 'Tổng hợp', art: 'sch_people' },
  { id: 'sv02', topic: 'school', term: 'classmate', type: 'keyword', pos: 'n', ipa: '/ˈklɑːs.meɪt/', vi: 'bạn cùng lớp', field: 'sch_people', related: ['peer', 'schoolmate', 'friend'], example: 'When I walk into the classroom, I greet my classmates.', exampleVi: 'Khi bước vào lớp học, tôi chào các bạn cùng lớp.', tip: 'Trong IELTS Listening hay đổi "my classmates" thành "other students in my class".', day: 'Ngày 1', art: 'sch_people' },
  { id: 'sv03', topic: 'school', term: 'teacher', type: 'keyword', pos: 'n', ipa: '/ˈtiː.tʃər/', vi: 'giáo viên', field: 'sch_people', related: ['instructor', 'educator', 'tutor'], example: 'Having supportive teachers makes school life much better.', exampleVi: 'Có những giáo viên tận tâm giúp cuộc sống học đường tốt đẹp hơn nhiều.', tip: 'Đồng nghĩa học thuật trong IELTS Reading: instructor / educator.', day: 'Ngày 2', art: 'sch_people' },
  { id: 'sv04', topic: 'school', term: 'principal', type: 'keyword', pos: 'n', ipa: '/ˈprɪn.sə.pəl/', vi: 'hiệu trưởng', field: 'sch_people', related: ['headteacher', 'school head'], example: 'The principal gave a warm welcome speech in the school hall.', exampleVi: 'Thầy hiệu trưởng đã có bài phát biểu chào mừng ấm áp tại hội trường.', tip: 'Anh-Mỹ dùng "principal", Anh-Anh dùng "headteacher". Chú ý chính tả đuôi -pal!', day: 'Tổng hợp', art: 'sch_people' },
  { id: 'sv05', topic: 'school', term: 'librarian', type: 'keyword', pos: 'n', ipa: '/laɪˈbreə.ri.ən/', vi: 'thủ thư (người quản lý thư viện)', field: 'sch_people', related: ['library', 'borrow a book', 'front desk'], example: 'Students must show their ID card to the librarian, Mrs. Mai.', exampleVi: 'Học sinh phải xuất trình thẻ học sinh cho cô thủ thư Mai.', tip: 'Từ cực hay ra trong IELTS Listening Part 1 khi đăng ký thẻ thư viện! Nhớ đuôi -ian.', day: 'Ngày 3', art: 'sch_people' },
  { id: 'sv06', topic: 'school', term: 'tutor', type: 'keyword', pos: 'n', ipa: '/ˈtjuː.tər/', vi: 'gia sư, giáo viên hướng dẫn', field: 'sch_people', related: ['private teacher', 'instructor', 'mentor'], example: 'My English tutor helps me practice speaking every Saturday.', exampleVi: 'Gia sư tiếng Anh giúp tôi luyện nói vào mỗi thứ Bảy.', tip: 'Xuất hiện dày đặc trong IELTS Listening Part 3 (thảo luận giữa Student và Personal Tutor).', day: 'Tổng hợp', art: 'sch_people' },
  { id: 'sv07', topic: 'school', term: 'club leader', type: 'keyword', pos: 'n', ipa: '/klʌb ˈliː.dər/', vi: 'trưởng câu lạc bộ', field: 'sch_people', related: ['organizer', 'member', 'after-school club'], example: 'The club leader, Khoa, says that shy students are very welcome.', exampleVi: 'Trưởng câu lạc bộ là Khoa nói rằng các bạn nhút nhát đều rất được chào đón.', tip: 'Đi với giới từ OF: the club leader of the English Speaking Club.', day: 'Ngày 4', art: 'sch_people' },
  { id: 'sv08', topic: 'school', term: 'exam invigilator', type: 'keyword', pos: 'n', ipa: '/ɪɡˈzæm ɪnˈvɪdʒ.ɪ.leɪ.tər/', vi: 'giám thị phòng thi', field: 'sch_people', related: ['supervisor', 'examiner', 'exam room'], example: 'The exam invigilator checked our student ID cards at the door.', exampleVi: 'Giám thị phòng thi kiểm tra thẻ học sinh của chúng tôi ở cửa.', tip: 'Paraphrase IELTS: exam invigilator = exam supervisor.', day: 'Tổng hợp', art: 'sch_people' },
  { id: 'sv09', topic: 'school', term: 'beginner', type: 'keyword', pos: 'n', ipa: '/bɪˈɡɪn.ər/', vi: 'người mới bắt đầu', field: 'sch_people', related: ['new learner', 'starter'], example: 'Ms. Lan is very patient with beginners like me.', exampleVi: 'Cô Lan rất kiên nhẫn với những người mới bắt đầu như tôi.', tip: 'Cụm hay gặp: a course for beginners (khóa học cho người mới bắt đầu).', day: 'Ngày 2', art: 'sch_people' },
  { id: 'sv10', topic: 'school', term: 'tour guide', type: 'keyword', pos: 'n', ipa: '/tʊə ɡaɪd/', vi: 'hướng dẫn viên tham quan', field: 'sch_people', related: ['museum', 'field trip', 'exhibition'], example: 'A friendly tour guide walked us through five main rooms.', exampleVi: 'Một hướng dẫn viên thân thiện đã dẫn chúng tôi đi qua 5 phòng trưng bày chính.', tip: 'Hay xuất hiện trong IELTS Listening Part 2 (bài độc thoại dẫn đoàn tham quan bảo tàng/trường học).', day: 'Ngày 6', art: 'sch_people' },
  { id: 'sv11', topic: 'school', term: 'educator', type: 'keyword', pos: 'n', ipa: '/ˈedʒ.u.keɪ.tər/', vi: 'nhà giáo dục', field: 'sch_people', related: ['teacher', 'education (n)', 'blended learning'], example: 'Many educators believe that blended learning is the smartest solution.', exampleVi: 'Nhiều nhà giáo dục tin rằng học tập kết hợp là giải pháp thông minh nhất.', tip: 'Từ học thuật rất hay dùng để thay thế cho "teachers" trong IELTS Reading & Writing.', day: 'Ngày 7', art: 'sch_people' },

  // --- NHÓM 2: KHÔNG GIAN & CƠ SỞ VẬT CHẤT (sch_places) ---
  { id: 'sv12', topic: 'school', term: 'classroom', type: 'keyword', pos: 'n', ipa: '/ˈklɑːs.ruːm/', vi: 'lớp học, phòng học', field: 'sch_places', related: ['traditional classroom', 'room', 'whiteboard'], example: 'Traditional classrooms provide strong face-to-face interaction.', exampleVi: 'Lớp học truyền thống mang lại sự tương tác trực tiếp mạnh mẽ.', tip: 'Chú ý: learn outside the classroom = học tập thực tế bên ngoài lớp học.', day: 'Ngày 1 & 7', art: 'sch_places' },
  { id: 'sv13', topic: 'school', term: 'library', type: 'keyword', pos: 'n', ipa: '/ˈlaɪ.brər.i/', vi: 'thư viện', field: 'sch_places', related: ['librarian', 'borrow a book', 'reading corner'], example: 'The school library is located on the second floor of the main building.', exampleVi: 'Thư viện trường nằm ở tầng hai của tòa nhà chính.', tip: 'Bẫy phát âm & chính tả: li-bra-ry (có 2 chữ r), đừng thiếu chữ r đầu tiên!', day: 'Ngày 3', art: 'sch_places' },
  { id: 'sv14', topic: 'school', term: 'science lab', type: 'keyword', pos: 'n', ipa: '/ˈsaɪ.əns læb/', vi: 'phòng thí nghiệm khoa học', field: 'sch_places', related: ['laboratory', 'experiment (n)'], example: 'We wear safety glasses when doing experiments in the science lab.', exampleVi: 'Chúng tôi đeo kính bảo hộ khi làm thí nghiệm trong phòng thí nghiệm khoa học.', tip: 'Dạng viết đầy đủ rất hay thi đánh vần trong IELTS Listening: laboratory (/ləˈbɒr.ə.tər.i/).', day: 'Tổng hợp', art: 'sch_places' },
  { id: 'sv15', topic: 'school', term: 'canteen', type: 'keyword', pos: 'n', ipa: '/kænˈtiːn/', vi: 'căng-tin trường học', field: 'sch_places', related: ['cafeteria', 'dining hall', 'snack'], example: 'During the break, my friends and I go to the school canteen.', exampleVi: 'Trong giờ ra chơi, tôi và các bạn thường xuống căng-tin trường.', tip: 'Đồng nghĩa: cafeteria. Trọng âm rơi vào âm tiết thứ 2: can-TEEN.', day: 'Ngày 1', art: 'sch_places' },
  { id: 'sv16', topic: 'school', term: 'playground', type: 'keyword', pos: 'n', ipa: '/ˈpleɪ.ɡraʊnd/', vi: 'sân trường, sân chơi', field: 'sch_places', related: ['schoolyard', 'break time', 'outdoors'], example: 'Students chat happily in the schoolyard during break time.', exampleVi: 'Học sinh trò chuyện vui vẻ ở sân trường vào giờ ra chơi.', tip: 'Đồng nghĩa: schoolyard. Đi với giới từ IN hoặc ON the playground.', day: 'Tổng hợp', art: 'sch_places' },
  { id: 'sv17', topic: 'school', term: 'auditorium', type: 'keyword', pos: 'n', ipa: '/ˌɔː.dɪˈtɔː.ri.əm/', vi: 'hội trường lớn', field: 'sch_places', related: ['school hall', 'exhibition', 'ceremony'], example: 'The club organizes a small photo exhibition in the school hall.', exampleVi: 'Câu lạc bộ tổ chức một triển lãm ảnh nhỏ tại hội trường.', tip: 'Paraphrase IELTS: school hall = auditorium / main hall.', day: 'Ngày 4', art: 'sch_places' },
  { id: 'sv18', topic: 'school', term: 'sports field', type: 'keyword', pos: 'n', ipa: '/spɔːts fiːld/', vi: 'sân thể thao', field: 'sch_places', related: ['playing field', 'stadium', 'badminton'], example: 'On Tuesdays and Thursdays, I play badminton on the sports field.', exampleVi: 'Vào thứ Ba và thứ Năm, tôi chơi cầu lông trên sân thể thao.', tip: 'Giới từ chuẩn: ON the sports field (trên sân thể thao). Nhớ có "s" ở chữ sports!', day: 'Ngày 1', art: 'sch_places' },
  { id: 'sv19', topic: 'school', term: 'computer room', type: 'keyword', pos: 'n', ipa: '/kəmˈpjuː.tə ruːm/', vi: 'phòng máy tính', field: 'sch_places', related: ['IT lab', 'library', 'search for information'], example: 'The library is on the second floor, right next to the computer room.', exampleVi: 'Thư viện ở tầng hai, ngay sát cạnh phòng máy tính.', tip: 'Hay xuất hiện trong bài Map Labeling (Dán nhãn bản đồ trường học) của IELTS Listening Part 2.', day: 'Ngày 3', art: 'sch_places' },
  { id: 'sv20', topic: 'school', term: 'campus', type: 'keyword', pos: 'n', ipa: '/ˈkæm.pəs/', vi: 'khuôn viên trường học', field: 'sch_places', related: ['school grounds', 'main building'], example: 'One of the most peaceful places on my school campus is the library.', exampleVi: 'Một trong những nơi yên bình nhất trong khuôn viên trường tôi là thư viện.', tip: 'Giới từ cố định: ON campus (trong khuôn viên trường), KHÔNG dùng "in campus"!', day: 'Ngày 3', art: 'sch_places' },
  { id: 'sv21', topic: 'school', term: 'front desk', type: 'keyword', pos: 'n', ipa: '/frʌnt desk/', vi: 'quầy lễ tân / quầy thủ thư', field: 'sch_places', related: ['reception desk', 'librarian', 'return a book'], example: 'If a student finishes reading early, they can return books at the front desk.', exampleVi: 'Nếu đọc xong sớm, học sinh có thể trả sách tại quầy thủ thư.', tip: 'Đi với giới từ AT: at the front desk / at the reception desk.', day: 'Ngày 3', art: 'sch_places' },
  { id: 'sv22', topic: 'school', term: 'reading corner', type: 'keyword', pos: 'n', ipa: '/ˈriː.dɪŋ ˈkɔː.nər/', vi: 'góc đọc sách', field: 'sch_places', related: ['cushion', 'library', 'magazine'], example: 'Near the windows, there is a small reading corner with soft cushions.', exampleVi: 'Gần cửa sổ có một góc đọc sách nhỏ với những chiếc đệm êm.', tip: 'Cấu trúc miêu tả vị trí: Near the large windows, there is a...', day: 'Ngày 3', art: 'sch_places' },
  { id: 'sv23', topic: 'school', term: 'exhibition', type: 'keyword', pos: 'n', ipa: '/ˌek.sɪˈbɪʃ.ən/', vi: 'buổi triển lãm, trưng bày', field: 'sch_places', related: ['photo exhibition', 'museum', 'artifact'], example: 'We spent two hours exploring the exhibitions at the History Museum.', exampleVi: 'Chúng tôi dành hai tiếng khám phá các khu trưng bày ở Bảo tàng Lịch sử.', tip: 'Chú ý chữ "h" câm ở giữa: ex-hi-bi-tion (/ˌek.sɪˈbɪʃ.ən/).', day: 'Ngày 4 & 6', art: 'sch_places' },

  // --- NHÓM 3: ĐỒ DÙNG & HÀNH TRANG HỌC TẬP (sch_tools) ---
  { id: 'sv24', topic: 'school', term: 'timetable', type: 'keyword', pos: 'n', ipa: '/ˈtaɪmˌteɪ.bəl/', vi: 'thời khóa biểu', field: 'sch_tools', related: ['schedule', 'revision timetable', 'daily routine'], example: 'Two weeks ago, I created a simple revision timetable.', exampleVi: 'Hai tuần trước, tôi đã lập một thời khóa biểu ôn tập đơn giản.', tip: 'Paraphrase IELTS: timetable (Anh-Anh) = schedule (Anh-Mỹ).', day: 'Ngày 5', art: 'sch_tools' },
  { id: 'sv25', topic: 'school', term: 'textbook', type: 'keyword', pos: 'n', ipa: '/ˈtekst.bʊk/', vi: 'sách giáo khoa', field: 'sch_tools', related: ['notebook', 'coursebook', 'dictionary'], example: 'I take my textbooks out of my backpack before class starts.', exampleVi: 'Tôi lấy sách giáo khoa ra khỏi ba lô trước khi giờ học bắt đầu.', tip: 'Viết liền 1 từ: textbook (không có dấu cách ở giữa).', day: 'Ngày 1 & 5', art: 'sch_tools' },
  { id: 'sv26', topic: 'school', term: 'notebook', type: 'keyword', pos: 'n', ipa: '/ˈnəʊt.bʊk/', vi: 'vở ghi chép', field: 'sch_tools', related: ['take notes', 'textbook', 'worksheet'], example: 'I pay attention to the teachers and take notes carefully in my notebook.', exampleVi: 'Tôi chú ý nghe giảng và ghi chép cẩn thận vào vở.', tip: 'Đi với giới từ IN: write / take notes IN a notebook.', day: 'Ngày 1', art: 'sch_tools' },
  { id: 'sv27', topic: 'school', term: 'assignment', type: 'keyword', pos: 'n', ipa: '/əˈsaɪn.mənt/', vi: 'bài tập lớn, bài tập được giao', field: 'sch_tools', related: ['homework', 'project', 'submit', 'deadline'], example: 'Students must submit their history assignment before Friday.', exampleVi: 'Học sinh phải nộp bài tập Lịch sử trước thứ Sáu.', tip: 'Khác biệt nhỏ: "homework" không đếm được, còn "assignment" ĐẾM ĐƯỢC (an assignment / two assignments)!', day: 'Tổng hợp', art: 'sch_tools' },
  { id: 'sv28', topic: 'school', term: 'subject', type: 'keyword', pos: 'n', ipa: '/ˈsʌb.dʒekt/', vi: 'môn học', field: 'sch_tools', related: ['favorite subject', 'Maths', 'Geography'], example: 'At my school, students study twelve different subjects every term.', exampleVi: 'Ở trường tôi, học sinh học 12 môn khác nhau mỗi học kỳ.', tip: 'Hỏi môn yêu thích: What is your favorite subject?', day: 'Ngày 2', art: 'sch_tools' },
  { id: 'sv29', topic: 'school', term: 'uniform', type: 'keyword', pos: 'n', ipa: '/ˈjuː.nɪ.fɔːm/', vi: 'đồng phục', field: 'sch_tools', related: ['put on a school uniform', 'wear'], example: 'I brush my teeth and put on my school uniform every morning.', exampleVi: 'Tôi đánh răng và mặc đồng phục trường mỗi sáng.', tip: 'Chú ý mạo từ: "uniform" bắt đầu bằng âm /j/ nên dùng A uniform (KHÔNG dùng "an uniform")!', day: 'Ngày 1 & 6', art: 'sch_tools' },
  { id: 'sv30', topic: 'school', term: 'backpack', type: 'keyword', pos: 'n', ipa: '/ˈbæk.pæk/', vi: 'ba lô đi học', field: 'sch_tools', related: ['schoolbag', 'pack a schoolbag', 'textbook'], example: 'Everyone arrived at the school gate with small backpacks and water bottles.', exampleVi: 'Mọi người có mặt ở cổng trường với ba lô nhỏ và bình nước.', tip: 'Paraphrase IELTS: backpack = schoolbag / rucksack.', day: 'Ngày 1 & 6', art: 'sch_tools' },
  { id: 'sv31', topic: 'school', term: 'whiteboard', type: 'keyword', pos: 'n', ipa: '/ˈwaɪt.bɔːd/', vi: 'bảng trắng', field: 'sch_tools', related: ['blackboard', 'marker', 'explain'], example: 'Ms. Lan smiles and explains the grammar rule clearly on the whiteboard.', exampleVi: 'Cô Lan mỉm cười và giải thích rõ quy tắc ngữ pháp trên bảng trắng.', tip: 'Giới từ chuẩn: write / explain something ON the whiteboard.', day: 'Ngày 2', art: 'sch_tools' },
  { id: 'sv32', topic: 'school', term: 'dictionary', type: 'keyword', pos: 'n', ipa: '/ˈdɪk.ʃən.ər.i/', vi: 'từ điển', field: 'sch_tools', related: ['digital dictionary', 'look up a word'], example: 'Online platforms allow students to use digital dictionaries with one click.', exampleVi: 'Nền tảng trực tuyến cho phép học sinh dùng từ điển số chỉ với một cú nhấp.', tip: 'Cụm động từ đi kèm: look up a word in a dictionary (tra từ trong từ điển).', day: 'Ngày 7', art: 'sch_tools' },
  { id: 'sv33', topic: 'school', term: 'student ID card', type: 'keyword', pos: 'n', ipa: '/ˈstjuː.dənt ˌaɪˈdiː kɑːd/', vi: 'thẻ học sinh / sinh viên', field: 'sch_tools', related: ['library card', 'show', 'present'], example: 'To borrow a book, students must show their student ID card.', exampleVi: 'Để mượn sách, học sinh phải xuất trình thẻ học sinh.', tip: 'Đáp án kinh điển của bài Summary Completion Ngày 3 (present their student ID ___ -> card).', day: 'Ngày 3', art: 'sch_tools' },
  { id: 'sv34', topic: 'school', term: 'flashcard', type: 'keyword', pos: 'n', ipa: '/ˈflæʃ.kɑːd/', vi: 'thẻ học từ vựng (flashcard)', field: 'sch_tools', related: ['vocabulary', 'memorize', 'revise'], example: 'For English vocabulary, I use small flashcards before going to bed.', exampleVi: 'Với từ vựng tiếng Anh, tôi dùng các thẻ từ nhỏ trước khi đi ngủ.', tip: 'Phương pháp ôn từ vựng chủ động (Active Recall) hiệu quả nhất cho IELTS.', day: 'Ngày 5', art: 'sch_tools' },
  { id: 'sv35', topic: 'school', term: 'worksheet', type: 'keyword', pos: 'n', ipa: '/ˈwɜːk.ʃiːt/', vi: 'phiếu bài tập', field: 'sch_tools', related: ['complete a worksheet', 'handout', 'field trip'], example: 'Because we had a worksheet to complete, I took detailed notes.', exampleVi: 'Vì có một phiếu bài tập cần hoàn thành nên tôi đã ghi chép rất chi tiết.', tip: 'Collocation chuẩn: complete / fill in a worksheet.', day: 'Ngày 6', art: 'sch_tools' },
  { id: 'sv36', topic: 'school', term: 'reflection report', type: 'keyword', pos: 'n', ipa: '/rɪˈflek.ʃən rɪˈpɔːt/', vi: 'bài thu hoạch sau chuyến đi', field: 'sch_tools', related: ['write a report', 'field trip', 'assignment'], example: 'On Monday, each student had to write a short reflection report.', exampleVi: 'Vào thứ Hai, mỗi học sinh phải viết một bài thu hoạch ngắn.', tip: 'Đáp án câu hỏi Short-Answer Ngày 6: write a short reflection report.', day: 'Ngày 6', art: 'sch_tools' },
  { id: 'sv37', topic: 'school', term: 'artifact', type: 'keyword', pos: 'n', ipa: '/ˈɑː.tɪ.fækt/', vi: 'hiện vật lịch sử', field: 'sch_tools', related: ['ancient tools', 'History Museum', 'historical objects'], example: 'I listened carefully and took notes about the dates and artifacts.', exampleVi: 'Tôi lắng nghe kỹ và ghi chú về các mốc thời gian cùng hiện vật lịch sử.', tip: 'Anh-Anh cũng viết là "artefact". Paraphrase: real historical objects.', day: 'Ngày 6', art: 'sch_tools' },
  { id: 'sv38', topic: 'school', term: 'blended learning', type: 'keyword', pos: 'n', ipa: '/ˌblen.dɪd ˈlɜː.nɪŋ/', vi: 'học tập kết hợp (trực tuyến + trên lớp)', field: 'sch_tools', related: ['online classes', 'traditional classrooms', 'flexibility'], example: 'A mix of both methods—called blended learning—is the smartest solution.', exampleVi: 'Sự kết hợp cả hai phương pháp—gọi là học kết hợp—là giải pháp thông minh nhất.', tip: 'Thuật ngữ vàng cho IELTS Writing & Speaking chủ đề Education!', day: 'Ngày 7', art: 'sch_tools' },

  // --- NHÓM 4: HOẠT ĐỘNG DẠY & HỌC (sch_actions) ---
  { id: 'sv39', topic: 'school', term: 'attend', type: 'keyword', pos: 'v', ipa: '/əˈtend/', vi: 'tham dự (lớp học, buổi học)', field: 'sch_actions', related: ['attend a lesson', 'attendance (n)', 'go to class'], example: 'Students can attend a lesson from home using a laptop.', exampleVi: 'Học sinh có thể tham dự buổi học từ nhà bằng máy tính xách tay.', tip: 'Bẫy giới từ cực lớn: attend + thẳng tân ngữ (attend a class / attend school), KHÔNG có "to" hay "at" ngay sau attend!', day: 'Ngày 7', art: 'sch_actions' },
  { id: 'sv40', topic: 'school', term: 'revise', type: 'keyword', pos: 'v', ipa: '/rɪˈvaɪz/', vi: 'ôn tập, ôn bài', field: 'sch_actions', related: ['review (v)', 'revision (n)', 'revise for an exam'], example: 'I always revise for my tests at least two weeks in advance.', exampleVi: 'Tôi luôn ôn tập cho các bài kiểm tra trước ít nhất hai tuần.', tip: 'Đi với giới từ FOR: revise FOR an exam (= review). Danh từ là revision.', day: 'Ngày 5', art: 'sch_actions' },
  { id: 'sv41', topic: 'school', term: 'memorize', type: 'keyword', pos: 'v', ipa: '/ˈmem.ə.raɪz/', vi: 'ghi nhớ, học thuộc lòng', field: 'sch_actions', related: ['memory (n)', 'remember (v)', 'flashcard'], example: 'Using flashcards helps me memorize new English collocations faster.', exampleVi: 'Dùng thẻ từ giúp tôi ghi nhớ các cụm từ tiếng Anh mới nhanh hơn.', tip: 'Gia đình từ: memory (trí nhớ) -> memorize (học thuộc). Anh-Anh cũng viết "memorise".', day: 'Tổng hợp', art: 'sch_actions' },
  { id: 'sv42', topic: 'school', term: 'explain', type: 'keyword', pos: 'v', ipa: '/ɪkˈspleɪn/', vi: 'giải thích', field: 'sch_actions', related: ['explanation (n)', 'clearly (adv)', 'teacher'], example: 'She smiles and explains the rule clearly on the whiteboard.', exampleVi: 'Cô mỉm cười và giải thích rõ ràng quy tắc trên bảng trắng.', tip: 'Danh từ là explanation (bỏ chữ i trước n: ex-pla-na-tion!). Cấu trúc: explain sth TO sb.', day: 'Ngày 2', art: 'sch_actions' },
  { id: 'sv43', topic: 'school', term: 'concentrate', type: 'keyword', pos: 'v', ipa: '/ˈkɒn.sən.treɪt/', vi: 'tập trung', field: 'sch_actions', related: ['focus on', 'pay attention to', 'get distracted'], example: 'A quiet library helps students concentrate on their reading.', exampleVi: 'Một thư viện yên tĩnh giúp học sinh tập trung vào bài đọc.', tip: 'Giới từ bắt buộc: concentrate ON = focus ON (+ N / V-ing).', day: 'Tổng hợp', art: 'sch_actions' },
  { id: 'sv44', topic: 'school', term: 'borrow', type: 'keyword', pos: 'v', ipa: '/ˈbɒr.əʊ/', vi: 'mượn (sách, đồ dùng)', field: 'sch_actions', related: ['borrow from', 'return (v)', 'lend (v)'], example: 'Each student can borrow up to three books at a time.', exampleVi: 'Mỗi học sinh có thể mượn tối đa ba cuốn sách một lần.', tip: 'Phân biệt: borrow sth FROM sb (mượn từ ai) >< lend sth TO sb (cho ai mượn).', day: 'Ngày 3', art: 'sch_actions' },
  { id: 'sv45', topic: 'school', term: 'return', type: 'keyword', pos: 'v', ipa: '/rɪˈtɜːn/', vi: 'trả lại (sách) / quay trở về', field: 'sch_actions', related: ['bring back', 'give back', 'borrow'], example: 'If someone returns a book late, they have to pay a small fine.', exampleVi: 'Nếu ai đó trả sách muộn, họ phải nộp một khoản phạt nhỏ.', tip: 'Paraphrase IELTS Ngày 3: return a book = bring a book back.', day: 'Ngày 3 & 6', art: 'sch_actions' },
  { id: 'sv46', topic: 'school', term: 'participate', type: 'keyword', pos: 'v', ipa: '/pɑːˈtɪs.ɪ.peɪt/', vi: 'tham gia', field: 'sch_actions', related: ['take part in', 'join (v)', 'club activities'], example: 'Many students participate in volunteer activities on Sunday mornings.', exampleVi: 'Nhiều học sinh tham gia hoạt động tình nguyện vào sáng Chủ nhật.', tip: 'Luôn đi kèm giới từ IN: participate IN = take part IN (= join + thẳng tân ngữ).', day: 'Ngày 4', art: 'sch_actions' },
  { id: 'sv47', topic: 'school', term: 'submit', type: 'keyword', pos: 'v', ipa: '/səbˈmɪt/', vi: 'nộp bài (bài tập, báo cáo)', field: 'sch_actions', related: ['hand in', 'assignment', 'deadline'], example: 'Please submit your reflection report before the deadline.', exampleVi: 'Vui lòng nộp bài thu hoạch của bạn trước hạn chót.', tip: 'Paraphrase kinh điển trong IELTS: submit = hand in.', day: 'Tổng hợp', art: 'sch_actions' },
  { id: 'sv48', topic: 'school', term: 'discuss', type: 'keyword', pos: 'v', ipa: '/dɪˈskʌs/', vi: 'thảo luận', field: 'sch_actions', related: ['discussion (n)', 'class discussion', 'talk about'], example: 'We often discuss everyday topics in small groups.', exampleVi: 'Chúng tôi thường thảo luận các chủ đề hằng ngày theo nhóm nhỏ.', tip: 'Bẫy kinh điển: KHÔNG dùng "discuss about"! Viết thẳng: discuss a topic (= talk about a topic).', day: 'Ngày 2 & 7', art: 'sch_actions' },
  { id: 'sv49', topic: 'school', term: 'depart', type: 'keyword', pos: 'v', ipa: '/dɪˈpɑːt/', vi: 'khởi hành, xuất phát', field: 'sch_actions', related: ['leave (v)', 'departure (n)', 'arrive'], example: 'Ms. Thu checked the attendance list, and two large buses departed at 7:30 a.m.', exampleVi: 'Cô Thu điểm danh xong và hai chiếc xe buýt lớn khởi hành lúc 7:30 sáng.', tip: 'Paraphrase IELTS Ngày 6: What time did the buses leave? -> leave = depart.', day: 'Ngày 6', art: 'sch_actions' },

  // --- NHÓM 5: THI CỬ & ĐÁNH GIÁ (sch_exams) ---
  { id: 'sv50', topic: 'school', term: 'exam', type: 'keyword', pos: 'n', ipa: '/ɪɡˈzæm/', vi: 'kỳ thi, bài thi chính thức', field: 'sch_exams', related: ['test', 'final exams', 'take an exam', 'pass'], example: 'May is the busiest month because final exams are coming.', exampleVi: 'Tháng Năm là tháng bận rộn nhất vì kỳ thi cuối kỳ đang tới.', tip: 'Đi với động từ TAKE / SIT an exam (đi thi), KHÔNG dùng "do/make an exam"!', day: 'Ngày 5', art: 'sch_exams' },
  { id: 'sv51', topic: 'school', term: 'grade', type: 'keyword', pos: 'n', ipa: '/ɡreɪd/', vi: 'điểm số, hạng điểm', field: 'sch_exams', related: ['mark', 'score', 'get good grades'], example: 'I am confident that I will pass all my exams with good grades.', exampleVi: 'Tôi tự tin mình sẽ đỗ tất cả các kỳ thi với điểm số tốt.', tip: 'Đồng nghĩa: grade (Anh-Mỹ, VD: A, B) / mark (điểm bài làm, VD: high marks) / score (điểm bài test).', day: 'Ngày 2 & 5', art: 'sch_exams' },
  { id: 'sv52', topic: 'school', term: 'result', type: 'keyword', pos: 'n', ipa: '/rɪˈzʌlt/', vi: 'kết quả (thi cử, học tập)', field: 'sch_exams', related: ['exam results', 'outcome', 'score'], example: 'Students can check their final exam results online next Friday.', exampleVi: 'Học sinh có thể tra cứu kết quả thi cuối kỳ trực tuyến vào thứ Sáu tới.', tip: 'Cụm từ nối nhân quả: as a result (kết quả là = therefore).', day: 'Tổng hợp', art: 'sch_exams' },
  { id: 'sv53', topic: 'school', term: 'pass', type: 'keyword', pos: 'v', ipa: '/pɑːs/', vi: 'thi đỗ, vượt qua kỳ thi', field: 'sch_exams', related: ['pass an exam', 'fail (antonym)', 'succeed'], example: 'If you follow your study plan, you will pass the exam easily.', exampleVi: 'Nếu làm theo kế hoạch học tập, bạn sẽ dễ dàng thi đỗ.', tip: 'Trái nghĩa trực tiếp với "fail" (thi trượt). Không có giới từ sau pass (pass the exam).', day: 'Ngày 5', art: 'sch_exams' },
  { id: 'sv54', topic: 'school', term: 'fail', type: 'keyword', pos: 'v', ipa: '/feɪl/', vi: 'thi trượt, thất bại', field: 'sch_exams', related: ['fail an exam', 'pass (antonym)'], example: 'Students who do not revise carefully may fail the final test.', exampleVi: 'Những học sinh không ôn tập kỹ có thể bị trượt bài thi cuối kỳ.', tip: 'Cấu trúc mở rộng: fail TO + V nguyên mẫu (không làm được việc gì).', day: 'Ngày 5', art: 'sch_exams' },
  { id: 'sv55', topic: 'school', term: 'certificate', type: 'keyword', pos: 'n', ipa: '/səˈtɪf.ɪ.kət/', vi: 'chứng chỉ, giấy khen', field: 'sch_exams', related: ['prize', 'award', 'degree'], example: 'Top players in the chess competition receive a certificate and a small prize.', exampleVi: 'Những kỳ thủ đứng đầu giải cờ vua nhận được giấy khen và một phần quà nhỏ.', tip: 'Từ cực kỳ hay thi điền từ trong IELTS Listening! Chú ý âm cuối đọc nhẹ là /-kət/ (không đọc /-keɪt/).', day: 'Tổng hợp', art: 'sch_exams' },
  { id: 'sv56', topic: 'school', term: 'deadline', type: 'keyword', pos: 'n', ipa: '/ˈded.laɪn/', vi: 'hạn chót nộp bài', field: 'sch_exams', related: ['due date', 'submit', 'on time'], example: 'Don\'t wait until the deadline to start your group project.', exampleVi: 'Đừng đợi đến sát hạn chót mới bắt đầu làm dự án nhóm.', tip: 'Collocation ăn điểm: meet a deadline (kịp hạn chót) >< miss a deadline (trễ hạn).', day: 'Tổng hợp', art: 'sch_exams' },
  { id: 'sv57', topic: 'school', term: 'fine', type: 'keyword', pos: 'n', ipa: '/faɪn/', vi: 'tiền phạt', field: 'sch_exams', related: ['pay a fine', 'late return', 'fee'], example: 'If someone returns a book late, they must pay a small fine of 2,000 VND per day.', exampleVi: 'Nếu ai trả sách trễ hạn, họ phải nộp khoản phạt nhỏ 2.000 đồng mỗi ngày.', tip: 'Đừng chỉ nhớ "fine = khỏe"! Danh từ "a fine" trong thư viện/giao thông nghĩa là "tiền phạt" (pay a fine).', day: 'Ngày 3', art: 'sch_exams' },
  { id: 'sv58', topic: 'school', term: 'competition', type: 'keyword', pos: 'n', ipa: '/ˌkɒm.pəˈtɪʃ.ən/', vi: 'cuộc thi, giải đấu', field: 'sch_exams', related: ['hold a competition', 'contest', 'prize'], example: 'Every December, the school holds a friendly chess competition.', exampleVi: 'Mỗi tháng Mười Hai, nhà trường tổ chức một giải đấu cờ vua giao hữu.', tip: 'Động từ đi kèm: hold / organize a competition (tổ chức cuộc thi); enter a competition (tham dự cuộc thi).', day: 'Ngày 4', art: 'sch_exams' },
  { id: 'sv59', topic: 'school', term: 'feedback', type: 'keyword', pos: 'n', ipa: '/ˈfiːd.bæk/', vi: 'nhận xét, phản hồi của giáo viên', field: 'sch_exams', related: ['give immediate feedback', 'comment'], example: 'Teachers can easily notice who looks confused and give immediate feedback.', exampleVi: 'Giáo viên dễ dàng nhận ra ai đang bối rối và đưa ra phản hồi ngay lập tức.', tip: 'Danh từ KHÔNG đếm được: KHÔNG thêm "s" (không có "feedbacks"), không dùng "a feedback"!', day: 'Ngày 7', art: 'sch_exams' },

  // --- NHÓM 6: TÍNH CHẤT & TRẠNG THÁI HỌC ĐƯỜNG (sch_qualities) ---
  { id: 'sv60', topic: 'school', term: 'strict', type: 'keyword', pos: 'adj', ipa: '/strɪkt/', vi: 'nghiêm khắc, khắt khe', field: 'sch_qualities', related: ['rules', 'sense of humor', 'patient'], example: 'Although Mr. Hung looks quite strict at first, he has a great sense of humor.', exampleVi: 'Mặc dù thoạt nhìn thầy Hùng khá nghiêm khắc, thầy lại rất có khiếu hài hước.', tip: 'Cụm hay dùng: strict teacher (giáo viên nghiêm khắc) / strict rules (nội quy nghiêm ngặt).', day: 'Ngày 2', art: 'sch_qualities' },
  { id: 'sv61', topic: 'school', term: 'patient', type: 'keyword', pos: 'adj', ipa: '/ˈpeɪ.ʃənt/', vi: 'kiên nhẫn', field: 'sch_qualities', related: ['be patient with', 'calm', 'supportive'], example: 'Good teachers are always patient with young learners.', exampleVi: 'Giáo viên giỏi luôn kiên nhẫn với những học sinh nhỏ tuổi.', tip: 'Luôn đi kèm giới từ WITH: be patient WITH someone. Danh từ là patience (sự kiên nhẫn).', day: 'Ngày 2', art: 'sch_qualities' },
  { id: 'sv62', topic: 'school', term: 'quiet', type: 'keyword', pos: 'adj', ipa: '/ˈkwaɪ.ət/', vi: 'yên tĩnh', field: 'sch_qualities', related: ['keep quiet', 'peaceful', 'noisy (antonym)'], example: 'Many students come to the library because it is clean, cool, and very quiet.', exampleVi: 'Nhiều học sinh đến thư viện vì nơi này sạch sẽ, mát mẻ và rất yên tĩnh.', tip: 'Chú ý phân biệt chính tả cực dễ nhầm: quiet (/ˈkwaɪ.ət/ - yên tĩnh) vs quite (/kwaɪt/ - khá là)!', day: 'Ngày 3', art: 'sch_qualities' },
  { id: 'sv63', topic: 'school', term: 'crowded', type: 'keyword', pos: 'adj', ipa: '/ˈkraʊ.dɪd/', vi: 'đông đúc, chật kín', field: 'sch_qualities', related: ['busy', 'canteen', 'quiet (antonym)'], example: 'The school canteen gets very crowded during the morning break.', exampleVi: 'Căng-tin trường trở nên rất đông đúc vào giờ giải lao buổi sáng.', tip: 'Đi với giới từ WITH: crowded WITH students.', day: 'Tổng hợp', art: 'sch_qualities' },
  { id: 'sv64', topic: 'school', term: 'flexible', type: 'keyword', pos: 'adj', ipa: '/ˈflek.sə.bəl/', vi: 'linh hoạt', field: 'sch_qualities', related: ['flexibility (n)', 'more flexible than', 'online classes'], example: 'Online learning is more flexible than traditional classroom study.', exampleVi: 'Học trực tuyến linh hoạt hơn so với việc học trên lớp truyền thống.', tip: 'Danh từ là flexibility (đáp án Summary Completion Ngày 7). Tính từ dài nên so sánh hơn dùng MORE flexible.', day: 'Ngày 7', art: 'sch_qualities' },
  { id: 'sv65', topic: 'school', term: 'stressful', type: 'keyword', pos: 'adj', ipa: '/ˈstres.fəl/', vi: 'gây căng thẳng, áp lực', field: 'sch_qualities', related: ['stressed (adj)', 'reduce stress', 'exam week'], example: 'School trips help students relax after stressful study weeks.', exampleVi: 'Các chuyến dã ngoại giúp học sinh thư giãn sau những tuần học căng thẳng.', tip: 'Phân biệt: stressful dùng cho SỰ VIỆC (a stressful week); còn stressed dùng cho CẢM XÚC NGƯỜI (I feel stressed).', day: 'Ngày 5 & 6', art: 'sch_qualities' },
  { id: 'sv66', topic: 'school', term: 'enjoyable', type: 'keyword', pos: 'adj', ipa: '/ɪnˈdʒɔɪ.ə.bəl/', vi: 'thú vị, vui vẻ', field: 'sch_qualities', related: ['fun', 'pleasant', 'enjoy (v)'], example: 'The weather was sunny and cool, which made the afternoon very enjoyable.', exampleVi: 'Thời tiết nắng ấm và mát mẻ khiến buổi chiều vô cùng thú vị.', tip: 'Từ nâng cấp điểm rất tốt thay cho "fun" trong IELTS Writing & Speaking.', day: 'Ngày 6 & 7', art: 'sch_qualities' },
  { id: 'sv67', topic: 'school', term: 'supportive', type: 'keyword', pos: 'adj', ipa: '/səˈpɔː.tɪv/', vi: 'luôn hỗ trợ, tận tình khích lệ', field: 'sch_qualities', related: ['support (v/n)', 'helpful', 'willing to help'], example: 'Having supportive teachers makes school life much better.', exampleVi: 'Có những thầy cô luôn tận tình nâng đỡ giúp việc đi học tuyệt vời hơn nhiều.', tip: 'Tính từ cực hay để miêu tả giáo viên hoặc bạn bè trong IELTS Speaking Part 1.', day: 'Ngày 2', art: 'sch_qualities' },
  { id: 'sv68', topic: 'school', term: 'confident', type: 'keyword', pos: 'adj', ipa: '/ˈkɒn.fɪ.dənt/', vi: 'tự tin', field: 'sch_qualities', related: ['confidence (n)', 'shy (antonym)'], example: 'I feel much more confident when I speak in front of the class.', exampleVi: 'Tôi cảm thấy tự tin hơn nhiều khi nói trước lớp.', tip: 'Trái nghĩa ngữ cảnh: shy (nhút nhát). Cấu trúc: confident THAT + mệnh đề.', day: 'Ngày 2 & 5', art: 'sch_qualities' },
  { id: 'sv69', topic: 'school', term: 'distracting', type: 'keyword', pos: 'adj', ipa: '/dɪˈstræk.tɪŋ/', vi: 'gây xao nhãng, làm mất tập trung', field: 'sch_qualities', related: ['get distracted', 'distraction (n)', 'focus'], example: 'Looking at social media during a short break is so distracting.', exampleVi: 'Xem mạng xã hội trong giờ nghỉ ngắn gây xao nhãng đến mức khó quay lại học.', tip: 'Gia đình từ: distraction (sự xao nhãng) -> distracting (gây xao nhãng) -> get distracted (bị mất tập trung).', day: 'Ngày 5', art: 'sch_qualities' },
  { id: 'sv70', topic: 'school', term: 'flexibility', type: 'keyword', pos: 'n', ipa: '/ˌflek.səˈbɪl.ə.ti/', vi: 'sự linh hoạt', field: 'sch_qualities', related: ['flexible (adj)', 'online classes', 'at one\'s own pace'], example: 'Online classes offer great flexibility for busy students.', exampleVi: 'Các lớp học trực tuyến mang lại sự linh hoạt lớn cho học sinh bận rộn.', tip: 'Collocation chuẩn IELTS: offer / provide great flexibility.', day: 'Ngày 7', art: 'sch_qualities' },

  // =========================================================================
  // 65 COLLOCATIONS & CỤM GIỚI TỪ TRỌNG TÂM 7 NGÀY (type: 'collocation')
  // =========================================================================
  // --- NGÀY 1 ---
  { id: 'sc01', topic: 'school', term: 'put on a school uniform', type: 'collocation', pos: 'Collocation', ipa: '/pʊt ɒn ə skuːl ˈjuː.nɪ.fɔːm/', vi: 'mặc đồng phục trường', field: 'sch_tools', related: ['wear a uniform', 'formal uniform'], example: 'Every morning, I brush my teeth and put on my school uniform.', exampleVi: 'Mỗi sáng, tôi đánh răng và mặc đồng phục trường.', tip: 'Phân biệt: "put on" chỉ hành động mặc vào; "wear" chỉ trạng thái đang mặc trên người.', day: 'Ngày 1', art: 'sch_tools' },
  { id: 'sc02', topic: 'school', term: 'arrive at school', type: 'collocation', pos: 'Collocation', ipa: '/əˈraɪv æt skuːl/', vi: 'đến trường', field: 'sch_places', related: ['reach school', 'get to school'], example: 'I usually arrive at school at 6:50 a.m., before the first bell rings.', exampleVi: 'Tôi thường đến trường lúc 6:50 sáng, trước khi tiếng chuông đầu tiên vang lên.', tip: 'BẪY GIỚI TỪ SỐ 1: Dùng arrive AT school (= reach school), TUYỆT ĐỐI KHÔNG viết "arrive to school"!', day: 'Ngày 1', art: 'sch_places' },
  { id: 'sc03', topic: 'school', term: 'pay attention to', type: 'collocation', pos: 'Collocation', ipa: '/peɪ əˈten.ʃən tuː/', vi: 'chú ý tới (bài giảng, giáo viên)', field: 'sch_actions', related: ['focus on', 'concentrate on', 'listen carefully'], example: 'Students must pay attention to the teacher during the lesson.', exampleVi: 'Học sinh phải chú ý nghe giáo viên trong suốt tiết học.', tip: 'Động từ luôn là PAY và giới từ luôn là TO: pay attention TO (+ N / V-ing).', day: 'Ngày 1', art: 'sch_actions' },
  { id: 'sc04', topic: 'school', term: 'take notes', type: 'collocation', pos: 'Collocation', ipa: '/teɪk nəʊts/', vi: 'ghi chép bài', field: 'sch_actions', related: ['write notes', 'notebook', 'detailed notes'], example: 'Please take notes carefully while you listen to the lecture.', exampleVi: 'Hãy ghi chép bài cẩn thận trong khi bạn nghe giảng.', tip: 'Dùng động từ TAKE (take notes / take detailed notes), nhớ "notes" thường ở số nhiều!', day: 'Ngày 1 & 6', art: 'sch_actions' },
  { id: 'sc05', topic: 'school', term: 'do homework', type: 'collocation', pos: 'Collocation', ipa: '/duː ˈhəʊm.wɜːk/', vi: 'làm bài tập về nhà', field: 'sch_actions', related: ['assignment', 'prepare for lessons'], example: 'After dinner, I always do my homework before watching TV.', exampleVi: 'Sau bữa tối, tôi luôn làm bài tập về nhà trước khi xem TV.', tip: 'Bẫy kinh điển: Dùng DO homework, TUYỆT ĐỐI KHÔNG dùng "make homework"! Và homework không có "s".', day: 'Ngày 1', art: 'sch_actions' },
  { id: 'sc06', topic: 'school', term: 'prepare for', type: 'collocation', pos: 'Collocation', ipa: '/prɪˈpeə fɔːr/', vi: 'chuẩn bị cho (bài học, kỳ thi)', field: 'sch_actions', related: ['exam preparation', 'revise for', 'get ready for'], example: 'Every evening, I prepare for the next day\'s lessons.', exampleVi: 'Mỗi buổi tối, tôi chuẩn bị bài cho các tiết học ngày hôm sau.', tip: 'Luôn đi kèm giới từ FOR: prepare FOR lessons / prepare FOR final exams.', day: 'Ngày 1 & 5', art: 'sch_actions' },
  { id: 'sc07', topic: 'school', term: 'break time', type: 'collocation', pos: 'Collocation', ipa: '/breɪk taɪm/', vi: 'giờ ra chơi, giờ giải lao', field: 'sch_places', related: ['short break', 'canteen', 'period'], example: 'Between the second and third periods, there is a twenty-minute break time.', exampleVi: 'Giữa tiết hai và tiết ba có giờ ra chơi kéo dài hai mươi phút.', tip: 'Chú ý "twenty-minute" có gạch nối đứng trước danh từ thì chữ "minute" KHÔNG có "s"!', day: 'Ngày 1 & 3', art: 'sch_places' },
  { id: 'sc08', topic: 'school', term: 'daily routine', type: 'collocation', pos: 'Collocation', ipa: '/ˌdeɪ.li ruːˈtiːn/', vi: 'lịch sinh hoạt hằng ngày', field: 'sch_tools', related: ['healthy routine', 'timetable', 'habit'], example: 'My daily routine is quite busy, but it keeps me organized.', exampleVi: 'Lịch sinh hoạt hằng ngày của tôi khá bận rộn nhưng giúp tôi ngăn nắp.', tip: 'Ở Ngày 7 còn có cụm: build a healthy routine (xây dựng nếp sinh hoạt lành mạnh).', day: 'Ngày 1 & 7', art: 'sch_tools' },
  { id: 'sc09', topic: 'school', term: 'pack a schoolbag', type: 'collocation', pos: 'Collocation', ipa: '/pæk ə ˈskuːl.bæɡ/', vi: 'soạn sách vở vào cặp', field: 'sch_tools', related: ['backpack', 'textbook', 'before going to bed'], example: 'I always pack my schoolbag before going to bed at 10:30 p.m.', exampleVi: 'Tôi luôn soạn cặp sách trước khi đi ngủ lúc 10:30 tối.', tip: 'Đáp án câu 7 Ngày 1: packs his schoolbag.', day: 'Ngày 1', art: 'sch_tools' },

  // --- NGÀY 2 ---
  { id: 'sc10', topic: 'school', term: 'be interested in', type: 'collocation', pos: 'Collocation', ipa: '/biː ˈɪn.trəs.tɪd ɪn/', vi: 'quan tâm, yêu thích điều gì', field: 'sch_qualities', related: ['enjoy', 'be fond of', 'foreign languages'], example: 'I am really interested in learning foreign languages.', exampleVi: 'Tôi thực sự yêu thích việc học ngoại ngữ.', tip: 'Nhớ đủ 3 thành phần: TO BE (am/is/are) + interested + IN + Danh từ / V-ing!', day: 'Ngày 2', art: 'sch_qualities' },
  { id: 'sc11', topic: 'school', term: 'be good at', type: 'collocation', pos: 'Collocation', ipa: '/biː ɡʊd æt/', vi: 'giỏi về môn học / kỹ năng gì', field: 'sch_qualities', related: ['solving problems', 'subject'], example: 'Nam is very good at solving difficult Maths problems.', exampleVi: 'Nam rất giỏi giải các bài Toán khó.', tip: 'Giới từ đi với good/bad là AT: be good AT / not very good AT (+ N / V-ing).', day: 'Ngày 2', art: 'sch_qualities' },
  { id: 'sc12', topic: 'school', term: 'be patient with', type: 'collocation', pos: 'Collocation', ipa: '/biː ˈpeɪ.ʃənt wɪð/', vi: 'kiên nhẫn với ai', field: 'sch_qualities', related: ['stay calm', 'beginner', 'teacher'], example: 'Ms. Lan is always very patient with beginners in her class.', exampleVi: 'Cô Lan luôn rất kiên nhẫn với những học sinh mới bắt đầu trong lớp.', tip: 'Đi với người dùng giới từ WITH: patient WITH beginners / young learners.', day: 'Ngày 2', art: 'sch_qualities' },
  { id: 'sc13', topic: 'school', term: 'be proud of', type: 'collocation', pos: 'Collocation', ipa: '/biː praʊd ɒv/', vi: 'tự hào về điều gì / ai', field: 'sch_qualities', related: ['high marks', 'hard work'], example: 'We got a high mark, and our teacher was very proud of our hard work.', exampleVi: 'Nhóm tôi đạt điểm cao và cô giáo rất tự hào về sự nỗ lực của cả nhóm.', tip: 'Giới từ cố định là OF: be proud OF (+ N / V-ing).', day: 'Ngày 2', art: 'sch_qualities' },
  { id: 'sc14', topic: 'school', term: 'make a mistake', type: 'collocation', pos: 'Collocation', ipa: '/meɪk ə mɪˈsteɪk/', vi: 'mắc lỗi (phát âm, ngữ pháp)', field: 'sch_actions', related: ['pronunciation', 'grammar'], example: 'Don\'t worry when you make a mistake in speaking English.', exampleVi: 'Đừng lo lắng khi bạn mắc lỗi lúc nói tiếng Anh.', tip: 'Bẫy cặp MAKE vs DO: Dùng MAKE a mistake (KHÔNG dùng "do a mistake"), nhưng DO homework!', day: 'Ngày 2', art: 'sch_actions' },
  { id: 'sc15', topic: 'school', term: 'work in groups', type: 'collocation', pos: 'Collocation', ipa: '/wɜːk ɪn ɡruːps/', vi: 'làm việc nhóm', field: 'sch_actions', related: ['do a group project', 'class discussion', 'teamwork'], example: 'I enjoy working in groups during English speaking activities.', exampleVi: 'Tôi thích làm việc nhóm trong các hoạt động luyện nói tiếng Anh.', tip: 'Sau động từ "enjoy" bắt buộc dùng V-ing: enjoy working in groups.', day: 'Ngày 2', art: 'sch_actions' },
  { id: 'sc16', topic: 'school', term: 'do a group project', type: 'collocation', pos: 'Collocation', ipa: '/duː ə ɡruːp ˈprɒdʒ.ekt/', vi: 'làm dự án nhóm', field: 'sch_actions', related: ['work in groups', 'colorful poster', 'present'], example: 'Last month, we did a group project about environmental protection.', exampleVi: 'Tháng trước, chúng tôi làm một dự án nhóm về bảo vệ môi trường.', tip: 'Đi với project / research / homework ta dùng động từ DO (do a project).', day: 'Ngày 2', art: 'sch_actions' },
  { id: 'sc17', topic: 'school', term: 'spend extra time', type: 'collocation', pos: 'Collocation', ipa: '/spend ˈek.strə taɪm/', vi: 'dành thêm thời gian (làm gì)', field: 'sch_actions', related: ['practice exercises', 'revise'], example: 'I have to spend extra time practicing Maths exercises at home.', exampleVi: 'Tôi phải dành thêm thời gian luyện bài tập Toán ở nhà.', tip: 'Công thức vàng: spend + thời gian + V-ing (spend extra time practicing, KHÔNG dùng "to practice")!', day: 'Ngày 2', art: 'sch_actions' },
  { id: 'sc18', topic: 'school', term: 'sense of humor', type: 'collocation', pos: 'Collocation', ipa: '/sens ɒv ˈhjuː.mər/', vi: 'khiếu hài hước', field: 'sch_qualities', related: ['funny', 'strict', 'teacher'], example: 'Mr. Hung looks strict at first, but he has a great sense of humor.', exampleVi: 'Thầy Hùng thoạt nhìn nghiêm khắc nhưng lại có khiếu hài hước tuyệt vời.', tip: 'Collocation cực tự nhiên cho IELTS Speaking khi tả người: have a great sense of humor.', day: 'Ngày 2', art: 'sch_qualities' },

  // --- NGÀY 3 ---
  { id: 'sc19', topic: 'school', term: 'borrow a book', type: 'collocation', pos: 'Collocation', ipa: '/ˈbɒr.əʊ ə bʊk/', vi: 'mượn sách', field: 'sch_actions', related: ['return a book', 'librarian', 'student ID card'], example: 'Students can borrow up to three books from the library at a time.', exampleVi: 'Học sinh có thể mượn tối đa ba cuốn sách từ thư viện mỗi lần.', tip: 'Giới từ: borrow a book FROM the library.', day: 'Ngày 3', art: 'sch_actions' },
  { id: 'sc20', topic: 'school', term: 'pay a fine', type: 'collocation', pos: 'Collocation', ipa: '/peɪ ə faɪn/', vi: 'nộp tiền phạt', field: 'sch_exams', related: ['return a book late', 'due date'], example: 'If you return a book after the due date, you have to pay a small fine.', exampleVi: 'Nếu trả sách sau ngày hẹn, bạn phải nộp một khoản tiền phạt nhỏ.', tip: 'Đi với động từ PAY: pay a fine.', day: 'Ngày 3', art: 'sch_exams' },
  { id: 'sc21', topic: 'school', term: 'follow the rules', type: 'collocation', pos: 'Collocation', ipa: '/ˈfɒl.əʊ ðə ruːlz/', vi: 'tuân theo nội quy', field: 'sch_actions', related: ['library rules', 'obey', 'break the rules'], example: 'There are several important library rules that everyone must follow.', exampleVi: 'Có một số nội quy thư viện quan trọng mà mọi người đều phải tuân theo.', tip: 'Trái nghĩa là "break the rules" (vi phạm nội quy).', day: 'Ngày 3', art: 'sch_actions' },
  { id: 'sc22', topic: 'school', term: 'keep quiet', type: 'collocation', pos: 'Collocation', ipa: '/kiːp ˈkwaɪ.ət/', vi: 'giữ trật tự, giữ im lặng', field: 'sch_actions', related: ['silent mode', 'library rules'], example: 'First, students must keep quiet inside the reading room.', exampleVi: 'Đầu tiên, học sinh phải giữ im lặng bên trong phòng đọc.', tip: 'Sau động từ "keep" là tính từ: keep quiet / keep calm.', day: 'Ngày 3', art: 'sch_actions' },
  { id: 'sc23', topic: 'school', term: 'turn to silent mode', type: 'collocation', pos: 'Collocation', ipa: '/tɜːn tuː ˈsaɪ.lənt məʊd/', vi: 'chuyển điện thoại sang chế độ im lặng', field: 'sch_tools', related: ['mobile phone', 'keep quiet'], example: 'Please turn your mobile phone to silent mode inside the library.', exampleVi: 'Vui lòng chuyển điện thoại sang chế độ im lặng khi ở trong thư viện.', tip: 'Giới từ là TO: turn your phone TO silent mode.', day: 'Ngày 3', art: 'sch_tools' },
  { id: 'sc24', topic: 'school', term: 'search for information', type: 'collocation', pos: 'Collocation', ipa: '/sɜːtʃ fɔːr ˌɪn.fəˈmeɪ.ʃən/', vi: 'tìm kiếm thông tin', field: 'sch_actions', related: ['school project', 'computer room', 'learning resources'], example: 'Students use the free computers to search for information.', exampleVi: 'Học sinh dùng máy tính miễn phí để tìm kiếm thông tin.', tip: 'Luôn có FOR sau search khi mang nghĩa tìm kiếm cái gì! Và "information" KHÔNG đếm được (không có "s").', day: 'Ngày 3', art: 'sch_actions' },
  { id: 'sc25', topic: 'school', term: 'focus on', type: 'collocation', pos: 'Collocation', ipa: '/ˈfəʊ.kəs ɒn/', vi: 'tập trung vào', field: 'sch_actions', related: ['concentrate on', 'pay attention to', 'without distractions'], example: 'The library is the best place to focus on studying without distractions.', exampleVi: 'Thư viện là nơi tốt nhất để tập trung vào việc học mà không bị xao nhãng.', tip: 'Sau giới từ ON nếu có động từ thì phải chia V-ing: focus ON studying.', day: 'Ngày 3', art: 'sch_actions' },

  // --- NGÀY 4 ---
  { id: 'sc26', topic: 'school', term: 'sign up for', type: 'collocation', pos: 'Collocation', ipa: '/saɪn ʌp fɔːr/', vi: 'đăng ký tham gia (câu lạc bộ, khóa học)', field: 'sch_actions', related: ['register for', 'join a club', 'semester'], example: 'Students can sign up for up to two clubs each semester.', exampleVi: 'Học sinh có thể đăng ký tối đa hai câu lạc bộ mỗi học kỳ.', tip: 'Cụm động từ cực hay gặp trong IELTS Listening Part 1: sign up FOR a club / course (= register for).', day: 'Ngày 4', art: 'sch_actions' },
  { id: 'sc27', topic: 'school', term: 'take part in', type: 'collocation', pos: 'Collocation', ipa: '/teɪk pɑːt ɪn/', vi: 'tham gia vào hoạt động', field: 'sch_actions', related: ['participate in', 'join', 'volunteer'], example: 'On Sunday mornings, members take part in useful community activities.', exampleVi: 'Sáng Chủ nhật, các thành viên tham gia các hoạt động cộng đồng bổ ích.', tip: '3 cách nói tương đương: take part IN = participate IN = join (không có in).', day: 'Ngày 4', art: 'sch_actions' },
  { id: 'sc28', topic: 'school', term: 'make new friends', type: 'collocation', pos: 'Collocation', ipa: '/meɪk njuː frendz/', vi: 'kết bạn mới', field: 'sch_people', related: ['international friends', 'social skills'], example: 'Joining a school club is a great way to make new friends.', exampleVi: 'Tham gia câu lạc bộ ở trường là cách tuyệt vời để kết bạn mới.', tip: 'Dùng động từ MAKE: make friends / make new friends (nhớ friends số nhiều).', day: 'Ngày 4', art: 'sch_people' },
  { id: 'sc29', topic: 'school', term: 'make a decision', type: 'collocation', pos: 'Collocation', ipa: '/meɪk ə dɪˈsɪʒ.ən/', vi: 'đưa ra quyết định', field: 'sch_actions', related: ['decide (v)', 'think carefully'], example: 'Playing chess helps students think carefully before making a decision.', exampleVi: 'Chơi cờ vua giúp học sinh suy nghĩ kỹ trước khi đưa ra quyết định.', tip: 'Luôn dùng MAKE a decision (KHÔNG dùng "do a decision"). Sau giới từ "before" dùng V-ing.', day: 'Ngày 4', art: 'sch_actions' },
  { id: 'sc30', topic: 'school', term: 'manage one\'s time well', type: 'collocation', pos: 'Collocation', ipa: '/ˈmæn.ɪdʒ wʌnz taɪm wel/', vi: 'quản lý thời gian tốt', field: 'sch_actions', related: ['time management', 'study plan', 'schedule'], example: 'Taking part in clubs takes energy, so students need to manage their time well.', exampleVi: 'Tham gia câu lạc bộ tốn năng lượng, vì vậy học sinh cần quản lý thời gian tốt.', tip: 'Danh từ ghép tương ứng: good time management.', day: 'Ngày 4 & 5', art: 'sch_actions' },
  { id: 'sc31', topic: 'school', term: 'hold a competition', type: 'collocation', pos: 'Collocation', ipa: '/həʊld ə ˌkɒm.pəˈtɪʃ.ən/', vi: 'tổ chức một cuộc thi', field: 'sch_exams', related: ['organize an event', 'chess competition', 'prize'], example: 'Every December, our school holds a friendly chess competition.', exampleVi: 'Mỗi tháng Mười Hai, trường tôi tổ chức một cuộc thi cờ vua giao hữu.', tip: 'Động từ HOLD ở đây nghĩa là "tổ chức" (= organize), quá khứ bất quy tắc: hold -> held.', day: 'Ngày 4', art: 'sch_exams' },
  { id: 'sc32', topic: 'school', term: 'take photos', type: 'collocation', pos: 'Collocation', ipa: '/teɪk ˈfəʊ.təʊz/', vi: 'chụp ảnh', field: 'sch_actions', related: ['Photography Club', 'photo exhibition'], example: 'Members take photos around the city using their smartphones.', exampleVi: 'Các thành viên chụp ảnh quanh thành phố bằng điện thoại thông minh.', tip: 'Dùng động từ TAKE: take a photo / take group photos.', day: 'Ngày 4 & 6', art: 'sch_actions' },

  // --- NGÀY 5 ---
  { id: 'sc33', topic: 'school', term: 'take an exam', type: 'collocation', pos: 'Collocation', ipa: '/teɪk ən ɪɡˈzæm/', vi: 'tham dự kỳ thi, đi thi', field: 'sch_exams', related: ['sit an exam', 'pass an exam', 'final exams'], example: 'Next week, my class is going to take five important exams.', exampleVi: 'Tuần tới, lớp tôi sẽ tham dự năm bài thi quan trọng.', tip: 'Học sinh đi thi dùng TAKE an exam; giáo viên ra đề/cho thi mới dùng GIVE an exam!', day: 'Ngày 5', art: 'sch_exams' },
  { id: 'sc34', topic: 'school', term: 'pass an exam', type: 'collocation', pos: 'Collocation', ipa: '/pɑːs ən ɪɡˈzæm/', vi: 'thi đỗ kỳ thi', field: 'sch_exams', related: ['get good grades', 'fail an exam'], example: 'With good preparation, I am confident that I will pass all my exams.', exampleVi: 'Với sự chuẩn bị kỹ, tôi tự tin rằng mình sẽ thi đỗ tất cả các môn.', tip: 'Ngược lại là "fail an exam" (thi trượt).', day: 'Ngày 5', art: 'sch_exams' },
  { id: 'sc35', topic: 'school', term: 'create a study plan', type: 'collocation', pos: 'Collocation', ipa: '/kriˈeɪt ə ˈstʌd.i plæn/', vi: 'lập kế hoạch học tập', field: 'sch_tools', related: ['revision timetable', 'exam preparation'], example: 'Having a clear study plan makes exam preparation much more effective.', exampleVi: 'Có một kế hoạch học tập rõ ràng giúp việc ôn thi hiệu quả hơn nhiều.', tip: 'Có thể dùng: make / create / follow a study plan.', day: 'Ngày 5', art: 'sch_tools' },
  { id: 'sc36', topic: 'school', term: 'practice past exam papers', type: 'collocation', pos: 'Collocation', ipa: '/ˈpræk.tɪs pɑːst ɪɡˈzæm ˈpeɪ.pəz/', vi: 'luyện giải đề thi các năm trước', field: 'sch_exams', related: ['do old tests', 'question types', 'manage time'], example: 'I highlight key information and practice past exam papers.', exampleVi: 'Tôi tô sáng thông tin chính và luyện giải đề thi các năm trước.', tip: 'Paraphrase IELTS Ngày 5: practice past exam papers = do old tests!', day: 'Ngày 5', art: 'sch_exams' },
  { id: 'sc37', topic: 'school', term: 'stay away from', type: 'collocation', pos: 'Collocation', ipa: '/steɪ əˈweɪ frɒm/', vi: 'tránh xa khỏi (điện thoại, xao nhãng)', field: 'sch_actions', related: ['social media', 'distracting', 'study break'], example: 'During my ten-minute break, I stretch my arms and stay away from my phone.', exampleVi: 'Trong 10 phút nghỉ giải lao, tôi vươn vai và tránh xa điện thoại.', tip: 'Giới từ bắt buộc là FROM: stay away FROM your phone.', day: 'Ngày 5', art: 'sch_actions' },
  { id: 'sc38', topic: 'school', term: 'ask someone for help', type: 'collocation', pos: 'Collocation', ipa: '/ɑːsk ˈsʌm.wʌn fɔː help/', vi: 'nhờ ai đó giúp đỡ', field: 'sch_people', related: ['solve together', 'classmate', 'supportive'], example: 'When I find a difficult Maths problem, I ask my classmate Tuan for help.', exampleVi: 'Khi gặp bài Toán khó, tôi nhờ bạn cùng lớp là Tuấn giúp đỡ.', tip: 'Giới từ chỉ mục đích xin trợ giúp là FOR: ask my teacher / classmate FOR help.', day: 'Ngày 5', art: 'sch_people' },
  { id: 'sc39', topic: 'school', term: 'get enough sleep', type: 'collocation', pos: 'Collocation', ipa: '/ɡet ɪˈnʌf sliːp/', vi: 'ngủ đủ giấc', field: 'sch_qualities', related: ['healthy breakfast', 'remember information'], example: 'I believe that getting enough sleep is much more important than staying up late.', exampleVi: 'Tôi tin rằng ngủ đủ giấc quan trọng hơn nhiều so với việc thức khuya.', tip: 'Vị trí của "enough": đứng TRƯỚC danh từ (enough sleep) nhưng đứng SAU tính từ (old enough).', day: 'Ngày 5', art: 'sch_qualities' },

  // --- NGÀY 6 ---
  { id: 'sc40', topic: 'school', term: 'go on a school field trip', type: 'collocation', pos: 'Collocation', ipa: '/ɡəʊ ɒn ə skuːl fiːld trɪp/', vi: 'đi tham quan thực tế cùng trường', field: 'sch_places', related: ['History Museum', 'learn outside the classroom'], example: 'Last Friday, my class went on an exciting school field trip.', exampleVi: 'Thứ Sáu tuần trước, lớp tôi đã có chuyến đi thực tế vô cùng hào hứng.', tip: 'Giới từ cố định đi với trip: go ON a field trip (quá khứ: went on).', day: 'Ngày 6', art: 'sch_places' },
  { id: 'sc41', topic: 'school', term: 'check the attendance list', type: 'collocation', pos: 'Collocation', ipa: '/tʃek ði əˈten.dəns lɪst/', vi: 'điểm danh sĩ số', field: 'sch_actions', related: ['attend', 'school gate', 'depart'], example: 'Ms. Thu checked the attendance list before the buses departed.', exampleVi: 'Cô Thu kiểm tra danh sách điểm danh trước khi xe buýt khởi hành.', tip: 'Gia đình từ: attend (tham dự) -> attendance list (danh sách điểm danh).', day: 'Ngày 6', art: 'sch_actions' },
  { id: 'sc42', topic: 'school', term: 'complete a worksheet', type: 'collocation', pos: 'Collocation', ipa: '/kəmˈpliːt ə ˈwɜːk.ʃiːt/', vi: 'hoàn thành phiếu bài tập', field: 'sch_tools', related: ['take detailed notes', 'reflection report'], example: 'Students had to complete a worksheet during the museum visit.', exampleVi: 'Học sinh phải hoàn thành một phiếu bài tập trong chuyến thăm bảo tàng.', tip: 'Đồng nghĩa: fill out / finish a worksheet.', day: 'Ngày 6', art: 'sch_tools' },
  { id: 'sc43', topic: 'school', term: 'learn outside the classroom', type: 'collocation', pos: 'Collocation', ipa: '/lɜːn ˌaʊtˈsaɪd ðə ˈklɑːs.ruːm/', vi: 'học tập thực tế ngoài lớp học', field: 'sch_places', related: ['field trip', 'real historical objects'], example: 'School trips are a wonderful way to learn outside the classroom.', exampleVi: 'Các chuyến dã ngoại trường học là cách tuyệt vời để học tập bên ngoài lớp học.', tip: 'Ý tưởng rất hay cho IELTS Writing Task 2 chủ đề phương pháp giáo dục!', day: 'Ngày 6', art: 'sch_places' },
  { id: 'sc44', topic: 'school', term: 'look forward to', type: 'collocation', pos: 'Collocation', ipa: '/lʊk ˈfɔː.wəd tuː/', vi: 'mong chờ, háo hức đón đợi', field: 'sch_qualities', related: ['next trip', 'excited about'], example: 'I am already looking forward to our next school trip in the spring!', exampleVi: 'Tôi đã rất mong chờ chuyến dã ngoại tiếp theo của trường vào mùa xuân!', tip: 'BẪY NGỮ PHÁP KINH ĐIỂN: Chữ "to" ở đây là GIỚI TỪ -> theo sau là Danh từ hoặc V-ING (look forward to visiting), KHÔNG dùng V nguyên mẫu!', day: 'Ngày 6', art: 'sch_qualities' },

  // --- NGÀY 7 ---
  { id: 'sc45', topic: 'school', term: 'attend a lesson', type: 'collocation', pos: 'Collocation', ipa: '/əˈtend ə ˈles.ən/', vi: 'tham dự một tiết học / buổi học', field: 'sch_actions', related: ['online class', 'save travel time'], example: 'Students can attend a lesson from home using a laptop or a tablet.', exampleVi: 'Học sinh có thể tham dự buổi học ngay tại nhà bằng laptop hoặc máy tính bảng.', tip: 'Nhớ: attend a lesson (không có giới từ ở giữa).', day: 'Ngày 7', art: 'sch_actions' },
  { id: 'sc46', topic: 'school', term: 'access learning resources', type: 'collocation', pos: 'Collocation', ipa: '/ˈæk.ses ˈlɜː.nɪŋ rɪˈzɔː.sɪz/', vi: 'truy cập tài nguyên học tập', field: 'sch_tools', related: ['online platform', 'digital dictionary', 'practice quizzes'], example: 'Online platforms allow students to access learning resources with one click.', exampleVi: 'Nền tảng trực tuyến cho phép học sinh truy cập tài nguyên học tập chỉ với một cú nhấp.', tip: 'Khi "access" là động từ: access resources (KHÔNG dùng "access to resources")! Chỉ danh từ mới có "to" (have access to).', day: 'Ngày 7', art: 'sch_tools' },
  { id: 'sc47', topic: 'school', term: 'face-to-face interaction', type: 'collocation', pos: 'Collocation', ipa: '/ˌfeɪs.təˈfeɪs ˌɪn.təˈræk.ʃən/', vi: 'sự tương tác trực tiếp mặt đối mặt', field: 'sch_people', related: ['in person', 'traditional classrooms', 'social skills'], example: 'Traditional classrooms provide strong face-to-face interaction.', exampleVi: 'Lớp học truyền thống mang lại sự tương tác trực tiếp mạnh mẽ.', tip: 'Đồng nghĩa trạng ngữ: in person (trực tiếp ngoài đời).', day: 'Ngày 7', art: 'sch_people' },
  { id: 'sc48', topic: 'school', term: 'give immediate feedback', type: 'collocation', pos: 'Collocation', ipa: '/ɡɪv ɪˈmiː.di.ət ˈfiːd.bæk/', vi: 'đưa ra phản hồi / nhận xét ngay lập tức', field: 'sch_exams', related: ['teacher', 'notice who looks confused'], example: 'In a real classroom, teachers can give immediate feedback to students.', exampleVi: 'Trong lớp học thực tế, giáo viên có thể đưa ra phản hồi ngay lập tức cho học sinh.', tip: 'Động từ chuẩn đi với feedback là GIVE / PROVIDE feedback (nhận phản hồi là receive feedback).', day: 'Ngày 7', art: 'sch_exams' },
  { id: 'sc49', topic: 'school', term: 'develop social skills', type: 'collocation', pos: 'Collocation', ipa: '/dɪˈvel.əp ˈsəʊ.ʃəl skɪlz/', vi: 'phát triển kỹ năng xã hội', field: 'sch_qualities', related: ['teamwork', 'make new friends', 'face-to-face'], example: 'Going to school every day helps students develop important social skills.', exampleVi: 'Đến trường mỗi ngày giúp học sinh phát triển các kỹ năng xã hội quan trọng.', tip: 'Đáp án câu 7 Summary Completion Ngày 7: develop social skills.', day: 'Ngày 7', art: 'sch_qualities' },
  { id: 'sc50', topic: 'school', term: 'at one\'s own pace', type: 'collocation', pos: 'Collocation', ipa: '/æt wʌnz əʊn peɪs/', vi: 'theo tốc độ học riêng của bản thân', field: 'sch_qualities', related: ['watch the recording again', 'flexibility'], example: 'Students can watch the recorded lesson again at their own pace.', exampleVi: 'Học sinh có thể xem lại bài giảng đã ghi hình theo tốc độ riêng của mình.', tip: 'Giới từ bắt buộc là AT: study AT your own pace.', day: 'Ngày 7', art: 'sch_qualities' },
  { id: 'sc51', topic: 'school', term: 'get distracted', type: 'collocation', pos: 'Collocation', ipa: '/ɡet dɪˈstræk.tɪd/', vi: 'bị xao nhãng, mất tập trung', field: 'sch_qualities', related: ['lose focus', 'messages', 'noisy'], example: 'It is much easier to get distracted at home by messages or games.', exampleVi: 'Học ở nhà dễ bị mất tập trung hơn nhiều bởi tin nhắn hoặc trò chơi.', tip: 'Paraphrase IELTS Ngày 7: get distracted = lose focus. Đi với giới từ BY (get distracted BY games).', day: 'Ngày 7', art: 'sch_qualities' },
  { id: 'sc52', topic: 'school', term: 'weak internet connection', type: 'collocation', pos: 'Collocation', ipa: '/wiːk ˈɪn.tə.net kəˈnek.ʃən/', vi: 'đường truyền mạng yếu', field: 'sch_tools', related: ['poor internet connection', 'online classes'], example: 'A weak internet connection can suddenly stop an online lesson.', exampleVi: 'Đường truyền mạng yếu có thể đột ngột làm gián đoạn buổi học trực tuyến.', tip: 'Paraphrase IELTS Ngày 7: weak internet connection = poor internet connection.', day: 'Ngày 7', art: 'sch_tools' },
  { id: 'sc53', topic: 'school', term: 'save travel time', type: 'collocation', pos: 'Collocation', ipa: '/seɪv ˈtræv.əl taɪm/', vi: 'tiết kiệm thời gian đi lại', field: 'sch_actions', related: ['heavy traffic', 'attend from home'], example: 'Studying online helps students save travel time in heavy traffic.', exampleVi: 'Học trực tuyến giúp học sinh tiết kiệm thời gian di chuyển trong cảnh kẹt xe.', tip: 'Lợi ích số 1 của Online Learning trong cả IELTS Reading & Writing.', day: 'Ngày 7', art: 'sch_actions' },
  { id: 'sc54', topic: 'school', term: 'in person', type: 'collocation', pos: 'Collocation', ipa: '/ɪn ˈpɜː.sən/', vi: 'trực tiếp ngoài đời (không qua mạng)', field: 'sch_people', related: ['face-to-face', 'online (antonym)'], example: 'Doing science experiments is much more enjoyable in person.', exampleVi: 'Làm thí nghiệm khoa học trực tiếp trên lớp thú vị hơn nhiều.', tip: 'Trái nghĩa trực tiếp với "online" trong chủ đề giáo dục.', day: 'Ngày 7', art: 'sch_people' },
  { id: 'sc55', topic: 'school', term: 'hand in an assignment', type: 'collocation', pos: 'Collocation', ipa: '/hænd ɪn ən əˈsaɪn.mənt/', vi: 'nộp bài tập cho giáo viên', field: 'sch_actions', related: ['submit', 'deadline', 'on time'], example: 'Remember to hand in your assignment before 4:00 p.m. on Friday.', exampleVi: 'Hãy nhớ nộp bài tập trước 4 giờ chiều thứ Sáu nhé.', tip: 'Paraphrase: hand in = submit.', day: 'Tổng hợp', art: 'sch_actions' },
  { id: 'sc56', topic: 'school', term: 'environmental protection', type: 'collocation', pos: 'Collocation', ipa: '/ɪnˌvaɪ.rənˈmen.təl prəˈtek.ʃən/', vi: 'bảo vệ môi trường', field: 'sch_tools', related: ['Geography', 'group project', 'colorful poster'], example: 'Last month, we did a Geography group project about environmental protection.', exampleVi: 'Tháng trước, chúng tôi làm dự án nhóm môn Địa lý về bảo vệ môi trường.', tip: 'Đáp án câu 7 Short-Answer Ngày 2 (NO MORE THAN THREE WORDS -> environmental protection).', day: 'Ngày 2', art: 'sch_tools' },
  { id: 'sc57', topic: 'school', term: 'on the second floor', type: 'collocation', pos: 'Collocation', ipa: '/ɒn ðə ˈsek.ənd flɔːr/', vi: 'ở trên tầng hai', field: 'sch_places', related: ['main building', 'library', 'located'], example: 'The school library is located on the second floor of the main building.', exampleVi: 'Thư viện trường nằm ở tầng hai của tòa nhà chính.', tip: 'Nói về tầng lầu LUÔN dùng giới từ ON + the + số thứ tự (on the first / second floor).', day: 'Ngày 3', art: 'sch_places' },
  { id: 'sc58', topic: 'school', term: 'learn about', type: 'collocation', pos: 'Collocation', ipa: '/lɜːn əˈbaʊt/', vi: 'tìm hiểu, học về (chủ đề gì)', field: 'sch_actions', related: ['discover', 'Geography', 'History Museum'], example: 'In Geography, we learn about different countries, rivers, and climates.', exampleVi: 'Trong môn Địa lý, chúng tôi tìm hiểu về các quốc gia, dòng sông và khí hậu khác nhau.', tip: 'Đi với chủ đề kiến thức dùng giới từ ABOUT: learn ABOUT ancient tools.', day: 'Ngày 2 & 6', art: 'sch_actions' },
  { id: 'sc59', topic: 'school', term: 'picnic lunch', type: 'collocation', pos: 'Collocation', ipa: '/ˈpɪk.nɪk lʌntʃ/', vi: 'bữa trưa dã ngoại ngoài trời', field: 'sch_places', related: ['Botanical Gardens', 'under the trees', 'homemade sandwiches'], example: 'We traveled to the Botanical Gardens to have a picnic lunch under the tall trees.', exampleVi: 'Chúng tôi đến Vườn Thực vật để ăn trưa dã ngoại dưới những tán cây cao.', tip: 'Đi với động từ HAVE: have a picnic lunch.', day: 'Ngày 6', art: 'sch_places' },
  { id: 'sc60', topic: 'school', term: 'at the exam room', type: 'collocation', pos: 'Collocation', ipa: '/æt ði ɪɡˈzæm ruːm/', vi: 'tại phòng thi', field: 'sch_exams', related: ['arrive early', 'fifteen minutes early', 'invigilator'], example: 'I always eat a healthy breakfast and arrive at the exam room fifteen minutes early.', exampleVi: 'Tôi luôn ăn sáng đầy đủ và có mặt tại phòng thi sớm 15 phút.', tip: 'Nhớ cấu trúc: arrive AT the exam room.', day: 'Ngày 5', art: 'sch_exams' },
  { id: 'sc61', topic: 'school', term: 'last forty-five minutes', type: 'collocation', pos: 'Collocation', ipa: '/lɑːst ˈfɔː.ti faɪv ˈmɪn.ɪts/', vi: 'kéo dài 45 phút', field: 'sch_tools', related: ['period', 'be 45 minutes long'], example: 'We have five periods each morning, and each period lasts forty-five minutes.', exampleVi: 'Mỗi sáng chúng tôi có 5 tiết, và mỗi tiết kéo dài 45 phút.', tip: 'Động từ "last" = kéo dài bao lâu. Chủ ngữ số ít "each period" nên thêm -s -> lasts!', day: 'Ngày 1', art: 'sch_tools' },
  { id: 'sc62', topic: 'school', term: 'twice a week', type: 'collocation', pos: 'Collocation', ipa: '/twaɪs ə wiːk/', vi: 'hai lần một tuần', field: 'sch_tools', related: ['every Tuesday and Thursday', 'frequency'], example: 'The Chess Club meets twice a week in the school library.', exampleVi: 'Câu lạc bộ Cờ vua họp hai lần một tuần tại thư viện trường.', tip: 'Paraphrase kinh điển IELTS Reading & Listening: "every Tuesday and Thursday" = "twice a week"!', day: 'Ngày 4', art: 'sch_tools' },
  { id: 'sc63', topic: 'school', term: 'before going to bed', type: 'collocation', pos: 'Collocation', ipa: '/bɪˈfɔː ˈɡəʊ.ɪŋ tuː bed/', vi: 'trước khi đi ngủ', field: 'sch_actions', related: ['before sleeping', 'pack a schoolbag', 'flashcards'], example: 'I test myself with small English flashcards before going to bed.', exampleVi: 'Tôi tự kiểm tra bằng các thẻ từ tiếng Anh nhỏ trước khi đi ngủ.', tip: 'Paraphrase IELTS Ngày 5: before going to bed = before sleeping.', day: 'Ngày 1 & 5', art: 'sch_actions' },
  { id: 'sc64', topic: 'school', term: 'willing to help', type: 'collocation', pos: 'Collocation', ipa: '/ˈwɪl.ɪŋ tuː help/', vi: 'sẵn lòng giúp đỡ', field: 'sch_qualities', related: ['supportive', 'helpful', 'teacher'], example: 'Luckily, my Maths teacher, Mr. Hung, is always willing to help.', exampleVi: 'May mắn là thầy Hùng dạy Toán luôn sẵn lòng giúp đỡ học sinh.', tip: 'Cấu trúc: be willing TO + V nguyên mẫu (sẵn lòng làm gì).', day: 'Ngày 2', art: 'sch_qualities' },
  { id: 'sc65', topic: 'school', term: 'photo exhibition', type: 'collocation', pos: 'Collocation', ipa: '/ˈfəʊ.təʊ ˌek.sɪˈbɪʃ.ən/', vi: 'triển lãm nhiếp ảnh', field: 'sch_places', related: ['Photography Club', 'school hall'], example: 'At the end of the term, the Photography Club organizes a small photo exhibition.', exampleVi: 'Cuối học kỳ, CLB Nhiếp ảnh tổ chức một buổi triển lãm ảnh nhỏ.', tip: 'Đáp án câu 6 Sentence Completion Ngày 4: photo exhibition.', day: 'Ngày 4', art: 'sch_places' }
];

/* ==========================================================================
   22 CẶP ĐỒNG NGHĨA / PARAPHRASE IELTS (CHO GAME & KHO TỪ)
   ========================================================================== */
window.SCHOOL_PARAPHRASES = [
  { id: 'sp01', topic: 'school', source: 'arrive at school', target: 'reach school', vi: 'đến trường', day: 'Ngày 1', note: 'Trong IELTS Reading câu 2 Ngày 1, "arrive at his school" được đổi thành "reaches his school".' },
  { id: 'sp02', topic: 'school', source: 'last 45 minutes', target: 'be 45 minutes long', vi: 'kéo dài 45 phút', day: 'Ngày 1', note: 'Bài viết "each period lasts forty-five minutes", câu hỏi đổi thành "is ___ long".' },
  { id: 'sp03', topic: 'school', source: 'international friends', target: 'friends from other countries', vi: 'bạn bè quốc tế', day: 'Ngày 2', note: 'Cặp đổi từ xuất hiện trong câu trắc nghiệm số 1 Ngày 2.' },
  { id: 'sp04', topic: 'school', source: 'never gets angry', target: 'stays calm', vi: 'giữ bình tĩnh, không nổi giận', day: 'Ngày 2', note: 'Cô Lan không bao giờ nổi giận khi học sinh mắc lỗi = giữ bình tĩnh (stays calm).' },
  { id: 'sp05', topic: 'school', source: 'return a book', target: 'bring a book back', vi: 'trả sách lại thư viện', day: 'Ngày 3', note: 'Trong Summary Completion Ngày 3, "returns a book late" đổi thành "bring a book back after the due date".' },
  { id: 'sp06', topic: 'school', source: 'show their ID card', target: 'present their ID card', vi: 'xuất trình thẻ học sinh', day: 'Ngày 3', note: 'Động từ học thuật "present" = "show" (xuất trình).' },
  { id: 'sp07', topic: 'school', source: 'cannot / must not', target: 'are not allowed to', vi: 'không được phép làm gì', day: 'Ngày 3', note: '"cannot play video games" trái ngược với "are allowed to play video games" (FALSE).' },
  { id: 'sp08', topic: 'school', source: 'every Tuesday and Thursday', target: 'twice a week', vi: 'hai lần một tuần', day: 'Ngày 4', note: 'CLB Cờ vua họp thứ Ba & thứ Năm = họp 2 lần/tuần (twice a week).' },
  { id: 'sp09', topic: 'school', source: 'on Sunday mornings', target: 'on weekends', vi: 'vào dịp cuối tuần', day: 'Ngày 4', note: 'CLB Tình nguyện hoạt động sáng Chủ nhật = vào cuối tuần (on weekends).' },
  { id: 'sp10', topic: 'school', source: 'take part in', target: 'participate in', vi: 'tham gia vào', day: 'Ngày 4', note: 'Cả hai cụm đều mang nghĩa tham gia và luôn đi kèm giới từ IN.' },
  { id: 'sp11', topic: 'school', source: 'past exam papers', target: 'old tests', vi: 'đề thi các năm cũ', day: 'Ngày 5', note: 'Trong đoạn văn Ngày 5, tác giả dùng song song "practice past exam papers" và "Doing old tests".' },
  { id: 'sp12', topic: 'school', source: 'before going to bed', target: 'before sleeping', vi: 'trước khi đi ngủ', day: 'Ngày 5', note: 'Đáp án câu 5B Ngày 5 đổi "before going to bed" thành "before sleeping".' },
  { id: 'sp13', topic: 'school', source: 'departed at 7:30 a.m.', target: 'left at 7:30 a.m.', vi: 'khởi hành lúc 7:30 sáng', day: 'Ngày 6', note: 'Câu hỏi "What time did the buses leave?" khớp với "two large buses departed at 7:30 a.m."' },
  { id: 'sp14', topic: 'school', source: 'exploring the History Museum', target: 'discovering the past', vi: 'khám phá lịch sử / quá khứ', day: 'Ngày 6', note: 'Tiêu đề đoạn B Ngày 6: "Discovering the past with a guide".' },
  { id: 'sp15', topic: 'school', source: 'get distracted', target: 'lose focus', vi: 'bị xao nhãng, mất tập trung', day: 'Ngày 7', note: 'Summary Ngày 7 đổi "get distracted at home" thành "easily lose focus".' },
  { id: 'sp16', topic: 'school', source: 'blended learning', target: 'a mix of both methods', vi: 'học tập kết hợp trực tuyến & trên lớp', day: 'Ngày 7', note: 'Kết hợp cả học online lẫn học truyền thống = blended learning.' },
  { id: 'sp17', topic: 'school', source: 'headteacher', target: 'principal', vi: 'hiệu trưởng', day: 'Tổng hợp', note: 'Hai từ đồng nghĩa chỉ người đứng đầu trường học (Anh-Anh vs Anh-Mỹ).' },
  { id: 'sp18', topic: 'school', source: 'exam invigilator', target: 'exam supervisor', vi: 'giám thị coi thi', day: 'Tổng hợp', note: 'Người giám sát phòng thi trong các kỳ thi chính thức.' },
  { id: 'sp19', topic: 'school', source: 'submit an assignment', target: 'hand in homework', vi: 'nộp bài tập', day: 'Tổng hợp', note: 'Cặp động từ trang trọng (submit) và thông dụng (hand in).' },
  { id: 'sp20', topic: 'school', source: 'revise for a test', target: 'review for an exam', vi: 'ôn tập cho bài kiểm tra', day: 'Ngày 5', note: 'Anh-Anh chuộng "revise", Anh-Mỹ chuộng "review".' },
  { id: 'sp21', topic: 'school', source: 'weak internet connection', target: 'poor internet connection', vi: 'kết nối mạng yếu / kém', day: 'Ngày 7', note: 'Câu 6 Summary Ngày 7 đổi "a weak internet connection" thành "a poor internet connection".' },
  { id: 'sp22', topic: 'school', source: 'sign up for a club', target: 'register for a club', vi: 'đăng ký câu lạc bộ', day: 'Ngày 4', note: 'Rất hay gặp trong biểu mẫu đăng ký của IELTS Listening Part 1.' }
];

/* ==========================================================================
   20 THỬ THÁCH GHÉP CỤM TỪ & ĐẶT CÂU (GAME 4: SENTENCE BUILDER)
   ========================================================================== */
window.SCHOOL_SENTENCE_BUILDERS = [
  { id: 'sb01', topic: 'school', day: 'Ngày 1', tag: 'Giới từ arrive at', vi: 'Tôi thường đến trường lúc 6 giờ 50 sáng.', words: ['I', 'usually', 'arrive', 'at', 'school', 'at', '6:50 a.m.'], tip: 'Nhớ dùng "arrive at school" (không dùng arrive to) và "at + giờ cụ thể".' },
  { id: 'sb02', topic: 'school', day: 'Ngày 1', tag: 'Collocation pay attention', vi: 'Học sinh phải chú ý nghe giáo viên giảng bài.', words: ['Students', 'must', 'pay', 'attention', 'to', 'the', 'teacher.'], tip: 'Cụm cố định: pay attention to + tân ngữ.' },
  { id: 'sb03', topic: 'school', day: 'Ngày 1', tag: 'Collocation do homework', vi: 'Sau bữa tối, tôi làm bài tập về nhà và chuẩn bị bài mới.', words: ['After dinner,', 'I', 'do my homework', 'and', 'prepare', 'for', 'lessons.'], tip: 'Dùng "do homework" và "prepare for lessons".' },
  { id: 'sb04', topic: 'school', day: 'Ngày 2', tag: 'Adj + Giới từ + V-ing', vi: 'Tôi thực sự yêu thích việc học ngoại ngữ.', words: ['I', 'am', 'really', 'interested', 'in', 'learning', 'foreign languages.'], tip: 'Đừng quên động từ to be "am" và sau giới từ "in" dùng V-ing (learning)!' },
  { id: 'sb05', topic: 'school', day: 'Ngày 2', tag: 'Patient with & Make a mistake', vi: 'Cô Lan rất kiên nhẫn khi tôi mắc lỗi phát âm.', words: ['Ms. Lan', 'is', 'patient with me', 'when', 'I', 'make', 'a mistake.'], tip: 'patient WITH + người; MAKE a mistake.' },
  { id: 'sb06', topic: 'school', day: 'Ngày 2', tag: 'Spend + time + V-ing', vi: 'Tôi phải dành thêm thời gian luyện bài tập Toán ở nhà.', words: ['I', 'have to', 'spend', 'extra time', 'practicing', 'Maths', 'at home.'], tip: 'Cấu trúc: spend + thời gian + V-ing (practicing).' },
  { id: 'sb07', topic: 'school', day: 'Ngày 3', tag: 'Vị trí tầng lầu', vi: 'Thư viện trường nằm ở tầng hai của tòa nhà chính.', words: ['The school library', 'is located', 'on', 'the second floor', 'of', 'the main building.'], tip: 'Tầng lầu luôn đi với giới từ ON: on the second floor.' },
  { id: 'sb08', topic: 'school', day: 'Ngày 3', tag: 'Nội quy must not', vi: 'Học sinh không được phép mang đồ ăn vào phòng đọc.', words: ['Students', 'must not', 'bring', 'food or drinks', 'into', 'the reading room.'], tip: 'must not (mustn\'t) + V nguyên mẫu chỉ điều bị cấm theo nội quy.' },
  { id: 'sb09', topic: 'school', day: 'Ngày 3', tag: 'Search for information', vi: 'Chúng tôi dùng máy tính để tìm kiếm thông tin cho dự án.', words: ['We', 'use', 'computers', 'to', 'search', 'for', 'information.'], tip: 'Nhớ giới từ FOR sau search: search for information.' },
  { id: 'sb10', topic: 'school', day: 'Ngày 4', tag: 'Sign up for', vi: 'Học sinh có thể đăng ký tối đa hai câu lạc bộ mỗi kỳ.', words: ['Students', 'can', 'sign up', 'for', 'up to', 'two clubs', 'each semester.'], tip: 'sign up FOR = đăng ký tham gia.' },
  { id: 'sb11', topic: 'school', day: 'Ngày 4', tag: 'V-ing làm chủ ngữ', vi: 'Chơi cờ vua giúp học sinh cải thiện trí nhớ.', words: ['Playing chess', 'helps', 'students', 'improve', 'their', 'memory.'], tip: 'Danh động từ "Playing chess" làm chủ ngữ nên động từ chính chia số ít "helps".' },
  { id: 'sb12', topic: 'school', day: 'Ngày 4', tag: 'Cấu trúc agree that', vi: 'Hầu hết học sinh đồng ý rằng hoạt động câu lạc bộ rất bổ ích.', words: ['Most students', 'agree', 'that', 'club activities', 'are', 'very useful.'], tip: 'Sau động từ "agree / say / believe" dùng "that" (rằng), không dùng "so"!' },
  { id: 'sb13', topic: 'school', day: 'Ngày 5', tag: 'Be going to + take exams', vi: 'Tuần tới, lớp tôi sẽ tham dự năm kỳ thi quan trọng.', words: ['Next week,', 'my class', 'is going to', 'take', 'five', 'important exams.'], tip: 'Lịch thi đã có sẵn dùng "is going to + take exams".' },
  { id: 'sb14', topic: 'school', day: 'Ngày 5', tag: 'Cấu trúc so ... that', vi: 'Mạng xã hội gây xao nhãng đến mức khó quay lại học bài.', words: ['Social media', 'is', 'so', 'distracting', 'that', 'it is hard', 'to study.'], tip: 'Cấu trúc: so + tính từ (distracting) + that + mệnh đề.' },
  { id: 'sb15', topic: 'school', day: 'Ngày 5', tag: 'Câu điều kiện loại 1', vi: 'Nếu bạn ngủ đủ giấc, não bạn sẽ ghi nhớ bài tốt hơn.', words: ['If', 'you', 'sleep enough,', 'your brain', 'will remember', 'lessons', 'better.'], tip: 'Câu điều kiện loại 1: Vế If chia Hiện tại đơn (sleep), vế chính dùng will + V.' },
  { id: 'sb16', topic: 'school', day: 'Ngày 6', tag: 'Quá khứ đơn go on a field trip', vi: 'Thứ Sáu tuần trước, lớp tôi đã đi tham quan Bảo tàng Lịch sử.', words: ['Last Friday,', 'my class', 'went', 'on', 'a field trip', 'to', 'the History Museum.'], tip: 'Quá khứ của "go on a field trip" là "went on a field trip".' },
  { id: 'sb17', topic: 'school', day: 'Ngày 6', tag: 'Bẫy look forward to', vi: 'Tôi đang rất mong chờ chuyến dã ngoại tiếp theo vào mùa xuân.', words: ['I', 'am', 'looking', 'forward', 'to', 'our next trip', 'in the spring.'], tip: 'look forward TO + Danh từ / V-ing.' },
  { id: 'sb18', topic: 'school', day: 'Ngày 7', tag: 'Allow sb to V', vi: 'Nền tảng trực tuyến cho phép học sinh truy cập tài nguyên học tập.', words: ['Online platforms', 'allow', 'students', 'to access', 'learning', 'resources.'], tip: 'Cấu trúc bắt buộc: allow + tân ngữ + TO V (to access).' },
  { id: 'sb19', topic: 'school', day: 'Ngày 7', tag: 'So sánh hơn tính từ dài', vi: 'Học trực tuyến linh hoạt hơn so với học trên lớp.', words: ['Online learning', 'is', 'more flexible', 'than', 'traditional', 'classroom study.'], tip: '"flexible" là tính từ dài nên dùng "more flexible than" (không có flexibler).' },
  { id: 'sb20', topic: 'school', day: 'Ngày 7', tag: 'Blended learning', vi: 'Giáo viên có thể đưa ra phản hồi ngay lập tức trong lớp học thực tế.', words: ['Teachers', 'can', 'give', 'immediate feedback', 'in', 'a real', 'classroom.'], tip: 'Collocation chuẩn: give immediate feedback.' }
];

/* ==========================================================================
   7 BỘ BÀI TẬP ĐIỀN TỪ & SỬA LỖI CHỦ ĐỘNG (TAB CÂU HỎI -> ĐIỀN TỪ)
   ========================================================================== */
window.SCHOOL_CLOZE_SETS = [
  {
    id: 'cz1', day: 'Ngày 1', title: 'Ngày 1: Giới từ thời gian, Arrive at & Collocations ngày học',
    wordBank: ['at', 'to', 'On', 'for', 'take', 'do', 'put', 'pay'],
    items: [
      { q: '1. I usually arrive ___ school at 6:50 a.m., ten minutes before the first bell.', answer: 'at', explain: 'Đến một địa điểm nhỏ như trường học dùng "arrive at school" (tuyệt đối không dùng arrive to).' },
      { q: '2. Students must ___ attention to the teacher during the lesson.', answer: 'pay', explain: 'Collocation cố định: pay attention to (chú ý tới).' },
      { q: '3. ___ Tuesdays and Thursdays, Minh stays at school to play badminton.', answer: 'On', alt: ['on'], explain: 'Trước các thứ trong tuần luôn dùng giới từ ON.' },
      { q: '4. Please ___ notes carefully in your notebook while listening.', answer: 'take', explain: 'Ghi chép bài dùng động từ TAKE: take notes.' },
      { q: '5. After dinner, I ___ my homework and prepare ___ the next day\'s lessons.', answer: 'do / for', singleAnswer: 'do', qFixed: '5. After dinner, I ___ my homework before packing my schoolbag.', explain: 'Làm bài tập về nhà luôn dùng DO homework (không dùng make).' },
      { q: '6. Every evening, I prepare ___ my lessons for the next day.', answer: 'for', explain: 'Chuẩn bị cho cái gì dùng "prepare for".' },
      { q: '7. Don\'t forget to ___ on your school uniform before leaving home.', answer: 'put', explain: 'Mặc trang phục vào người dùng cụm động từ "put on".' }
    ]
  },
  {
    id: 'cz2', day: 'Ngày 2', title: 'Ngày 2: Cụm Tính từ + Giới từ & Make/Spend/Because of',
    wordBank: ['at', 'in', 'with', 'of', 'about', 'make', 'spend', 'Because of'],
    items: [
      { q: '1. Nam is very good ___ solving difficult Maths problems.', answer: 'at', explain: 'Giỏi về môn gì dùng: be good AT + N/V-ing.' },
      { q: '2. My sister is really interested ___ learning foreign languages.', answer: 'in', explain: 'Quan tâm/thích thú điều gì dùng: be interested IN + N/V-ing.' },
      { q: '3. Good teachers are always patient ___ beginners.', answer: 'with', explain: 'Kiên nhẫn với ai dùng: be patient WITH + người.' },
      { q: '4. Our teacher was very proud ___ our hard work on the Geography poster.', answer: 'of', explain: 'Tự hào về điều gì dùng: be proud OF.' },
      { q: '5. In Geography, we learn ___ rivers and climates around the world.', answer: 'about', explain: 'Học/tìm hiểu về chủ đề gì dùng: learn ABOUT.' },
      { q: '6. Don\'t worry when you ___ a mistake in English pronunciation.', answer: 'make', explain: 'Mắc lỗi luôn dùng MAKE a mistake.' },
      { q: '7. I have to ___ extra time practicing Maths exercises at home.', answer: 'spend', explain: 'Dành thời gian làm gì: spend + thời gian + V-ing.' },
      { q: '8. ___ her helpful teaching style, I feel much more confident.', answer: 'Because of', alt: ['because of'], explain: 'Theo sau là cụm danh từ "her helpful teaching style" (không có động từ chia thì) nên phải dùng "Because of".' }
    ]
  },
  {
    id: 'cz3', day: 'Ngày 3', title: 'Ngày 3: Giới từ Không gian Thư viện & Nội quy Must / Mustn\'t',
    wordBank: ['on', 'for', 'to', 'into', 'must', 'mustn\'t', 'can', 'fine'],
    items: [
      { q: '1. The school library is located ___ the second floor of the main building.', answer: 'on', explain: 'Tầng lầu luôn đi với giới từ ON: on the second floor.' },
      { q: '2. Students use the library computers to search ___ information.', answer: 'for', explain: 'Tìm kiếm thông tin luôn có giới từ FOR: search for information.' },
      { q: '3. Please turn your mobile phone ___ silent mode inside the library.', answer: 'to', explain: 'Chuyển sang chế độ im lặng: turn your phone TO silent mode.' },
      { q: '4. Students ___ show their student ID card to borrow books.', answer: 'must', explain: 'Quy định bắt buộc trong thư viện dùng "must".' },
      { q: '5. You ___ eat snacks near the wooden shelves because spills can damage books.', answer: 'mustn\'t', alt: ['must not'], explain: 'Điều bị cấm tuyệt đối theo nội quy dùng "mustn\'t / must not".' },
      { q: '6. Each student ___ borrow up to three books at a time.', answer: 'can', explain: 'Diễn tả quyền được phép mượn tối đa 3 cuốn dùng "can".' },
      { q: '7. If someone returns a book late, they have to pay a small ___.', answer: 'fine', explain: 'Khoản tiền phạt trả sách muộn gọi là "a small fine".' }
    ]
  },
  {
    id: 'cz4', day: 'Ngày 4', title: 'Ngày 4: Collocations Câu lạc bộ & Phân biệt So / That',
    wordBank: ['for', 'in', 'make', 'hold', 'so', 'that'],
    items: [
      { q: '1. I want to sign up ___ the English Speaking Club this semester.', answer: 'for', explain: 'Đăng ký tham gia câu lạc bộ dùng: sign up FOR.' },
      { q: '2. Over fifty students will take part ___ the park clean-up on Sunday.', answer: 'in', explain: 'Tham gia hoạt động dùng: take part IN (= participate in).' },
      { q: '3. Joining a club is a wonderful way to ___ new friends.', answer: 'make', explain: 'Kết bạn mới dùng: MAKE new friends.' },
      { q: '4. Every December, our school will ___ a friendly chess competition.', answer: 'hold', explain: 'Tổ chức cuộc thi dùng động từ HOLD (hold a competition).' },
      { q: '5. Club activities take energy, ___ students need to manage their time well.', answer: 'so', explain: 'Đứng sau dấu phẩy để dẫn ra KẾT QUẢ ("vì vậy") dùng "so".' },
      { q: '6. Most students agree ___ club activities make school years unforgettable.', answer: 'that', explain: 'Đứng sau động từ "agree" để dẫn mệnh đề nội dung ("rằng") dùng "that".' }
    ]
  },
  {
    id: 'cz5', day: 'Ngày 5', title: 'Ngày 5: Từ vựng Ôn thi, Câu điều kiện loại 1 & So...that',
    wordBank: ['take', 'revise', 'from', 'for', 'pass', 'so', 'sleep'],
    items: [
      { q: '1. Next week, our class is going to ___ five final exams.', answer: 'take', explain: 'Đi thi / tham dự kỳ thi dùng động từ TAKE: take exams.' },
      { q: '2. I always ___ for my exams at least two weeks in advance.', answer: 'revise', explain: 'Ôn tập cho kỳ thi dùng: revise FOR.' },
      { q: '3. Try to stay away ___ your phone during short study breaks.', answer: 'from', explain: 'Tránh xa cái gì dùng: stay away FROM.' },
      { q: '4. When I find a hard Maths problem, I ask Tuan ___ help.', answer: 'for', explain: 'Nhờ ai giúp đỡ dùng: ask someone FOR help.' },
      { q: '5. Looking at social media is ___ distracting that it is hard to study again.', answer: 'so', explain: 'Cấu trúc quá... đến nỗi mà: so + tính từ (distracting) + that.' },
      { q: '6. If you ___ seven to eight hours tonight, your brain will remember better.', answer: 'sleep', explain: 'Câu điều kiện loại 1: mệnh đề If chia Hiện tại đơn (sleep), không dùng will sleep!' },
      { q: '7. With good preparation, I am confident I will ___ all my exams.', answer: 'pass', explain: 'Thi đỗ kỳ thi dùng: pass exams.' }
    ]
  },
  {
    id: 'cz6', day: 'Ngày 6', title: 'Ngày 6: Quá khứ đơn Bất quy tắc & Giới từ Chuyến dã ngoại',
    wordBank: ['went', 'told', 'took', 'felt', 'on', 'at', 'to'],
    items: [
      { q: '1. Last Friday, our class ___ on an exciting field trip to the museum.', answer: 'went', explain: 'Có "Last Friday" chia Quá khứ đơn: go -> went.' },
      { q: '2. We went ___ a school field trip to the Botanical Gardens.', answer: 'on', explain: 'Cụm cố định: go ON a field trip.' },
      { q: '3. Two large buses departed ___ 7:30 a.m. from the school gate.', answer: 'at', explain: 'Trước giờ cụ thể (7:30 a.m.) dùng giới từ AT.' },
      { q: '4. A friendly tour guide ___ us interesting stories about ancient tools.', answer: 'told', explain: 'Quá khứ bất quy tắc của "tell" là "told".' },
      { q: '5. I ___ detailed notes to complete my worksheet.', answer: 'took', explain: 'Quá khứ bất quy tắc của "take notes" là "took notes".' },
      { q: '6. Everyone ___ a little tired but extremely happy after the trip.', answer: 'felt', explain: 'Quá khứ bất quy tắc của "feel" là "felt".' },
      { q: '7. I am already looking forward ___ our next school trip in the spring!', answer: 'to', explain: 'Cụm "look forward to" (mong chờ) luôn có giới từ TO.' }
    ]
  },
  {
    id: 'cz7', day: 'Ngày 7', title: 'Ngày 7: Tổng ôn Học trực tuyến vs. Lớp học truyền thống',
    wordBank: ['attend', 'access', 'feedback', 'distracted', 'more flexible', 'to access', 'however'],
    items: [
      { q: '1. Students can ___ a lesson from home using a laptop or tablet.', answer: 'attend', explain: 'Tham dự buổi học: attend a lesson (không có giới từ theo sau).' },
      { q: '2. Teachers can notice confused students and give immediate ___.', answer: 'feedback', explain: 'Đưa ra phản hồi ngay lập tức: give immediate feedback (không có s).' },
      { q: '3. At home, it is easier to get ___ by messages or games.', answer: 'distracted', explain: 'Bị mất tập trung: get distracted.' },
      { q: '4. Online learning is ___ than traditional classroom study.', answer: 'more flexible', explain: 'Tính từ dài 3 âm tiết "flexible" so sánh hơn dùng "more flexible".' },
      { q: '5. Online platforms allow students ___ digital dictionaries easily.', answer: 'to access', explain: 'Cấu trúc: allow + tân ngữ + TO V (allow students to access).' },
      { q: '6. Studying online saves travel time; ___, a weak connection can stop the lesson.', answer: 'however', explain: 'Nối hai vế đối lập đứng trước dấu phẩy dùng "however" (tuy nhiên).' }
    ]
  }
];

/* ==========================================================================
   7 BÀI ĐỌC IELTS TƯƠNG TÁC NGUYÊN BẢN TỪ GOOGLE DOCS (NGÀY 1 -> NGÀY 7)
   ========================================================================== */
window.SCHOOL_READINGS = [
  {
    id: 'sr1',
    day: 'Ngày 1',
    title: 'A Typical School Day (Một ngày đi học bình thường)',
    qTypes: 'True / False / Not Given & Sentence Completion (315 từ)',
    paragraphs: [
      {
        label: '',
        text: 'My name is Minh, and I am a high school student in Ho Chi Minh City. My school week runs from Monday to Friday, and my daily routine is quite busy but organized. Every morning, I wake up at 6:00 a.m. because my house is about twenty minutes away from my school. I brush my teeth, put on my **school uniform**, and eat a quick breakfast with my parents.'
      },
      {
        label: '',
        text: 'I usually **arrive at school** at 6:50 a.m., ten minutes before the first bell rings. When I walk into the **classroom**, I greet my **classmates** and take my **textbooks** out of my backpack. Our morning lessons start at 7:00 a.m. and finish at 11:30 a.m. We have five periods each morning, and each period lasts forty-five minutes. Between the second and third periods, there is a twenty-minute **break time**. During the break, my friends and I often go to the **school canteen** to buy cold water or a small snack.'
      },
      {
        label: '',
        text: 'In class, I try to **pay attention to** the teachers and **take notes** carefully in my notebook. Sometimes the lessons are difficult, especially Maths and Physics, so I ask questions when I do not understand. At 11:30 a.m., I eat lunch at school with my friends and take a short nap in the afternoon room.'
      },
      {
        label: '',
        text: 'Afternoon classes begin at 1:30 p.m. and end at 4:00 p.m. On Tuesdays and Thursdays, I stay at school for an extra hour to play badminton on the **sports field**. When I get home at 5:00 p.m., I take a shower and relax for thirty minutes. After dinner, I **do my homework** and **prepare for** the next day\'s lessons. I always pack my schoolbag before going to bed at 10:30 p.m. Although a school day is long, I enjoy learning new things and spending time with my friends.'
      }
    ],
    clues: [
      'My school week runs from Monday to Friday',
      'I usually arrive at school at 6:50 a.m., ten minutes before the first bell rings.',
      'At 11:30 a.m., I eat lunch at school with my friends',
      'each period lasts forty-five minutes.',
      'play badminton on the sports field.',
      'I always pack my schoolbag before going to bed at 10:30 p.m.'
    ],
    questions: [
      { id: 'r1q1', type: 'tfng', prompt: '1. Minh goes to school six days a week.', answer: 'FALSE', explain: 'FALSE – Clue đoạn 1: "My school week runs from Monday to Friday" (5 ngày/tuần chứ không phải 6 ngày).' },
      { id: 'r1q2', type: 'tfng', prompt: '2. Minh usually reaches his school before the first bell rings.', answer: 'TRUE', explain: 'TRUE – Clue đoạn 2: "I usually arrive at school at 6:50 a.m., ten minutes before the first bell rings." (reach = arrive at).' },
      { id: 'r1q3', type: 'tfng', prompt: '3. Minh eats lunch at home with his parents every day.', answer: 'FALSE', explain: 'FALSE – Clue đoạn 3: "At 11:30 a.m., I eat lunch at school with my friends" (ăn trưa ở trường cùng bạn, không phải ở nhà).' },
      { id: 'r1q4', type: 'tfng', prompt: '4. Minh\'s favorite food in the school canteen is sandwiches.', answer: 'NOT GIVEN', explain: 'NOT GIVEN – Đoạn 2 chỉ nói mua "cold water or a small snack", hoàn toàn không nhắc tới sandwiches hay món yêu thích.' },
      { id: 'r1q5', type: 'gap', limit: 'NO MORE THAN TWO WORDS AND/OR A NUMBER', prompt: '5. Each lesson in the morning is ___ long.', answer: 'forty-five minutes', alt: ['45 minutes'], explain: 'Đáp án: forty-five minutes (hoặc 45 minutes) – Clue: "each period lasts forty-five minutes."' },
      { id: 'r1q6', type: 'gap', limit: 'NO MORE THAN TWO WORDS', prompt: '6. Minh plays badminton on the ___ on Tuesdays and Thursdays.', answer: 'sports field', alt: [], explain: 'Đáp án: sports field – Clue đoạn 4: "play badminton on the sports field."' },
      { id: 'r1q7', type: 'gap', limit: 'ONE WORD', prompt: '7. Before going to sleep at 10:30 p.m., Minh always packs his ___.', answer: 'schoolbag', alt: [], explain: 'Đáp án: schoolbag – Clue câu gần cuối: "I always pack my schoolbag before going to bed at 10:30 p.m."' }
    ]
  },
  {
    id: 'sr2',
    day: 'Ngày 2',
    title: 'My Favorite Subjects and Teachers (Môn học & giáo viên yêu thích)',
    qTypes: 'Multiple Choice & Short-Answer Questions (318 từ)',
    paragraphs: [
      {
        label: '',
        text: 'At my school, students study twelve different **subjects** every term, including Maths, Literature, English, History, and Science. Every student has their own favorite subject, and mine is English. I am really **interested in** learning languages because I want to travel abroad and make international friends in the future. I also enjoy **working in groups** during English speaking activities.'
      },
      {
        label: '',
        text: 'My English teacher is Ms. Lan, and she has taught at my school for eight years. She is very **patient with** beginners like me. When I **make a mistake** in pronunciation or grammar, she never gets angry. Instead, she smiles and explains the rule clearly on the **whiteboard**. Because of her helpful teaching style, I feel much more **confident** when I speak in front of the class. She often gives us fun class discussions about everyday topics such as food, music, and movies.'
      },
      {
        label: '',
        text: 'On the other hand, I am not very **good at** Maths. Numbers and long formulas sometimes confuse me, so I have to **spend extra time** practicing exercises at home. Luckily, my Maths teacher, Mr. Hung, is always **willing to help**. Although he looks quite **strict** at first, he actually has a great **sense of humor**. Every Friday afternoon, he stays in the classroom for thirty minutes after school to answer questions from students who need help.'
      },
      {
        label: '',
        text: 'Another subject I like is Geography. I love **learning about** different countries, rivers, and climates around the world. Last month, we did a group project about **environmental protection** in Vietnam. My team created a colorful poster and presented it to the whole class. We got a high mark, and our teacher was very **proud of** our hard work. Studying different subjects is not always easy, but having **supportive** teachers makes school life much better.'
      }
    ],
    clues: [
      'students study twelve different subjects every term',
      'because I want to travel abroad and make international friends in the future.',
      'she never gets angry. Instead, she smiles and explains the rule clearly on the whiteboard.',
      'On the other hand, I am not very good at Maths.',
      'Although he looks quite strict at first, he actually has a great sense of humor.',
      'My team created a colorful poster',
      'did a group project about environmental protection in Vietnam.'
    ],
    questions: [
      { id: 'r2q1', type: 'mcq', prompt: '1. Why is the writer interested in learning English?', options: ['A. Because English exams are very easy.', 'B. Because the writer wants to travel and meet friends from other countries.', 'C. Because the writer\'s parents are English teachers.', 'D. Because there is no homework in English class.'], answer: 'B. Because the writer wants to travel and meet friends from other countries.', explain: 'Chọn B – Clue đoạn 1: "because I want to travel abroad and make international friends" (= friends from other countries).' },
      { id: 'r2q2', type: 'mcq', prompt: '2. How does Ms. Lan react when the writer makes a mistake?', options: ['A. She gets angry and gives extra homework.', 'B. She asks another student to answer.', 'C. She stays calm, smiles, and explains the rule clearly.', 'D. She tells the writer to look up the rule in a dictionary.'], answer: 'C. She stays calm, smiles, and explains the rule clearly.', explain: 'Chọn C – Clue đoạn 2: "she never gets angry (= stays calm). Instead, she smiles and explains the rule clearly on the whiteboard."' },
      { id: 'r2q3', type: 'mcq', prompt: '3. What is TRUE about Mr. Hung?', options: ['A. He has taught at the school for eight years.', 'B. He never smiles during Maths lessons.', 'C. He only helps students who get high marks.', 'D. He appears strict at first, but he is funny and helpful.'], answer: 'D. He appears strict at first, but he is funny and helpful.', explain: 'Chọn D – Clue đoạn 3: "always willing to help. Although he looks quite strict at first, he actually has a great sense of humor."' },
      { id: 'r2q4', type: 'gap', limit: 'NO MORE THAN THREE WORDS', prompt: '4. How many subjects do students study each term?', answer: 'twelve', alt: ['12', 'twelve subjects', '12 subjects', 'twelve different subjects'], explain: 'Đáp án: twelve / 12 (subjects) – Clue câu đầu tiên: "students study twelve different subjects every term."' },
      { id: 'r2q5', type: 'gap', limit: 'ONE WORD', prompt: '5. Which subject is difficult for the writer?', answer: 'Maths', alt: ['math', 'mathematics'], explain: 'Đáp án: Maths – Clue đoạn 3: "I am not very good at Maths. Numbers and long formulas sometimes confuse me."' },
      { id: 'r2q6', type: 'gap', limit: 'NO MORE THAN THREE WORDS', prompt: '6. What did the writer\'s Geography team make for their project?', answer: 'a colorful poster', alt: ['colorful poster'], explain: 'Đáp án: (a) colorful poster – Clue đoạn 4: "My team created a colorful poster."' },
      { id: 'r2q7', type: 'gap', limit: 'NO MORE THAN THREE WORDS', prompt: '7. What topic was the Geography group project about?', answer: 'environmental protection', alt: [], explain: 'Đáp án: environmental protection – Clue đoạn 4: "did a group project about environmental protection in Vietnam" (tối đa 3 từ nên ghi environmental protection).' }
    ]
  },
  {
    id: 'sr3',
    day: 'Ngày 3',
    title: 'Inside Our School Library (Bên trong thư viện trường tôi)',
    qTypes: 'True / False / Not Given & Summary Completion (316 từ)',
    paragraphs: [
      {
        label: '',
        text: 'One of the most peaceful places on my school **campus** is the school **library**. It is located **on the second floor** of the main building, right next to the **computer room**. The library is open from 7:30 a.m. to 5:00 p.m. on weekdays, and it is also open on Saturday mornings from 8:00 a.m. to 11:30 a.m. Many students come here during **break time** or after school because it is clean, cool, and very **quiet**.'
      },
      {
        label: '',
        text: 'Inside the library, there are more than ten thousand books neatly arranged on tall wooden shelves. The books are divided into clear sections such as Literature, Science, History, and English learning materials. In the center of the room, there are long study tables with comfortable chairs and bright reading lamps. Near the large windows, there is a small **reading corner** with soft cushions where students can relax with a magazine or a comic book.'
      },
      {
        label: '',
        text: 'To **borrow a book**, students must show their **student ID card** to the **librarian**, Mrs. Mai. Each student can borrow up to three books at a time and keep them for two weeks. If a student finishes reading early, they can **return** the books at the **front desk**. However, if someone returns a book late, they have to **pay a fine** of 2,000 VND per day.'
      },
      {
        label: '',
        text: 'There are also several important library rules that everyone must **follow the rules**. First, students must **keep quiet** and **turn to silent mode** on their mobile phones. Second, students must not bring food or drinks into the library because spills can damage the books. Finally, students can use the free computers to **search for information** for their school projects, but they cannot play video games. For me, the library is the best place to **focus on** studying without any distractions.'
      }
    ],
    clues: [
      'It is located on the second floor of the main building',
      'it is also open on Saturday mornings from 8:00 a.m. to 11:30 a.m.',
      'students must show their student ID card to the librarian, Mrs. Mai.',
      'they have to pay a fine of 2,000 VND per day.',
      'spills can damage the books.',
      'they cannot play video games.'
    ],
    questions: [
      { id: 'r3q1', type: 'tfng', prompt: '1. The school library is on the first floor of the main building.', answer: 'FALSE', explain: 'FALSE – Clue đoạn 1: "It is located on the second floor of the main building" (tầng 2 chứ không phải tầng 1).' },
      { id: 'r3q2', type: 'tfng', prompt: '2. Students can visit the library on Saturday mornings.', answer: 'TRUE', explain: 'TRUE – Clue đoạn 1: "it is also open on Saturday mornings from 8:00 a.m. to 11:30 a.m."' },
      { id: 'r3q3', type: 'tfng', prompt: '3. Mrs. Mai has worked as a librarian for more than ten years.', answer: 'NOT GIVEN', explain: 'NOT GIVEN – Bài chỉ nhắc tên cô thủ thư là Mrs. Mai, không hề nói cô đã làm việc bao nhiêu năm.' },
      { id: 'r3q4', type: 'tfng', prompt: '4. Students are allowed to play video games on the library computers during break time.', answer: 'FALSE', explain: 'FALSE – Clue đoạn 4: "they cannot play video games" (trái ngược hoàn toàn với are allowed to).' },
      { id: 'r3q5', type: 'gap', limit: 'ONE WORD ONLY', prompt: '5. Students need to present their student ID ___ to Mrs. Mai when they want to borrow books.', answer: 'card', alt: [], explain: 'Đáp án: card – Đề yêu cầu ONE WORD ONLY và phía trước đã có "student ID" -> điền "card" (show = present).' },
      { id: 'r3q6', type: 'gap', limit: 'ONE WORD ONLY', prompt: '6. If they bring a book back after the due date, they must pay a small ___ each day.', answer: 'fine', alt: [], explain: 'Đáp án: fine – Clue đoạn 3: "if someone returns a book late (= bring a book back after the due date), they have to pay a fine".' },
      { id: 'r3q7', type: 'gap', limit: 'ONE WORD ONLY', prompt: '7. Food and drinks are not allowed because they could ___ the books.', answer: 'damage', alt: [], explain: 'Đáp án: damage – Clue đoạn 4: "spills can damage the books."' }
    ]
  },
  {
    id: 'sr4',
    day: 'Ngày 4',
    title: 'School Clubs and After-School Activities (Các câu lạc bộ ở trường)',
    qTypes: 'Matching Information & Sentence Completion (322 từ)',
    paragraphs: [
      {
        label: '',
        text: 'At Green Valley High School, learning does not stop when the afternoon bell rings. The school offers more than ten after-school clubs so that students can discover new hobbies and **make new friends**. Joining a club is free, and students can **sign up for** up to two clubs each semester. Here are four of the most popular clubs this year.'
      },
      {
        label: 'Club A',
        text: 'First is the English Speaking Club. Members meet every Wednesday afternoon in Room 204. They play vocabulary games, practice short conversations, and watch English movie clips together. The **club leader**, Khoa, says that shy students are very welcome because everyone supports each other.'
      },
      {
        label: 'Club B',
        text: 'Second is the Photography Club, which meets on Friday afternoons. Students do not need an expensive camera; a smartphone is completely fine. Each month, the club chooses a special theme, such as "School Life" or "City Streets," and members **take photos** around the area. At the end of the term, the club organizes a small **photo exhibition** in the school hall.'
      },
      {
        label: 'Club C',
        text: 'Third is the Volunteer Club. This club is perfect for students who want to help the local community. On Sunday mornings, members **take part in** useful activities like cleaning public parks, collecting old books for children in rural areas, and planting trees. Many students say that volunteering helps them feel happier and more responsible.'
      },
      {
        label: 'Club D',
        text: 'Finally, there is the Chess Club, which meets every Tuesday and Thursday in the library. Playing chess helps students improve their memory and think more carefully before **making a decision**. Every December, the school holds a friendly chess **competition** with small prizes for the top three players. Taking part in clubs takes some energy, so students need to **manage one\'s time well**. However, most students agree that club activities make their school years unforgettable.'
      }
    ],
    clues: [
      'students can sign up for up to two clubs each semester.',
      'shy students are very welcome because everyone supports each other.',
      'Students do not need an expensive camera; a smartphone is completely fine.',
      'organizes a small photo exhibition in the school hall.',
      'On Sunday mornings, members take part in useful activities like cleaning public parks, collecting old books',
      'meets every Tuesday and Thursday in the library.',
      'Every December, the school holds a friendly chess competition'
    ],
    questions: [
      { id: 'r4q1', type: 'mcq', prompt: '1. Match: This club meets twice a week and holds a competition in December.', options: ['A. English Speaking Club', 'B. Photography Club', 'C. Volunteer Club', 'D. Chess Club'], answer: 'D. Chess Club', explain: 'Chọn D (Chess Club) – Clue: "meets every Tuesday and Thursday" (= twice a week) + "Every December, the school holds a friendly chess competition."' },
      { id: 'r4q2', type: 'mcq', prompt: '2. Match: You can join this club even if you only have a smartphone.', options: ['A. English Speaking Club', 'B. Photography Club', 'C. Volunteer Club', 'D. Chess Club'], answer: 'B. Photography Club', explain: 'Chọn B (Photography Club) – Clue: "Students do not need an expensive camera; a smartphone is completely fine."' },
      { id: 'r4q3', type: 'mcq', prompt: '3. Match: Members of this club do activities outside the school on weekends.', options: ['A. English Speaking Club', 'B. Photography Club', 'C. Volunteer Club', 'D. Chess Club'], answer: 'C. Volunteer Club', explain: 'Chọn C (Volunteer Club) – Clue: "On Sunday mornings (= on weekends), members take part in useful activities like cleaning public parks..."' },
      { id: 'r4q4', type: 'mcq', prompt: '4. Match: This club helps shy students feel comfortable when practicing conversations.', options: ['A. English Speaking Club', 'B. Photography Club', 'C. Volunteer Club', 'D. Chess Club'], answer: 'A. English Speaking Club', explain: 'Chọn A (English Speaking Club) – Clue: "practice short conversations... shy students are very welcome."' },
      { id: 'r4q5', type: 'gap', limit: 'NO MORE THAN TWO WORDS', prompt: '5. Students are allowed to join up to ___ clubs every semester.', answer: 'two', alt: ['2'], explain: 'Đáp án: two / 2 – Clue đoạn 1: "sign up for up to two clubs each semester."' },
      { id: 'r4q6', type: 'gap', limit: 'NO MORE THAN TWO WORDS', prompt: '6. The Photography Club holds a small ___ in the school hall at the end of the term.', answer: 'photo exhibition', alt: ['exhibition'], explain: 'Đáp án: photo exhibition – Clue đoạn 3: "organizes a small photo exhibition in the school hall."' },
      { id: 'r4q7', type: 'gap', limit: 'NO MORE THAN TWO WORDS', prompt: '7. Members of the Volunteer Club collect ___ for children living in rural areas.', answer: 'old books', alt: ['books'], explain: 'Đáp án: old books – Clue đoạn 4: "collecting old books for children in rural areas."' }
    ]
  },
  {
    id: 'sr5',
    day: 'Ngày 5',
    title: 'Preparing for Final Exams (Chuẩn bị cho kỳ thi cuối kỳ)',
    qTypes: 'True / False / Not Given & Multiple Choice (320 từ)',
    paragraphs: [
      {
        label: '',
        text: 'May is always the busiest month of the school year because final **exams** are coming. Many students feel nervous or stressed during this period, especially if they wait until the last night to study. However, having a clear study plan can make exam preparation much easier and more effective.'
      },
      {
        label: '',
        text: 'Next week, my class is going to **take an exam** in five important subjects: Maths, Literature, English, History, and Biology. Two weeks ago, I created a simple revision **timetable** and stuck it on the wall above my desk. Every evening, I study two subjects for forty-five minutes each, and I take a ten-minute break in between. During my break, I drink water, stretch my arms, and **stay away from** my phone. Looking at social media during a short break is so **distracting** that it becomes hard to return to studying.'
      },
      {
        label: '',
        text: 'To **revise** for my exams, I do not just read the **textbook** again and again. Instead, I highlight key information, write short summaries, and **practice past exam papers**. Doing old tests helps me understand the question types and manage my time during the real exam. For English vocabulary, I use small **flashcards** and test myself **before going to bed**. When I find a difficult Maths problem, I **ask someone for help** from my classmate Tuan, and we solve it together.'
      },
      {
        label: '',
        text: 'Good health is also essential during exam week. Some students drink too much coffee and stay up until 2:00 a.m., but I believe that **get enough sleep** is much more important. If you sleep for seven to eight hours each night, your brain will remember information better the next morning. On the morning of an exam, I always eat a healthy breakfast and arrive **at the exam room** fifteen minutes early. With good preparation, I am confident that I will **pass** all my exams with good **grades**.'
      }
    ],
    clues: [
      'Two weeks ago, I created a simple revision timetable',
      'stay away from my phone. Looking at social media during a short break is so distracting',
      'Doing old tests helps me understand the question types and manage my time during the real exam.',
      'For English vocabulary, I use small flashcards and test myself before going to bed.',
      'If you sleep for seven to eight hours each night, your brain will remember information better the next morning.',
      'I always eat a healthy breakfast and arrive at the exam room fifteen minutes early.'
    ],
    questions: [
      { id: 'r5q1', type: 'tfng', prompt: '1. The writer made a revision timetable two days before the exams.', answer: 'FALSE', explain: 'FALSE – Clue đoạn 2: "Two weeks ago, I created a simple revision timetable" (2 tuần trước chứ không phải 2 ngày).' },
      { id: 'r5q2', type: 'tfng', prompt: '2. The writer uses social media during ten-minute study breaks to relax.', answer: 'FALSE', explain: 'FALSE – Clue đoạn 2: "stay away from my phone. Looking at social media during a short break is so distracting..." (tránh xa điện thoại).' },
      { id: 'r5q3', type: 'tfng', prompt: '3. Practicing past exam papers helps the writer manage time better in the real test.', answer: 'TRUE', explain: 'TRUE – Clue đoạn 3: "Doing old tests (= past exam papers) helps me understand the question types and manage my time during the real exam."' },
      { id: 'r5q4', type: 'tfng', prompt: '4. Tuan gets higher Maths scores than the writer.', answer: 'NOT GIVEN', explain: 'NOT GIVEN – Đoạn 3 chỉ nói tác giả hỏi bài Tuấn và cùng giải, không hề so sánh điểm Toán của hai bạn.' },
      { id: 'r5q5', type: 'mcq', prompt: '5. How does the writer study English vocabulary?', options: ['A. By copying the dictionary into a notebook.', 'B. By using small flashcards before sleeping.', 'C. By watching English movies every night.', 'D. By asking Tuan to read words aloud.'], answer: 'B. By using small flashcards before sleeping.', explain: 'Chọn B – Clue đoạn 3: "For English vocabulary, I use small flashcards and test myself before going to bed (= before sleeping)."' },
      { id: 'r5q6', type: 'mcq', prompt: '6. According to the writer, why is sleeping 7–8 hours important?', options: ['A. Because it helps the brain remember lessons better.', 'B. Because teachers check if students look tired.', 'C. Because it saves money on buying coffee.', 'D. Because exams start very early in the morning.'], answer: 'A. Because it helps the brain remember lessons better.', explain: 'Chọn A – Clue đoạn 4: "your brain will remember information better the next morning."' },
      { id: 'r5q7', type: 'mcq', prompt: '7. What does the writer do on the morning of an exam?', options: ['A. Reviews the whole textbook one more time.', 'B. Drinks two cups of strong coffee.', 'C. Has a healthy breakfast and arrives early at the exam room.', 'D. Calls classmates to check the exam timetable.'], answer: 'C. Has a healthy breakfast and arrives early at the exam room.', explain: 'Chọn C – Clue đoạn 4: "I always eat a healthy breakfast and arrive at the exam room fifteen minutes early."' }
    ]
  },
  {
    id: 'sr6',
    day: 'Ngày 6',
    title: 'A Special School Field Trip (Chuyến đi thực tế đáng nhớ)',
    qTypes: 'Matching Headings & Short-Answer Questions (326 từ)',
    paragraphs: [
      {
        label: 'Paragraph A',
        text: 'Last Friday, my class went on an exciting **go on a school field trip** to the History Museum and the Botanical Gardens in our city. Unlike a normal school day, we did not have to wear our formal **uniform**; instead, we wore our comfortable class T-shirts and sneakers. Everyone arrived at the school gate at 7:15 a.m. with small **backpacks**, water bottles, and notebooks. Our teacher, Ms. Thu, **check the attendance list**, and two large buses **depart** at 7:30 a.m.'
      },
      {
        label: 'Paragraph B',
        text: 'Our first stop was the History Museum, where we spent two hours exploring the **exhibitions**. A friendly **tour guide** walked us through five main rooms and told interesting stories about ancient tools, traditional clothes, and old coins. Because we had a **worksheet** to complete, I listened carefully and took detailed notes about the dates and **artifacts**. Seeing real historical objects helped me understand the lessons much better than just reading pages in a textbook.'
      },
      {
        label: 'Paragraph C',
        text: 'At 11:30 a.m., we traveled to the Botanical Gardens to have a **picnic lunch** under the tall green trees. My classmates shared homemade sandwiches, fresh fruit, and juice. After lunch, we walked around the gardens in small groups to observe rare plants and colorful flowers. Our Biology teacher showed us how to identify different types of leaves, and we **take photos** together. The weather was sunny and cool, which made the afternoon very **enjoyable**.'
      },
      {
        label: 'Paragraph D',
        text: 'We returned to school at 4:00 p.m., feeling a little tired but extremely happy. On Monday, each student had to write a short **reflection report** about what we learned during the trip. Personally, I think school trips are a wonderful way to **learn outside the classroom**. They help students relax after **stressful** study weeks and bring the whole class closer together. I am already **look forward to** our next trip in the spring!'
      }
    ],
    clues: [
      'two large buses depart at 7:30 a.m.',
      'where we spent two hours exploring the exhibitions.',
      'A friendly tour guide walked us through five main rooms and told interesting stories about ancient tools',
      'have a picnic lunch under the tall green trees.',
      'write a short reflection report',
      'learn outside the classroom.'
    ],
    questions: [
      { id: 'r6q1', type: 'mcq', prompt: '1. Choose the heading for Paragraph A:', options: ['i. Learning about nature and enjoying lunch together', 'ii. Getting ready and leaving for the trip', 'iii. Why the trip was canceled due to bad weather', 'iv. Feelings after the trip and the benefits of learning outside', 'v. Discovering the past with a guide'], answer: 'ii. Getting ready and leaving for the trip', explain: 'Paragraph A -> ii: Mặc đồng phục lớp, tập trung ở cổng trường lúc 7:15, điểm danh và khởi hành lúc 7:30.' },
      { id: 'r6q2', type: 'mcq', prompt: '2. Choose the heading for Paragraph B:', options: ['i. Learning about nature and enjoying lunch together', 'ii. Getting ready and leaving for the trip', 'iii. Why the trip was canceled due to bad weather', 'iv. Feelings after the trip and the benefits of learning outside', 'v. Discovering the past with a guide'], answer: 'v. Discovering the past with a guide', explain: 'Paragraph B -> v: Khám phá Bảo tàng Lịch sử cùng hướng dẫn viên (tour guide) và tìm hiểu hiện vật cổ.' },
      { id: 'r6q3', type: 'mcq', prompt: '3. Choose the heading for Paragraph C:', options: ['i. Learning about nature and enjoying lunch together', 'ii. Getting ready and leaving for the trip', 'iii. Why the trip was canceled due to bad weather', 'iv. Feelings after the trip and the benefits of learning outside', 'v. Discovering the past with a guide'], answer: 'i. Learning about nature and enjoying lunch together', explain: 'Paragraph C -> i: Ăn trưa picnic và tìm hiểu các loài cây, lá tại Vườn Thực vật.' },
      { id: 'r6q4', type: 'mcq', prompt: '4. Choose the heading for Paragraph D:', options: ['i. Learning about nature and enjoying lunch together', 'ii. Getting ready and leaving for the trip', 'iii. Why the trip was canceled due to bad weather', 'iv. Feelings after the trip and the benefits of learning outside', 'v. Discovering the past with a guide'], answer: 'iv. Feelings after the trip and the benefits of learning outside', explain: 'Paragraph D -> iv: Cảm xúc vui vẻ sau chuyến đi, viết bài thu hoạch và lợi ích của việc học ngoài lớp học.' },
      { id: 'r6q5', type: 'gap', limit: 'NO MORE THAN TWO WORDS AND/OR A NUMBER', prompt: '5. What time did the buses leave the school?', answer: '7:30 a.m.', alt: ['7:30', '7:30 am'], explain: 'Đáp án: 7:30 a.m. – Clue đoạn A: "two large buses departed at 7:30 a.m." (leave = depart).' },
      { id: 'r6q6', type: 'gap', limit: 'NO MORE THAN TWO WORDS AND/OR A NUMBER', prompt: '6. How long did the students stay at the History Museum?', answer: 'two hours', alt: ['2 hours'], explain: 'Đáp án: two hours / 2 hours – Clue đoạn B: "where we spent two hours exploring the exhibitions."' },
      { id: 'r6q7', type: 'gap', limit: 'NO MORE THAN TWO WORDS', prompt: '7. What did students have to write on Monday after the trip?', answer: 'reflection report', alt: [], explain: 'Đáp án: reflection report – Clue đoạn D: "write a short reflection report" (tối đa 2 từ).' }
    ]
  },
  {
    id: 'sr7',
    day: 'Ngày 7',
    title: 'Online Classes vs. Traditional Classrooms (Mini IELTS Review)',
    qTypes: 'T/F/NG, Summary Completion & Multiple Choice (334 từ)',
    paragraphs: [
      {
        label: '',
        text: 'In recent years, technology has changed the way students learn around the world. Today, many schools use both traditional **classrooms** and online classes. Each learning method has clear advantages, and understanding them helps students study more effectively.'
      },
      {
        label: '',
        text: 'Online classes offer great **flexibility**. Students can **attend a lesson** from home using a laptop or a tablet, so they **save travel time** because they do not need to travel in heavy traffic. Another big benefit is that teachers can record online lessons. If a student misses a difficult grammar explanation, they can watch the recording again **at one\'s own pace**. In addition, online platforms allow students to **access learning resources**, such as digital **dictionaries** and practice quizzes, with just one click.'
      },
      {
        label: '',
        text: 'However, studying online also has some disadvantages. First, a **weak internet connection** can suddenly stop a lesson and cause frustration. Second, it is much easier to **get distracted** at home by messages, games, or noisy family members. Many learners also feel lonely because they cannot talk face-to-face with their friends during break time.'
      },
      {
        label: '',
        text: 'On the other hand, traditional classrooms provide strong **face-to-face interaction**. When students sit in a real classroom, teachers can easily notice who looks confused and **give immediate feedback**. Working together on group discussions and science experiments is also much more enjoyable **in person**. Moreover, going to school every day helps students build a healthy routine and **develop social skills**.'
      },
      {
        label: '',
        text: 'In conclusion, both online classes and traditional classrooms play useful roles in modern education. Online learning is more **flexible** than classroom study, while traditional schools are better for teamwork and focus. Many **educators** believe that a mix of both methods—called **blended learning**—is the smartest solution for the future of education.'
      }
    ],
    clues: [
      'save travel time because they do not need to travel in heavy traffic.',
      'they can watch the recording again',
      'Online classes offer great flexibility.',
      'a weak internet connection can suddenly stop a lesson',
      'teachers can easily notice who looks confused and give immediate feedback.',
      'develop social skills.',
      'a mix of both methods—called blended learning—is the smartest solution for the future of education.'
    ],
    questions: [
      { id: 'r7q1', type: 'tfng', prompt: '1. Online classes help students save travel time.', answer: 'TRUE', explain: 'TRUE – Clue đoạn 2: "they save a lot of time because they do not need to travel in heavy traffic."' },
      { id: 'r7q2', type: 'tfng', prompt: '2. Students can never watch an online lesson more than once.', answer: 'FALSE', explain: 'FALSE – Clue đoạn 2: "teachers can record online lessons... watch the recording again" (trái với never... more than once).' },
      { id: 'r7q3', type: 'tfng', prompt: '3. Every student has a fast internet connection at home.', answer: 'NOT GIVEN', explain: 'NOT GIVEN – Bài chỉ nói mạng yếu có thể làm gián đoạn buổi học, không nói mọi học sinh đều có mạng nhanh.' },
      { id: 'r7q4', type: 'tfng', prompt: '4. Traditional classrooms make it easier for teachers to see when a student is confused.', answer: 'TRUE', explain: 'TRUE – Clue đoạn 4: "teachers can easily notice who looks confused and give immediate feedback."' },
      { id: 'r7q5', type: 'gap', limit: 'NO MORE THAN TWO WORDS', prompt: '5. Online learning is convenient because it gives students high ___ and easy access to digital resources.', answer: 'flexibility', alt: [], explain: 'Đáp án: flexibility – Clue câu đầu đoạn 2: "Online classes offer great flexibility."' },
      { id: 'r7q6', type: 'gap', limit: 'NO MORE THAN TWO WORDS', prompt: '6. Students at home can easily lose focus due to games, messages, or a poor ___.', answer: 'internet connection', alt: [], explain: 'Đáp án: internet connection – Clue đoạn 3: "a weak internet connection" (đề đã cho chữ "a poor" thay cho "a weak").' },
      { id: 'r7q7', type: 'gap', limit: 'NO MORE THAN TWO WORDS', prompt: '7. Studying in a real classroom encourages face-to-face interaction and helps young people develop ___.', answer: 'social skills', alt: ['important social skills'], explain: 'Đáp án: social skills – Clue cuối đoạn 4: "develop important social skills" (tối đa 2 từ -> social skills).' },
      { id: 'r7q8', type: 'mcq', prompt: '8. What is the main idea of the final paragraph?', options: ['A. Online classes will completely replace traditional schools next year.', 'B. Combining online learning and classroom study is a smart approach for the future.', 'C. Traditional classrooms are too expensive for modern schools.', 'D. Students should only use digital dictionaries when studying at home.'], answer: 'B. Combining online learning and classroom study is a smart approach for the future.', explain: 'Chọn B – Clue đoạn cuối: "a mix of both methods—called blended learning—is the smartest solution for the future of education."' }
    ]
  }
];
