/* ==========================================================================
   PHÒNG LUYỆN NGHE MỞ RỘNG (CHUẨN TRÌNH ĐỘ A1 → A1+, VỪA SỨC, KHÔNG NGỢP):
   - MODULE 2: 8 Đề Điền Biểu Mẫu, Lịch Trình & Sơ Đồ Trường Học (IELTS Part 1–2)
   - MODULE 3: 35 Bài Luyện Phản Xạ Bắt Bẫy Số, Giờ, Đánh Vần & Tự Sửa Lời
   - MODULE 4: 35 Câu Ngắn Cốt Lõi Chép Chính Tả Từng Từ (7 Ngày Chủ đề School)
   ========================================================================== */

/* ==========================================================================
   MODULE 2: 8 ĐỀ ĐIỀN BIỂU MẪU & SƠ ĐỒ TRƯỜNG HỌC (ONE WORD AND/OR A NUMBER)
   ========================================================================== */
window.LISTENING_FORMS = [
  {
    id: 'lf01',
    part: 'IELTS Listening Part 1 • A1',
    limit: 'ONE WORD AND/OR A NUMBER',
    title: 'Đề 1: Phiếu Đăng Ký Thẻ Thư Viện Trường (Library Card Form)',
    desc: 'Nghe cuộc gọi ngắn giữa học sinh Minh và cô thủ thư Mai. Chú ý nghe kỹ khi Minh tự sửa lại tên lớp!',
    sheetTitle: 'GREEN VALLEY SCHOOL LIBRARY – NEW MEMBER FORM',
    rows: [
      { label: 'Họ tên học sinh (Student Name):', prefix: 'Nguyen Van', staticVal: 'Minh' },
      { label: '1. Lớp học hiện tại (Class):', blankId: 'b1', hint: 'Mã lớp gồm số + chữ cái (VD: 10B)', answer: '10A', alt: ['10a'], explain: 'Bẫy tự sửa lời: Minh nói nhầm "Class 10B... oh sorry, I moved to Class 10A this year!" → Đáp án đúng là 10A.' },
      { label: '2. Vị trí thư viện (Floor):', prefix: 'On the', suffix: 'floor', blankId: 'b2', hint: 'Tầng mấy? (first / second / third)', answer: 'second', alt: ['2nd', '2'], explain: 'Cô Mai nhắc: "Our library is on the second floor, next to the computer room."' },
      { label: '3. Số sách mượn tối đa (Max books):', suffix: 'books at a time', blankId: 'b3', hint: 'Điền 1 con số', answer: '3', alt: ['three'], explain: 'Cô Mai nói: "You can borrow up to three books at a time."' },
      { label: '4. Thời hạn mượn sách (Loan period):', prefix: 'Up to', suffix: 'weeks', blankId: 'b4', hint: 'Điền số tuần', answer: '2', alt: ['two'], explain: 'Cô Mai nói: "You can keep them for two weeks."' },
      { label: '5. Tiền phạt trả trễ (Late fine):', suffix: 'VND per day', blankId: 'b5', hint: 'Điền con số tiền phạt', answer: '2000', alt: ['2,000'], explain: 'Cô Mai dặn: "If you return a book late, the fine is 2,000 VND per day."' }
    ],
    script: [
      { speaker: 'Mrs. Mai', side: 'left', en: 'Good morning! Welcome to Green Valley School Library. Do you want to make a library card?' },
      { speaker: 'Minh', side: 'right', en: 'Yes, please! My name is Nguyen Van Minh. I am in Class 10B... oh sorry, I moved to Class 10A this year!' },
      { speaker: 'Mrs. Mai', side: 'left', en: 'No problem, Class 10A. Remember our library is on the second floor, next to the computer room.' },
      { speaker: 'Minh', side: 'right', en: 'How many books can I borrow each time, Mrs. Mai?' },
      { speaker: 'Mrs. Mai', side: 'left', en: 'You can borrow up to three books at a time, and you can keep them for two weeks.' },
      { speaker: 'Minh', side: 'right', en: 'What if I bring a book back late?' },
      { speaker: 'Mrs. Mai', side: 'left', en: 'Then you have to pay a small fine of 2,000 VND per day. Please remember to keep quiet inside!' }
    ]
  },
  {
    id: 'lf02',
    part: 'IELTS Listening Part 1 • A1',
    limit: 'ONE WORD AND/OR A NUMBER',
    title: 'Đề 2: Phiếu Đăng Ký CLB Nói Tiếng Anh (Club Registration)',
    desc: 'Lan đăng ký tham gia CLB Nói Tiếng Anh với anh Khoa. Chú ý nghe đánh vần tên và số phòng!',
    sheetTitle: 'AFTER-SCHOOL ENGLISH SPEAKING CLUB – SIGN-UP NOTE',
    rows: [
      { label: '1. Tên trưởng CLB (Club Leader):', blankId: 'b1', hint: 'Nghe đánh vần từng chữ cái', answer: 'Khoa', alt: ['KHOA'], explain: 'Anh ấy giới thiệu và đánh vần rõ: "My name is Khoa, spelled K - H - O - A."' },
      { label: '2. Ngày sinh hoạt (Meeting Day):', prefix: 'Every', suffix: 'afternoon', blankId: 'b2', hint: 'Thứ mấy trong tuần bằng tiếng Anh?', answer: 'Wednesday', alt: ['wednesday'], explain: 'Bẫy đổi thứ: Lan hỏi "Do you meet on Tuesday?" → Khoa sửa lại: "No, we meet every Wednesday afternoon."' },
      { label: '3. Phòng sinh hoạt (Room Number):', prefix: 'Room', blankId: 'b3', hint: 'Điền số phòng (3 chữ số)', answer: '204', alt: [], explain: 'Khoa nói: "Not Room 202, we meet in Room 204 on the second floor."' },
      { label: '4. Lệ phí tham gia (Club Fee):', prefix: 'Completely', blankId: 'b4', hint: 'Miễn phí tiếng Anh là gì? (1 từ)', answer: 'free', alt: [], explain: 'Khoa khẳng định: "Joining our club is completely free."' },
      { label: '5. Đồ dùng cần mang theo (Bring):', prefix: 'A small', blankId: 'b5', hint: 'Cuốn vở ghi chép (1 từ)', answer: 'notebook', alt: [], explain: 'Khoa dặn cuối bài: "Just bring a small notebook to write down new words."' }
    ],
    script: [
      { speaker: 'Khoa', side: 'left', en: 'Hello! Are you here to sign up for the English Speaking Club? My name is Khoa, spelled K - H - O - A.' },
      { speaker: 'Lan', side: 'right', en: 'Hi Khoa! Yes, I really want to join. Do you meet on Tuesday afternoon?' },
      { speaker: 'Khoa', side: 'left', en: 'No, Tuesday is for the Chess Club. Our club meets every Wednesday afternoon at 4:15.' },
      { speaker: 'Lan', side: 'right', en: 'Is it in Room 202?' },
      { speaker: 'Khoa', side: 'left', en: 'Not Room 202. We meet next door in Room 204.' },
      { speaker: 'Lan', side: 'right', en: 'Do I need to pay any fee or bring a textbook?' },
      { speaker: 'Khoa', side: 'left', en: 'Joining our club is completely free! Just bring a small notebook to write down new words.' }
    ]
  },
  {
    id: 'lf03',
    part: 'IELTS Listening Part 2 • A1',
    limit: 'ONE WORD AND/OR A NUMBER',
    title: 'Đề 3: Bảng Lịch Trình Chuyến Dã Ngoại Trường (Field Trip Table)',
    desc: 'Cô Thu phổ biến bảng giờ giấc chuyến đi thực tế thứ Sáu. Cẩn thận phân biệt giờ tập trung và giờ xe chạy!',
    sheetTitle: 'FRIDAY SCHOOL FIELD TRIP – TIMETABLE',
    rows: [
      { label: 'Giờ tập trung tại cổng trường:', staticVal: '7:15 a.m. (Điểm danh)' },
      { label: '1. Giờ xe buýt khởi hành (Bus departs):', suffix: 'a.m.', blankId: 'b1', hint: 'Điền giờ (VD: 7:30)', answer: '7:30', alt: ['7.30'], explain: '7:15 là giờ tập trung, còn "our buses will depart at 7:30 a.m."' },
      { label: '2. Điểm tham quan buổi sáng:', prefix: 'The History', blankId: 'b2', hint: 'Bảo tàng tiếng Anh là gì? (1 từ)', answer: 'Museum', alt: ['museum'], explain: 'Điểm dừng đầu tiên là Bảo tàng Lịch sử: "our first stop is the History Museum."' },
      { label: '3. Thời gian ở bảo tàng (Duration):', suffix: 'hours', blankId: 'b3', hint: 'Điền số tiếng', answer: '2', alt: ['two'], explain: 'Cô Thu nói: "We will spend two hours exploring five rooms there."' },
      { label: '4. Bữa trưa lúc 11:30 tại:', prefix: 'Botanical', blankId: 'b4', hint: 'Vườn Thực vật: Botanical ___', answer: 'Gardens', alt: ['gardens', 'Garden'], explain: 'Ăn trưa picnic tại Vườn Thực vật: "at the Botanical Gardens."' },
      { label: '5. Bài nộp sáng thứ Hai:', prefix: 'A short reflection', blankId: 'b5', hint: 'Bài báo cáo thu hoạch: reflection ___', answer: 'report', alt: [], explain: 'Thứ Hai mỗi bạn nộp "a short reflection report".' }
    ],
    script: [
      { speaker: 'Ms. Thu', side: 'left', en: 'Please take notes on our Friday trip timetable, everyone!' },
      { speaker: 'Ms. Thu', side: 'left', en: 'Be at the school gate at 7:15 a.m. for the attendance check. Then our buses will depart at 7:30 a.m.' },
      { speaker: 'Ms. Thu', side: 'left', en: 'Our first stop is the History Museum in the city center.' },
      { speaker: 'Ms. Thu', side: 'left', en: 'We will spend two hours exploring five rooms there with a friendly tour guide.' },
      { speaker: 'Ms. Thu', side: 'left', en: 'At 11:30 a.m., we will move to the Botanical Gardens for our picnic lunch under the trees.' },
      { speaker: 'Ms. Thu', side: 'left', en: 'We return to school at 4:00 p.m., and on Monday you must submit a short reflection report.' }
    ]
  },
  {
    id: 'lf04',
    part: 'IELTS Listening Part 1 • A1+',
    limit: 'ONE WORD AND/OR A NUMBER',
    title: 'Đề 4: Phiếu Đặt Lịch Học Kèm Cùng Gia Sư (Tutor Booking Note)',
    desc: 'Mẹ của Nam gọi đặt buổi học kèm cuối tuần cho Nam. Luyện nghe môn học, đánh vần họ và giờ học!',
    sheetTitle: 'SUNSHINE STUDY CENTER – TUTORING BOOKING NOTE',
    rows: [
      { label: '1. Môn đăng ký học kèm (Subject):', blankId: 'b1', hint: 'Môn Toán tiếng Anh là gì?', answer: 'Maths', alt: ['Math', 'maths', 'math'], explain: 'Ban đầu định học Tiếng Anh nhưng mẹ Nam nói Nam cần kèm môn Toán ("he needs help with Maths").' },
      { label: '2. Họ của thầy gia sư (Tutor Surname):', prefix: 'Mr.', blankId: 'b2', hint: 'Nghe đánh vần 5 chữ cái (C-...)', answer: 'Clark', alt: ['CLARK'], explain: 'Nhân viên đánh vần rõ: "Mr. Clark, that is C - L - A - R - K."' },
      { label: '3. Buổi học trong tuần (Day):', prefix: 'Every', suffix: 'morning', blankId: 'b3', hint: 'Thứ Bảy hay Chủ nhật?', answer: 'Saturday', alt: ['saturday'], explain: 'Sáng Chủ nhật đã kín lịch, nên chốt sáng thứ Bảy ("every Saturday morning").' },
      { label: '4. Giờ bắt đầu học (Start Time):', suffix: 'a.m.', blankId: 'b4', hint: 'Điền giờ (chú ý đổi từ 8:30 sang giờ mới!)', answer: '9:30', alt: ['9.30'], explain: 'Bẫy đổi giờ: 8:30 đã có bạn khác đặt, khung giờ còn trống là "9:30 a.m."' },
      { label: '5. Học sinh cần mang theo:', prefix: 'School', blankId: 'b5', hint: 'Sách giáo khoa ở trường (1 từ)', answer: 'textbook', alt: ['textbooks'], explain: 'Nhân viên nhắc: "Please tell Nam to bring his school textbook."' }
    ],
    script: [
      { speaker: 'Staff', side: 'left', en: 'Good afternoon, Sunshine Study Center. How can I help you?' },
      { speaker: 'Mother', side: 'right', en: 'Hello! My son is good at English, so he needs a tutor for Maths before his final exam.' },
      { speaker: 'Staff', side: 'left', en: 'Sure! Our best Maths tutor is Mr. Clark. That is spelled C - L - A - R - K.' },
      { speaker: 'Mother', side: 'right', en: 'Does he have a class on Sunday morning at 8:30?' },
      { speaker: 'Staff', side: 'left', en: 'Sunday is full, and 8:30 on Saturday is taken too. However, 9:30 a.m. every Saturday morning is available.' },
      { speaker: 'Mother', side: 'right', en: '9:30 a.m. on Saturday is great! Does my son need to bring anything?' },
      { speaker: 'Staff', side: 'left', en: 'Please tell him to bring his school textbook and a calculator.' }
    ]
  },
  {
    id: 'lf05',
    part: 'IELTS Listening Part 2 • A1+',
    limit: 'ONE WORD AND/OR A NUMBER',
    title: 'Đề 5: Ghi Chú Lịch Thi Cuối Kỳ (Final Exam Instructions)',
    desc: 'Giám thị thông báo quy định phòng thi sáng thứ Hai cho học sinh khối 10.',
    sheetTitle: 'GRADE 10 FINAL EXAM – STUDENT REMINDER',
    rows: [
      { label: '1. Môn thi đầu tiên sáng thứ Hai:', blankId: 'b1', hint: 'Môn Tiếng Anh hay Lịch sử?', answer: 'English', alt: ['english'], explain: 'Môn thi đầu tiên sáng thứ Hai là Tiếng Anh ("your first exam on Monday morning is English").' },
      { label: '2. Phòng thi mới (Exam Room):', prefix: 'Room', blankId: 'b2', hint: 'Chú ý nghe đổi từ phòng 103 sang phòng mới!', answer: '108', alt: [], explain: 'Bẫy đổi phòng: "It was in Room 103, but now it is moved to Room 108."' },
      { label: '3. Có mặt trước giờ thi:', suffix: 'minutes early', blankId: 'b3', hint: 'Điền con số phút (15 hay 50?)', answer: '15', alt: ['fifteen'], explain: 'Phát âm dễ nhầm 15 vs 50: "arrive fifteen minutes early" (15 phút).' },
      { label: '4. Đặt trên bàn thi:', prefix: 'Your student ID', blankId: 'b4', hint: 'Thẻ học sinh: student ID ___', answer: 'card', alt: [], explain: 'Giám thị dặn: "put your student ID card on your desk."' },
      { label: '5. Vật dụng cấm để trên bàn:', prefix: 'Mobile', blankId: 'b5', hint: 'Điện thoại di động: mobile ___', answer: 'phone', alt: ['phones'], explain: 'Bạn phải cất điện thoại vào ba lô: "You must not keep your mobile phone on the desk."' }
    ],
    script: [
      { speaker: 'Supervisor', side: 'left', en: 'Attention please, Grade 10 students! Here are the rules for next week’s final exams.' },
      { speaker: 'Supervisor', side: 'left', en: 'Your first exam on Monday morning is English, and History is on Tuesday.' },
      { speaker: 'Supervisor', side: 'left', en: 'Please note a room change: the English test was in Room 103, but now it is moved to Room 108.' },
      { speaker: 'Supervisor', side: 'left', en: 'All students must arrive at the exam room fifteen minutes early.' },
      { speaker: 'Supervisor', side: 'left', en: 'When you sit down, please put your student ID card on your desk for the invigilator to check.' },
      { speaker: 'Supervisor', side: 'left', en: 'Finally, you must not keep your mobile phone on the desk. Leave it inside your backpack at the front.' }
    ]
  },
  {
    id: 'lf06',
    part: 'IELTS Listening Part 1 • A1+',
    limit: 'ONE WORD AND/OR A NUMBER',
    title: 'Đề 6: Phiếu Báo Để Quên Đồ Ở Trường (School Lost & Found)',
    desc: 'Tuấn đến quầy bảo vệ báo để quên đồ sau giờ ăn trưa. Luyện nghe màu sắc, địa điểm và dãy số điện thoại!',
    sheetTitle: 'CAMPUS LOST & FOUND REPORT FORM',
    rows: [
      { label: '1. Đồ vật bị thất lạc (Lost Item):', prefix: 'A school', blankId: 'b1', hint: 'Chiếc ba lô đi học (1 từ)', answer: 'backpack', alt: ['schoolbag', 'bag'], explain: 'Tuấn nói: "I lost my school backpack during lunch."' },
      { label: '2. Màu sắc (Color):', prefix: 'Dark', blankId: 'b2', hint: 'Màu xanh dương hay màu đen?', answer: 'blue', alt: [], explain: 'Bẫy màu sắc: Dây kéo màu đen nhưng chiếc ba lô màu xanh dương đậm ("dark blue with a black zipper").' },
      { label: '3. Nơi để quên (Last seen at):', prefix: 'The school', blankId: 'b3', hint: 'Khu căng-tin trường (1 từ)', answer: 'canteen', alt: ['cafeteria'], explain: 'Tuấn nhớ ra mình để quên ở căng-tin: "I left it under a chair in the school canteen."' },
      { label: '4. Đồ quan trọng bên trong:', prefix: 'An English', blankId: 'b4', hint: 'Cuốn từ điển tiếng Anh (1 từ)', answer: 'dictionary', alt: [], explain: 'Bên trong có vở Toán và cuốn từ điển tiếng Anh ("an English dictionary").' },
      { label: '5. Số điện thoại liên hệ (Phone):', blankId: 'b5', hint: 'Điền 7 chữ số liền nhau (chú ý double 8!)', answer: '0918842', alt: ['091 8842'], explain: 'Tuấn đọc chậm từng số: "zero - nine - one - double eight - four - two" → 0918842.' }
    ],
    script: [
      { speaker: 'Guard', side: 'left', en: 'Hello there! Did you lose something on campus today?' },
      { speaker: 'Tuan', side: 'right', en: 'Yes, sir. I lost my school backpack during lunch break.' },
      { speaker: 'Guard', side: 'left', en: 'What color is it? Is it black?' },
      { speaker: 'Tuan', side: 'right', en: 'Only the zipper is black. The backpack itself is dark blue.' },
      { speaker: 'Guard', side: 'left', en: 'Where did you last have it? On the sports field?' },
      { speaker: 'Tuan', side: 'right', en: 'No, I went to the school canteen for noodles and left it under a chair there. Inside, there is an English dictionary.' },
      { speaker: 'Guard', side: 'left', en: 'Leave me your phone number. If someone brings it in, I will call you.' },
      { speaker: 'Tuan', side: 'right', en: 'Thank you! My number is zero - nine - one - double eight - four - two.' }
    ]
  },
  {
    id: 'lf07',
    part: 'IELTS Listening Part 1 • A1+',
    limit: 'ONE WORD AND/OR A NUMBER',
    title: 'Đề 7: Ghi Chú Lớp Học Trực Tuyến Kết Hợp (Blended Course Note)',
    desc: 'Cô giáo hướng dẫn học sinh cách đăng nhập nền tảng học trực tuyến của trường.',
    sheetTitle: 'BLENDED ENGLISH COURSE – ONLINE ACCESS GUIDE',
    rows: [
      { label: '1. Thiết bị khuyên dùng (Best device):', prefix: 'A', suffix: 'or tablet', blankId: 'b1', hint: 'Máy tính xách tay (1 từ)', answer: 'laptop', alt: [], explain: 'Cô khuyên dùng "a laptop or tablet" thay vì màn hình điện thoại nhỏ.' },
      { label: '2. Mã lớp đăng nhập (Class Code):', blankId: 'b2', hint: 'Gồm 2 chữ cái + 2 chữ số (VD: EN14)', answer: 'EN14', alt: ['en14'], explain: 'Bẫy 14 vs 40: "E - N - one - four, that is fourteen, not forty!" → EN14.' },
      { label: '3. Ngày học trực tuyến (Online Day):', prefix: 'Every', suffix: 'evening', blankId: 'b3', hint: 'Thứ mấy trong tuần?', answer: 'Thursday', alt: ['thursday'], explain: 'Thứ Ba học trực tiếp trên lớp, còn tối thứ Năm học online ("every Thursday evening").' },
      { label: '4. Thời lượng mỗi buổi (Length):', suffix: 'minutes', blankId: 'b4', hint: 'Điền số phút', answer: '45', alt: ['forty-five'], explain: 'Mỗi tiết online kéo dài 45 phút ("lasts forty-five minutes").' },
      { label: '5. Tài nguyên luyện tập miễn phí:', prefix: 'Practice', blankId: 'b5', hint: 'Các bài đố/trắc nghiệm ngắn (số nhiều)', answer: 'quizzes', alt: ['quiz'], explain: 'Học sinh truy cập từ điển số và "free practice quizzes".' }
    ],
    script: [
      { speaker: 'Teacher', side: 'left', en: 'Before you go home, let me explain how to join our online lessons this month.' },
      { speaker: 'Teacher', side: 'left', en: 'First, please attend using a laptop or tablet so you can read the screen clearly.' },
      { speaker: 'Teacher', side: 'left', en: 'Second, enter our class code: E - N - one - four. Remember, fourteen, not forty!' },
      { speaker: 'Teacher', side: 'left', en: 'We meet in our classroom on Tuesdays, and our online class is every Thursday evening.' },
      { speaker: 'Teacher', side: 'left', en: 'Each online lesson starts at 7:30 p.m. and lasts forty-five minutes.' },
      { speaker: 'Teacher', side: 'left', en: 'On the platform, you can also watch recorded videos and do free practice quizzes anytime.' }
    ]
  },
  {
    id: 'lf08',
    part: 'IELTS Listening Part 2 • A1+',
    limit: 'NO MORE THAN TWO WORDS',
    title: 'Đề 8: Sơ Đồ Tham Quan Khuôn Viên Trường (Campus Tour Directory)',
    desc: 'Luyện dạng Map/Location IELTS Listening Part 2 nhẹ nhàng: Nghe giới từ vị trí (next to, opposite, behind) để điền tên phòng!',
    sheetTitle: 'SCHOOL CAMPUS TOUR – LOCATION DIRECTORY',
    rows: [
      { label: '1. Ngay bên phải cổng trường (Right of the gate):', prefix: 'The', blankId: 'b1', hint: 'Sân trường / sân chơi (1 từ)', answer: 'playground', alt: ['schoolyard'], explain: '"Right next to the school gate on your right is our sunny playground."' },
      { label: '2. Tầng 1 tòa nhà chính (First floor, left side):', prefix: 'The school', blankId: 'b2', hint: 'Nơi bán đồ ăn sáng & nước uống (1 từ)', answer: 'canteen', alt: ['cafeteria'], explain: '"On the first floor on the left, you can smell fresh food from the school canteen."' },
      { label: '3. Đối diện hội trường lớn (Opposite the hall):', prefix: 'The', blankId: 'b3', hint: 'Phòng thí nghiệm khoa học (2 từ)', answer: 'science lab', alt: ['laboratory'], explain: '"Directly opposite the main hall is our modern science lab."' },
      { label: '4. Tầng 2, sát cạnh phòng máy tính:', prefix: 'The', blankId: 'b4', hint: 'Nơi yên tĩnh có 10.000 cuốn sách (1 từ)', answer: 'library', alt: [], explain: '"Go upstairs to the second floor, and next to the computer room is the quiet library."' },
      { label: '5. Phía sau tòa nhà chính (Behind the building):', prefix: 'The', blankId: 'b5', hint: 'Sân thể thao rộng để chơi cầu lông & bóng đá (2 từ)', answer: 'sports field', alt: [], explain: '"Finally, behind the main building is a large green sports field."' }
    ],
    script: [
      { speaker: 'Class Monitor', side: 'left', en: 'Welcome to our high school campus! Let me show you five important places.' },
      { speaker: 'Class Monitor', side: 'left', en: 'First, right next to the school gate on your right is our sunny playground.' },
      { speaker: 'Class Monitor', side: 'left', en: 'Walk into the main building. On the first floor on the left, you can buy snacks at the school canteen.' },
      { speaker: 'Class Monitor', side: 'left', en: 'Walk down the hall. Directly opposite the main hall is our modern science lab for experiments.' },
      { speaker: 'Class Monitor', side: 'left', en: 'Now go upstairs to the second floor. Next to the computer room is the quiet library.' },
      { speaker: 'Class Monitor', side: 'left', en: 'Finally, behind the main building is a large green sports field for football and badminton.' }
    ]
  }
];

/* ==========================================================================
   MODULE 3: 35 BÀI LUYỆN TAI NGẮN BẮT BẪY SỐ, GIỜ, ĐÁNH VẦN & TỰ SỬA LỜI (A1+)
   ========================================================================== */
window.LISTENING_TRAPS = [
  // --- NHÓM 1: SỐ 13/30 & MÃ PHÒNG (numbers - 9 bài) ---
  { id: 'lt01', cat: 'numbers', tag: 'Bẫy 15 vs 50', q: 'Học sinh phải có mặt ở phòng thi sớm bao nhiêu phút? (Chỉ gõ số)', audio: 'Please arrive at the exam room fifteen minutes early. Not fifty, just fifteen minutes.', answer: '15', alt: ['fifteen'], explain: 'Người nói nhấn mạnh "fifteen" (/ˌfɪfˈtiːn/ - trọng âm âm 2 kéo dài) và nhắc rõ "Not fifty" → 15.' },
  { id: 'lt02', cat: 'numbers', tag: 'Bẫy 13 vs 30', q: 'Thầy Hùng ở lại lớp hỗ trợ học sinh trong bao nhiêu phút? (Chỉ gõ số)', audio: 'Every Friday, Mr. Hung stays in the classroom for thirty minutes after school.', answer: '30', alt: ['thirty'], explain: '"thirty" (/ˈθɜː.ti/ - trọng âm âm 1, âm cuối ngắn) → 30 phút.' },
  { id: 'lt03', cat: 'numbers', tag: 'Đổi số phòng', q: 'CLB Tiếng Anh chiều nay họp ở phòng số mấy? (Chỉ gõ số phòng)', audio: 'We usually meet in Room 204, but today we moved to Room 209 because of painting.', answer: '209', alt: ['room 209'], explain: 'Bẫy IELTS kinh điển: Phòng 204 là thường ngày, còn HÔM NAY chuyển sang Phòng 209!' },
  { id: 'lt04', cat: 'numbers', tag: 'Bẫy 14 vs 40', q: 'Có bao nhiêu học sinh đăng ký chuyến dã ngoại? (Chỉ gõ số)', audio: 'Did fourteen students sign up? Oh, let me count again. Actually, forty students signed up!', answer: '40', alt: ['forty'], explain: 'Người nói đếm lại và sửa từ 14 sang "forty students" → 40.' },
  { id: 'lt05', cat: 'numbers', tag: 'Bẫy 12 vs 20', q: 'Học sinh học bao nhiêu môn mỗi học kỳ? (Chỉ gõ số)', audio: 'At our high school, students study twelve different subjects every term.', answer: '12', alt: ['twelve'], explain: '"twelve different subjects" → 12 môn.' },
  { id: 'lt06', cat: 'numbers', tag: 'Bẫy 16 vs 60', q: 'Kệ sách Khoa học ở thư viện có bao nhiêu cuốn sách mới? (Chỉ gõ số)', audio: 'Mrs. Mai just put sixteen new science books on the wooden shelf.', answer: '16', alt: ['sixteen'], explain: '"sixteen" (kéo dài âm -teen) → 16 cuốn.' },
  { id: 'lt07', cat: 'numbers', tag: 'Mã xe buýt', q: 'Minh đi xe buýt số mấy tới trường? (VD: 18)', audio: 'I don’t take Bus 80. I take Bus 18 right in front of my house.', answer: '18', alt: ['bus 18'], explain: 'Không đi xe 80 (eighty), Minh đi xe số 18 (eighteen)!' },
  { id: 'lt08', cat: 'numbers', tag: 'Tầng lầu', q: 'Phòng máy tính nằm ở tầng mấy? (Gõ số: 1, 2 hoặc 3)', audio: 'Is the computer room on the third floor? No, it is on the second floor next to the library.', answer: '2', alt: ['second', '2nd'], explain: 'Người trả lời phủ định tầng 3 và chốt "on the second floor" → tầng 2.' },
  { id: 'lt09', cat: 'numbers', tag: 'Bẫy 17 vs 70', q: 'Bài kiểm tra từ vựng có bao nhiêu câu hỏi? (Chỉ gõ số)', audio: 'Today’s short vocabulary quiz only has seventeen questions.', answer: '17', alt: ['seventeen'], explain: '"seventeen questions" → 17 câu.' },

  // --- NHÓM 2: ĐÁNH VẦN TÊN & MÃ THẺ HỌC SINH (spelling - 9 bài) ---
  { id: 'lt10', cat: 'spelling', tag: 'Đánh vần Họ', q: 'Nghe và gõ chính xác họ của cô giáo tiếng Anh người Anh (Mr./Ms. ___):', audio: 'Our guest English teacher is Ms. Brown. That is spelled B - R - O - W - N.', answer: 'Brown', alt: ['BROWN', 'brown'], explain: 'B - R - O - W - N → Brown.' },
  { id: 'lt11', cat: 'spelling', tag: 'Chữ cái gấp đôi (Double)', q: 'Nghe đánh vần tên tòa nhà thư viện: ___ Hall', audio: 'The exhibition is in Hill Hall. You spell that H - I - double L.', answer: 'Hill', alt: ['HILL', 'hill'], explain: '"double L" nghĩa là 2 chữ L liên tiếp: H - I - L - L → Hill.' },
  { id: 'lt12', cat: 'spelling', tag: 'Mã thẻ học sinh', q: 'Gõ chính xác mã thẻ học sinh của Lan (gồm chữ và số viết liền):', audio: 'My student ID number is S - H - two - zero - five.', answer: 'SH205', alt: ['sh205'], explain: 'S - H - 2 - 0 - 5 → SH205.' },
  { id: 'lt13', cat: 'spelling', tag: 'Đánh vần Tên đường', q: 'Trường học nằm trên đường ___ Street:', audio: 'Our school campus is on Green Street, spelled G - R - double E - N.', answer: 'Green', alt: ['GREEN', 'green'], explain: 'G - R - double E - N → Green.' },
  { id: 'lt14', cat: 'spelling', tag: 'Bẫy A vs E vs I', q: 'Nghe và gõ tên thầy gia sư: Mr. ___', audio: 'Please send your report to Mr. Bell. That is B - E - double L.', answer: 'Bell', alt: ['BELL', 'bell'], explain: 'Chữ E đọc là /iː/: B - E - double L → Bell.' },
  { id: 'lt15', cat: 'spelling', tag: 'Bẫy G vs J', q: 'Gõ tên bạn học sinh quốc tế vừa chuyển vào lớp:', audio: 'Our new classmate is Jane. You spell her name J - A - N - E.', answer: 'Jane', alt: ['JANE', 'jane'], explain: 'J (/dʒeɪ/) khác G (/dʒiː/): J - A - N - E → Jane.' },
  { id: 'lt16', cat: 'spelling', tag: 'Đánh vần tự sửa', q: 'Gõ chính xác mã lớp trực tuyến:', audio: 'Type the code A - K... oh sorry, A - C - three - nine.', answer: 'AC39', alt: ['ac39'], explain: 'Người nói sửa chữ K thành chữ C: A - C - 3 - 9 → AC39.' },
  { id: 'lt17', cat: 'spelling', tag: 'Tên câu lạc bộ', q: 'Nghe đánh vần tên giáo viên hướng dẫn CLB Cờ vua: Mr. ___', audio: 'The Chess Club teacher is Mr. West, spelled W - E - S - T.', answer: 'West', alt: ['WEST', 'west'], explain: 'W - E - S - T → West.' },
  { id: 'lt18', cat: 'spelling', tag: 'Double O', q: 'Nghe đánh vần họ của cô thủ thư mới: Mrs. ___', audio: 'You can ask Mrs. Cook at the front desk. That is C - double O - K.', answer: 'Cook', alt: ['COOK', 'cook'], explain: 'C - double O - K → Cook.' },

  // --- NHÓM 3: GIỜ GIẤC & TỰ SỬA LỜI (time - 9 bài) ---
  { id: 'lt19', cat: 'time', tag: 'Bẫy đổi giờ', q: 'Hai chiếc xe buýt khởi hành đi dã ngoại lúc mấy giờ? (VD: 7:30)', audio: 'Everyone meets at the gate at 7:15, and the buses depart at 7:30.', answer: '7:30', alt: ['7:30 a.m.', '7.30'], explain: '7:15 là giờ tập trung, còn câu hỏi hỏi giờ XE KHỞI HÀNH (depart) → 7:30.' },
  { id: 'lt20', cat: 'time', tag: 'Thứ Ba vs Thứ Năm', q: 'Lớp học bù diễn ra vào thứ mấy? (Gõ tiếng Anh: Tuesday hoặc Thursday)', audio: 'Is the extra Maths class on Tuesday? No, Mr. Hung moved it to Thursday afternoon.', answer: 'Thursday', alt: ['thursday'], explain: 'Tuesday là thứ Ba, nhưng thầy đã chuyển sang "Thursday afternoon" (chiều thứ Năm).' },
  { id: 'lt21', cat: 'time', tag: 'Giờ mở cửa', q: 'Sáng thứ Bảy thư viện mở cửa lúc mấy giờ? (VD: 8:00)', audio: 'On weekdays we open at 7:30, but on Saturday mornings we open at 8:00.', answer: '8:00', alt: ['8:00 a.m.', '8', '8 a.m.'], explain: '7:30 là ngày thường (weekdays), còn sáng thứ Bảy mở lúc 8:00!' },
  { id: 'lt22', cat: 'time', tag: 'Giờ đi ngủ', q: 'Minh luôn soạn cặp sách xong và đi ngủ lúc mấy giờ tối? (VD: 10:30)', audio: 'I finish my homework at 9:45 and go to bed at 10:30 every night.', answer: '10:30', alt: ['10:30 p.m.', '10.30'], explain: '9:45 là giờ làm xong bài tập, 10:30 mới là giờ đi ngủ.' },
  { id: 'lt23', cat: 'time', tag: 'Half past', q: 'Tiết học buổi chiều bắt đầu lúc mấy giờ? (Gõ dạng số, VD: 1:30)', audio: 'Lunch ends at twelve, and our afternoon classes begin at half past one.', answer: '1:30', alt: ['1:30 p.m.', '13:30'], explain: '"half past one" = 1 giờ rưỡi → 1:30.' },
  { id: 'lt24', cat: 'time', tag: 'Quarter to', q: 'Buổi thảo luận nhóm kết thúc lúc mấy giờ? (Gõ dạng số, VD: 4:45)', audio: 'Our English group discussion finishes at a quarter to five.', answer: '4:45', alt: ['4:45 p.m.', '16:45'], explain: '"a quarter to five" = 5 giờ kém 15 phút → 4:45!' },
  { id: 'lt25', cat: 'time', tag: 'Quarter past', q: 'CLB Nhiếp ảnh bắt đầu họp lúc mấy giờ chiều? (Gõ dạng số, VD: 4:15)', audio: 'Please come to the school hall at a quarter past four.', answer: '4:15', alt: ['4:15 p.m.', '16:15'], explain: '"a quarter past four" = 4 giờ 15 phút → 4:15.' },
  { id: 'lt26', cat: 'time', tag: 'Đổi ngày nộp bài', q: 'Hạn chót mới để nộp bài thu hoạch là thứ mấy? (Tiếng Anh)', audio: 'The deadline was Monday, but Ms. Thu gave us one more day until Tuesday.', answer: 'Tuesday', alt: ['tuesday'], explain: 'Cô cho thêm 1 ngày từ thứ Hai sang thứ Ba → Tuesday.' },
  { id: 'lt27', cat: 'time', tag: 'Thời lượng tiết học', q: 'Mỗi tiết học buổi sáng kéo dài bao nhiêu phút? (Chỉ gõ số)', audio: 'Each morning period lasts forty-five minutes, with a twenty-minute break later.', answer: '45', alt: ['forty-five'], explain: '20 phút là giờ giải lao, còn thời lượng mỗi tiết học là 45 phút.' },

  // --- NHÓM 4: GIÁ TIỀN, SĐT & NGÀY THÁNG (money - 8 bài) ---
  { id: 'lt28', cat: 'money', tag: 'Tiền phạt thư viện', q: 'Tiền phạt trả sách trễ mỗi ngày là bao nhiêu đồng? (Chỉ gõ số)', audio: 'If you return a book late, the fine is two thousand VND per day.', answer: '2000', alt: ['2,000'], explain: '"two thousand VND" → 2000.' },
  { id: 'lt29', cat: 'money', tag: 'Số điện thoại có Oh & Double', q: 'Gõ chính xác dãy 7 số điện thoại văn phòng trường:', audio: 'You can call the school office at oh - two - eight - double five - one - nine.', answer: '0285519', alt: ['028 5519'], explain: 'Trong tiếng Anh, chữ "oh" khi đọc số điện thoại là số 0, "double five" là 55 → 0285519.' },
  { id: 'lt30', cat: 'money', tag: 'Giá vé bảo tàng', q: 'Giá vé vào cổng bảo tàng cho học sinh là bao nhiêu đô-la? (Chỉ gõ số)', audio: 'Adult tickets cost ten dollars, but student tickets are only four dollars.', answer: '4', alt: ['four', '$4'], explain: '10 đô là vé người lớn (adult), còn vé học sinh (student) chỉ 4 đô!' },
  { id: 'lt31', cat: 'money', tag: 'Tháng tổ chức giải đấu', q: 'Trường tổ chức giải cờ vua vào tháng nào? (Gõ tên tháng tiếng Anh)', audio: 'We practice in November, and the school holds the chess competition in December.', answer: 'December', alt: ['december'], explain: 'Tháng 11 (November) là luyện tập, còn giải đấu tổ chức vào tháng 12 (December).' },
  { id: 'lt32', cat: 'money', tag: 'Ngày thi chính thức', q: 'Kỳ thi Tiếng Anh diễn ra vào ngày mấy tháng Năm? (Chỉ gõ con số ngày)', audio: 'Our final English exam is on the twelfth of May.', answer: '12', alt: ['12th', 'twelfth'], explain: '"the twelfth of May" → ngày 12 tháng 5.' },
  { id: 'lt33', cat: 'money', tag: 'Bẫy 14th vs 24th', q: 'Triển lãm ảnh mở cửa vào ngày mấy tháng Sáu? (Chỉ gõ con số ngày)', audio: 'Is the photo exhibition on June the fourteenth? No, it is on June the twenty-fourth.', answer: '24', alt: ['24th'], explain: 'Không phải ngày 14, mà là "June the twenty-fourth" → ngày 24.' },
  { id: 'lt34', cat: 'money', tag: 'Giá cuốn vở', q: 'Một cuốn vở ghi chép ở hiệu sách trường giá bao nhiêu nghìn đồng? (VD: 15000)', audio: 'A pen is ten thousand VND, and a thick notebook is fifteen thousand VND.', answer: '15000', alt: ['15,000', '15'], explain: '10.000đ là cây bút, còn cuốn vở dày là 15.000đ (fifteen thousand).' },
  { id: 'lt35', cat: 'money', tag: 'Số điện thoại tự sửa', q: 'Gõ dãy 6 số đuôi điện thoại của anh Khoa (viết liền):', audio: 'My number ends with three - six - seven - two - one... oh wait, two - nine!', answer: '36729', alt: [], qFixed: 'Gõ dãy 5 số đuôi điện thoại của anh Khoa (viết liền):', explain: 'Anh Khoa đọc 3 - 6 - 7 - 2 - 1 rồi sửa số cuối thành "two - nine" → 36729!' }
];

window.LISTENING_TRAPS.forEach(t => {
  if (t.qFixed) {
    t.q = t.qFixed;
    delete t.qFixed;
  }
});

/* ==========================================================================
   MODULE 4: 35 CÂU NGẮN CỐT LÕI CHÉP CHÍNH TẢ CẢ CÂU (CHUẨN A1+ • 7 NGÀY)
   ========================================================================== */
window.SENTENCE_DICTATIONS = [
  // Ngày 1 (5 câu)
  { id: 'sdic01', day: 'Ngày 1', en: 'I brush my teeth and put on my school uniform.', vi: 'Tôi đánh răng và mặc đồng phục trường.' },
  { id: 'sdic02', day: 'Ngày 1', en: 'I usually arrive at school at six fifty.', vi: 'Tôi thường đến trường lúc 6 giờ 50.' },
  { id: 'sdic03', day: 'Ngày 1', en: 'Each morning period lasts forty-five minutes.', vi: 'Mỗi tiết học buổi sáng kéo dài 45 phút.' },
  { id: 'sdic04', day: 'Ngày 1', en: 'In class, I pay attention to the teachers.', vi: 'Trong lớp, tôi chú ý nghe các thầy cô giảng bài.' },
  { id: 'sdic05', day: 'Ngày 1', en: 'After dinner, I do my homework and pack my schoolbag.', vi: 'Sau bữa tối, tôi làm bài tập về nhà và soạn cặp sách.' },

  // Ngày 2 (5 câu)
  { id: 'sdic06', day: 'Ngày 2', en: 'I am really interested in learning foreign languages.', vi: 'Tôi thực sự yêu thích việc học ngoại ngữ.' },
  { id: 'sdic07', day: 'Ngày 2', en: 'Ms. Lan is very patient with beginners like me.', vi: 'Cô Lan rất kiên nhẫn với những người mới bắt đầu như tôi.' },
  { id: 'sdic08', day: 'Ngày 2', en: 'She smiles and explains the rule on the whiteboard.', vi: 'Cô mỉm cười và giải thích quy tắc trên bảng trắng.' },
  { id: 'sdic09', day: 'Ngày 2', en: 'I spend extra time practicing Maths exercises at home.', vi: 'Tôi dành thêm thời gian luyện bài tập Toán ở nhà.' },
  { id: 'sdic10', day: 'Ngày 2', en: 'Our teacher was very proud of our hard work.', vi: 'Cô giáo rất tự hào về sự chăm chỉ của nhóm chúng tôi.' },

  // Ngày 3 (5 câu)
  { id: 'sdic11', day: 'Ngày 3', en: 'The school library is on the second floor.', vi: 'Thư viện trường nằm ở trên tầng hai.' },
  { id: 'sdic12', day: 'Ngày 3', en: 'Students must show their student ID card to the librarian.', vi: 'Học sinh phải xuất trình thẻ học sinh cho cô thủ thư.' },
  { id: 'sdic13', day: 'Ngày 3', en: 'Each student can borrow up to three books.', vi: 'Mỗi học sinh có thể mượn tối đa ba cuốn sách.' },
  { id: 'sdic14', day: 'Ngày 3', en: 'Students must keep quiet and follow the library rules.', vi: 'Học sinh phải giữ trật tự và tuân theo nội quy thư viện.' },
  { id: 'sdic15', day: 'Ngày 3', en: 'We use free computers to search for information.', vi: 'Chúng tôi dùng máy tính miễn phí để tìm kiếm thông tin.' },

  // Ngày 4 (5 câu)
  { id: 'sdic16', day: 'Ngày 4', en: 'Students can sign up for two clubs each semester.', vi: 'Học sinh có thể đăng ký hai câu lạc bộ mỗi học kỳ.' },
  { id: 'sdic17', day: 'Ngày 4', en: 'Joining a school club helps you make new friends.', vi: 'Tham gia câu lạc bộ ở trường giúp bạn kết bạn mới.' },
  { id: 'sdic18', day: 'Ngày 4', en: 'The club organizes a small photo exhibition in the hall.', vi: 'Câu lạc bộ tổ chức một triển lãm ảnh nhỏ tại hội trường.' },
  { id: 'sdic19', day: 'Ngày 4', en: 'The Chess Club meets twice a week in the library.', vi: 'Câu lạc bộ Cờ vua sinh hoạt hai lần một tuần ở thư viện.' },
  { id: 'sdic20', day: 'Ngày 4', en: 'Every December, the school holds a friendly chess competition.', vi: 'Mỗi tháng Mười Hai, trường tổ chức một cuộc thi cờ vua giao hữu.' },

  // Ngày 5 (5 câu)
  { id: 'sdic21', day: 'Ngày 5', en: 'Having a clear study plan makes exam preparation easier.', vi: 'Có kế hoạch học tập rõ ràng giúp việc chuẩn bị thi dễ hơn.' },
  { id: 'sdic22', day: 'Ngày 5', en: 'Next week, my class is going to take five exams.', vi: 'Tuần tới, lớp tôi sẽ tham dự năm bài thi.' },
  { id: 'sdic23', day: 'Ngày 5', en: 'During my short break, I stay away from my phone.', vi: 'Trong giờ nghỉ ngắn, tôi tránh xa chiếc điện thoại của mình.' },
  { id: 'sdic24', day: 'Ngày 5', en: 'I use small flashcards to revise vocabulary before sleeping.', vi: 'Tôi dùng thẻ từ nhỏ để ôn từ vựng trước khi đi ngủ.' },
  { id: 'sdic25', day: 'Ngày 5', en: 'I am confident that I will pass all my exams.', vi: 'Tôi tự tin rằng mình sẽ thi đỗ tất cả các kỳ thi.' },

  // Ngày 6 (5 câu)
  { id: 'sdic26', day: 'Ngày 6', en: 'Last Friday, my class went on a school field trip.', vi: 'Thứ Sáu tuần trước, lớp tôi đã đi tham quan thực tế.' },
  { id: 'sdic27', day: 'Ngày 6', en: 'Ms. Thu checked the attendance list at the school gate.', vi: 'Cô Thu đã kiểm tra danh sách điểm danh ở cổng trường.' },
  { id: 'sdic28', day: 'Ngày 6', en: 'A friendly tour guide told stories about ancient tools.', vi: 'Một hướng dẫn viên thân thiện đã kể chuyện về các công cụ cổ.' },
  { id: 'sdic29', day: 'Ngày 6', en: 'We had a picnic lunch under the tall green trees.', vi: 'Chúng tôi đã ăn trưa dã ngoại dưới những tán cây xanh cao.' },
  { id: 'sdic30', day: 'Ngày 6', en: 'School trips are a wonderful way to learn outside the classroom.', vi: 'Dã ngoại trường học là cách tuyệt vời để học bên ngoài lớp học.' },

  // Ngày 7 (5 câu)
  { id: 'sdic31', day: 'Ngày 7', en: 'Online classes offer great flexibility and save travel time.', vi: 'Lớp học trực tuyến mang lại sự linh hoạt lớn và tiết kiệm thời gian đi lại.' },
  { id: 'sdic32', day: 'Ngày 7', en: 'A weak internet connection can suddenly stop an online lesson.', vi: 'Kết nối mạng yếu có thể đột ngột làm dừng buổi học trực tuyến.' },
  { id: 'sdic33', day: 'Ngày 7', en: 'Traditional classrooms provide strong face-to-face interaction.', vi: 'Lớp học truyền thống mang lại sự tương tác trực tiếp mạnh mẽ.' },
  { id: 'sdic34', day: 'Ngày 7', en: 'Teachers can notice confused students and give immediate feedback.', vi: 'Giáo viên có thể nhận ra học sinh bối rối và phản hồi ngay lập tức.' },
  { id: 'sdic35', day: 'Ngày 7', en: 'Going to school every day helps students develop social skills.', vi: 'Đi học mỗi ngày giúp học sinh phát triển kỹ năng xã hội.' }
];
