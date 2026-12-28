/* ==========================================================================
   PHÒNG LUYỆN NGHE PHẦN 1: 14 BÀI HỘI THOẠI & ĐỘC THOẠI 5 BƯỚC (CHUẨN A1 → A1+)
   Thiết kế câu ngắn gọn (7–13 từ/câu), từ vựng quen thuộc bám sát 7 ngày học
   chủ đề School để người học trình độ A1+ nghe rõ ràng, tự tin, không bị ngợp.
   ========================================================================== */

window.SCHOOL_DIALOGUES = [
  {
    id: 'sd01', topic: 'school', level: 'A1', day: 'Ngày 1', icon: '⏰',
    title: 'Bài 1: Buổi sáng đến trường của Minh',
    context: 'Minh kể cho Hoa nghe lịch dậy lúc 6:00 sáng, mặc đồng phục và đến trường lúc 6:50.',
    lines: [
      { speaker: 'Hoa', side: 'left', en: 'Good morning, Minh! What time do you usually wake up on school days?', vi: 'Chào buổi sáng Minh! Ngày đi học cậu thường thức dậy lúc mấy giờ?' },
      { speaker: 'Minh', side: 'right', en: 'I wake up at 6:00 a.m. and put on my school uniform.', vi: 'Mình dậy lúc 6 giờ sáng và mặc đồng phục trường.' },
      { speaker: 'Hoa', side: 'left', en: 'Is your house far from our school?', vi: 'Nhà cậu có xa trường mình không?' },
      { speaker: 'Minh', side: 'right', en: 'It takes twenty minutes, so I arrive at school at 6:50 a.m.', vi: 'Mất khoảng 20 phút nên mình đến trường lúc 6 giờ 50 sáng.' },
      { speaker: 'Hoa', side: 'left', en: 'That is ten minutes before the first bell rings at 7:00 a.m.!', vi: 'Vậy là sớm hơn 10 phút trước khi chuông đầu tiên reo lúc 7 giờ sáng!' },
      { speaker: 'Minh', side: 'right', en: 'Yes! I like greeting my classmates and taking out my textbooks early.', vi: 'Đúng rồi! Mình thích chào các bạn cùng lớp và lấy sách giáo khoa ra sớm.' }
    ],
    blanks: [
      { lineIdx: 1, answer: 'school uniform' },
      { lineIdx: 3, answer: 'arrive at' },
      { lineIdx: 4, answer: 'first bell' },
      { lineIdx: 5, answer: 'classmates' },
      { lineIdx: 5, answer: 'textbooks' }
    ],
    questions: [
      { type: 'mcq', q: '1. Minh thức dậy lúc mấy giờ vào các ngày đi học?', options: ['6:00 a.m.', '6:50 a.m.', '7:00 a.m.'], answer: '6:00 a.m.', explain: 'Ở câu 2, Minh nói: "I wake up at 6:00 a.m. and put on my school uniform."' },
      { type: 'tf', q: '2. Đúng hay Sai: Minh đến trường muộn sau khi chuông reo.', options: ['Đúng (True)', 'Sai (False)'], answer: 'Sai (False)', explain: 'Sai. Minh đến trường lúc 6:50, sớm hơn 10 phút trước tiếng chuông lúc 7:00.' },
      { type: 'short', q: '3. Từ nhà Minh đến trường mất bao nhiêu phút? (Chỉ điền số hoặc từ, VD: 20)', answer: '20', alt: ['twenty', '20 minutes', 'twenty minutes'], explain: 'Ở câu 4, Minh nói: "It takes twenty minutes..."' }
    ],
    highlights: ['school uniform', 'arrive at school', 'first bell', 'classmates', 'textbooks']
  },
  {
    id: 'sd02', topic: 'school', level: 'A1', day: 'Ngày 1', icon: '🏸',
    title: 'Bài 2: Giờ ra chơi ở căng-tin & Đánh cầu lông',
    context: 'Nam và Minh rủ nhau xuống căng-tin giờ giải lao và hẹn chơi cầu lông chiều thứ Năm.',
    lines: [
      { speaker: 'Nam', side: 'left', en: 'The second period is finally over! Now we have a twenty-minute break time.', vi: 'Tiết học thứ hai cuối cùng cũng xong! Giờ tụi mình có 20 phút ra chơi.' },
      { speaker: 'Minh', side: 'right', en: 'Let’s go to the school canteen to buy cold water and a snack.', vi: 'Cùng xuống căng-tin trường mua nước mát và đồ ăn nhẹ đi.' },
      { speaker: 'Nam', side: 'left', en: 'Good idea. By the way, are you free after class this afternoon?', vi: 'Ý hay đấy. À này, chiều nay tan học cậu có rảnh không?' },
      { speaker: 'Minh', side: 'right', en: 'Yes! Today is Thursday, so I stay at school to play badminton.', vi: 'Có chứ! Hôm nay là thứ Năm nên mình ở lại trường đánh cầu lông.' },
      { speaker: 'Nam', side: 'left', en: 'Where do you usually play? In the schoolyard?', vi: 'Cậu thường chơi ở đâu? Ở sân trường hả?' },
      { speaker: 'Minh', side: 'right', en: 'No, we play on the sports field behind the main building until 5:00 p.m.', vi: 'Không, tụi mình chơi trên sân thể thao phía sau tòa nhà chính đến 5 giờ chiều.' }
    ],
    blanks: [
      { lineIdx: 0, answer: 'break time' },
      { lineIdx: 1, answer: 'school canteen' },
      { lineIdx: 3, answer: 'Thursday' },
      { lineIdx: 5, answer: 'sports field' },
      { lineIdx: 5, answer: '5:00 p.m.' }
    ],
    questions: [
      { type: 'mcq', q: '1. Hai bạn xuống căng-tin để mua gì?', options: ['Nước mát và đồ ăn nhẹ', 'Sách giáo khoa và vở', 'Vợt cầu lông mới'], answer: 'Nước mát và đồ ăn nhẹ', explain: 'Câu 2: "to buy cold water and a snack."' },
      { type: 'mcq', q: '2. Minh chơi cầu lông ở đâu? (Chú ý bẫy Nam hỏi sân trường nhưng Minh sửa lại!)', options: ['Ở sân trường (schoolyard)', 'Trên sân thể thao (sports field)', 'Trong hội trường (school hall)'], answer: 'Trên sân thể thao (sports field)', explain: 'Bẫy IELTS: Nam đoán "schoolyard" nhưng Minh trả lời "No, we play on the sports field".' },
      { type: 'short', q: '3. Giờ ra chơi của hai bạn kéo dài bao nhiêu phút? (Điền số)', answer: '20', alt: ['twenty', '20 minutes', 'twenty minutes'], explain: 'Câu 1: "a twenty-minute break time."' }
    ],
    highlights: ['break time', 'school canteen', 'sports field']
  },
  {
    id: 'sd03', topic: 'school', level: 'A1', day: 'Ngày 2', icon: '👩‍🏫',
    title: 'Bài 3: Tiết Tiếng Anh của cô Lan',
    context: 'Mai chia sẻ vì sao cô Lan giúp bạn ấy tự tin nói tiếng Anh trước lớp.',
    lines: [
      { speaker: 'Tuan', side: 'left', en: 'Which subject do you like best this term, Mai?', vi: 'Học kỳ này cậu thích môn học nào nhất vậy Mai?' },
      { speaker: 'Mai', side: 'right', en: 'My favorite subject is English because I am interested in foreign languages.', vi: 'Môn yêu thích của mình là Tiếng Anh vì mình thích học ngoại ngữ.' },
      { speaker: 'Tuan', side: 'left', en: 'I feel nervous when I speak English. What if I make a mistake?', vi: 'Mình thấy run khi nói tiếng Anh lắm. Nhỡ mình mắc lỗi thì sao?' },
      { speaker: 'Mai', side: 'right', en: 'Don’t worry! Ms. Lan is very patient with beginners.', vi: 'Đừng lo! Cô Lan rất kiên nhẫn với những bạn mới bắt đầu.' },
      { speaker: 'Tuan', side: 'left', en: 'What does she do when a student says a word wrong?', vi: 'Cô làm gì khi học sinh phát âm sai một từ?' },
      { speaker: 'Mai', side: 'right', en: 'She never gets angry. She smiles and explains it clearly on the whiteboard.', vi: 'Cô không bao giờ giận. Cô mỉm cười và giải thích rõ ràng trên bảng trắng.' }
    ],
    blanks: [
      { lineIdx: 1, answer: 'interested in' },
      { lineIdx: 2, answer: 'make a mistake' },
      { lineIdx: 3, answer: 'patient with' },
      { lineIdx: 5, answer: 'explains' },
      { lineIdx: 5, answer: 'whiteboard' }
    ],
    questions: [
      { type: 'mcq', q: '1. Môn học yêu thích nhất của Mai là gì?', options: ['Tiếng Anh', 'Toán', 'Lịch sử'], answer: 'Tiếng Anh', explain: 'Câu 2: "My favorite subject is English..."' },
      { type: 'tf', q: '2. Đúng hay Sai: Cô Lan nổi giận khi học sinh mắc lỗi phát âm.', options: ['Đúng (True)', 'Sai (False)'], answer: 'Sai (False)', explain: 'Sai. Mai nói ở câu 6: "She never gets angry. She smiles and explains it clearly..."' },
      { type: 'short', q: '3. Cô Lan viết lời giải thích rõ ràng lên đâu? (1 từ tiếng Anh)', answer: 'whiteboard', alt: ['the whiteboard'], explain: 'Câu 6: "...explains it clearly on the whiteboard."' }
    ],
    highlights: ['subject', 'interested in', 'make a mistake', 'patient with', 'beginners', 'whiteboard']
  },
  {
    id: 'sd04', topic: 'school', level: 'A1', day: 'Ngày 2', icon: '📐',
    title: 'Bài 4: Giờ phụ đạo Toán của thầy Hùng & Dự án Địa lý',
    context: 'Tuấn rủ Mai ở lại hỏi bài thầy Hùng chiều thứ Sáu và khen tấm poster Địa lý.',
    lines: [
      { speaker: 'Mai', side: 'left', en: 'Maths is quite hard for me. Long formulas always confuse me.', vi: 'Môn Toán khá khó với mình. Các công thức dài luôn làm mình bối rối.' },
      { speaker: 'Tuan', side: 'right', en: 'You should ask Mr. Hung for help after school on Friday.', vi: 'Cậu nên nhờ thầy Hùng giúp sau giờ học vào thứ Sáu.' },
      { speaker: 'Mai', side: 'left', en: 'Really? He looks quite strict in class!', vi: 'Thật hả? Trong lớp trông thầy có vẻ khá nghiêm khắc mà!' },
      { speaker: 'Tuan', side: 'right', en: 'He only looks strict at first, but he has a great sense of humor.', vi: 'Thoạt nhìn thầy nghiêm thế thôi, chứ thầy có khiếu hài hước tuyệt vời lắm.' },
      { speaker: 'Mai', side: 'left', en: 'That’s great! He stays in the classroom for thirty minutes every Friday, right?', vi: 'Tuyệt quá! Thứ Sáu nào thầy cũng ở lại lớp 30 phút đúng không?' },
      { speaker: 'Tuan', side: 'right', en: 'Yes! And congratulations on your high mark for the Geography poster!', vi: 'Đúng rồi! Và chúc mừng cậu đạt điểm cao cho tấm poster Địa lý nhé!' }
    ],
    blanks: [
      { lineIdx: 1, answer: 'for help' },
      { lineIdx: 2, answer: 'strict' },
      { lineIdx: 3, answer: 'sense of humor' },
      { lineIdx: 4, answer: 'thirty minutes' },
      { lineIdx: 5, answer: 'high mark' }
    ],
    questions: [
      { type: 'mcq', q: '1. Tính cách thật sự của thầy Hùng như thế nào?', options: ['Rất khó tính và không giúp học sinh', 'Trông nghiêm khắc nhưng hài hước và sẵn lòng giúp đỡ', 'Chỉ dạy môn Địa lý'], answer: 'Trông nghiêm khắc nhưng hài hước và sẵn lòng giúp đỡ', explain: 'Câu 4: "He only looks strict at first, but he has a great sense of humor."' },
      { type: 'short', q: '2. Thầy Hùng ở lại lớp hỗ trợ học sinh vào chiều thứ mấy? (Tiếng Anh)', answer: 'Friday', alt: ['Fridays', 'on Friday'], explain: 'Câu 2 & 5: "...after school on Friday."' },
      { type: 'tf', q: '3. Đúng hay Sai: Mai đạt điểm cao cho tấm poster môn Địa lý.', options: ['Đúng (True)', 'Sai (False)'], answer: 'Đúng (True)', explain: 'Đúng. Tuấn khen ở câu cuối: "congratulations on your high mark for the Geography poster!"' }
    ],
    highlights: ['ask someone for help', 'strict', 'sense of humor', 'classroom']
  },
  {
    id: 'sd05', topic: 'school', level: 'A1', day: 'Ngày 3', icon: '📚',
    title: 'Bài 5: Mượn sách tại Thư viện tầng 2 cùng cô Mai',
    context: 'IELTS Part 1 Style: Học sinh mới hỏi cô thủ thư Mai cách mượn sách và thời hạn trả.',
    lines: [
      { speaker: 'Student', side: 'left', en: 'Excuse me, Mrs. Mai. I am a new student. Can I borrow these two English books?', vi: 'Xin lỗi cô Mai ạ. Em là học sinh mới. Em có thể mượn hai cuốn sách tiếng Anh này không ạ?' },
      { speaker: 'Mrs. Mai', side: 'right', en: 'Of course! Please show me your student ID card at the front desk.', vi: 'Tất nhiên rồi! Em hãy xuất trình thẻ học sinh tại quầy thủ thư nhé.' },
      { speaker: 'Student', side: 'left', en: 'Here it is. How many books can I borrow at one time?', vi: 'Dạ thẻ đây ạ. Mỗi lần em được mượn tối đa bao nhiêu cuốn sách ạ?' },
      { speaker: 'Mrs. Mai', side: 'right', en: 'You can borrow up to three books and keep them for two weeks.', vi: 'Em có thể mượn tối đa ba cuốn và giữ trong vòng hai tuần.' },
      { speaker: 'Student', side: 'left', en: 'Is the library open on weekends too?', vi: 'Thư viện có mở cửa vào cuối tuần không hả cô?' },
      { speaker: 'Mrs. Mai', side: 'right', en: 'We are open on Saturday mornings from 8:00 a.m. to 11:30 a.m., and closed on Sundays.', vi: 'Thư viện mở sáng thứ Bảy từ 8:00 đến 11:30 sáng, và đóng cửa vào Chủ nhật.' }
    ],
    blanks: [
      { lineIdx: 0, answer: 'borrow' },
      { lineIdx: 1, answer: 'student ID card' },
      { lineIdx: 1, answer: 'front desk' },
      { lineIdx: 3, answer: 'three books' },
      { lineIdx: 3, answer: 'two weeks' }
    ],
    questions: [
      { type: 'short', q: '1. Học sinh cần xuất trình giấy tờ gì để mượn sách? ( tối đa 3 từ)', answer: 'student ID card', alt: ['ID card'], explain: 'Câu 2: "Please show me your student ID card..."' },
      { type: 'short', q: '2. Mỗi học sinh được giữ sách mượn trong bao lâu? (VD: two weeks)', answer: 'two weeks', alt: ['2 weeks'], explain: 'Câu 4: "...and keep them for two weeks."' },
      { type: 'mcq', q: '3. Sáng thứ Bảy thư viện đóng cửa lúc mấy giờ?', options: ['8:00 a.m.', '11:30 a.m.', '5:00 p.m.'], answer: '11:30 a.m.', explain: 'Câu 6: "open on Saturday mornings from 8:00 a.m. to 11:30 a.m."' }
    ],
    highlights: ['borrow a book', 'student ID card', 'front desk', 'library']
  },
  {
    id: 'sd06', topic: 'school', level: 'A1', day: 'Ngày 3', icon: '🤫',
    title: 'Bài 6: Nội quy phòng đọc & Tiền phạt trả sách muộn',
    context: 'Cô thủ thư nhắc học sinh về chế độ im lặng, cấm đồ ăn và quy định dùng máy tính.',
    lines: [
      { speaker: 'Mrs. Mai', side: 'left', en: 'Welcome to the reading room! Before you go in, please turn your phone to silent mode.', vi: 'Chào mừng em tới phòng đọc! Trước khi vào, vui lòng chuyển điện thoại sang chế độ im lặng.' },
      { speaker: 'Student', side: 'right', en: 'Sure, I just turned it off. Can I bring my orange juice to the study table?', vi: 'Dạ vâng, em vừa tắt chuông rồi. Em có được mang nước cam vào bàn học không ạ?' },
      { speaker: 'Mrs. Mai', side: 'left', en: 'Sorry, food and drinks are not allowed because spills can damage the books.', vi: 'Xin lỗi em, đồ ăn và thức uống không được phép mang vào vì đổ ra sẽ làm hỏng sách.' },
      { speaker: 'Student', side: 'right', en: 'I understand. Can I use the computers next to the window?', vi: 'Dạ em hiểu rồi. Em dùng máy tính cạnh cửa sổ được không ạ?' },
      { speaker: 'Mrs. Mai', side: 'left', en: 'Yes, you can search for information for school projects, but no video games.', vi: 'Được chứ, em có thể tìm thông tin làm bài tập, nhưng không được chơi điện tử.' },
      { speaker: 'Student', side: 'right', en: 'Thank you! And I will return my books on time so I don’t pay a fine.', vi: 'Em cảm ơn cô! Và em sẽ trả sách đúng hạn để không phải nộp tiền phạt.' }
    ],
    blanks: [
      { lineIdx: 0, answer: 'silent mode' },
      { lineIdx: 2, answer: 'damage' },
      { lineIdx: 4, answer: 'search for' },
      { lineIdx: 5, answer: 'return' },
      { lineIdx: 5, answer: 'pay a fine' }
    ],
    questions: [
      { type: 'tf', q: '1. Đúng hay Sai: Học sinh được mang nước cam vào bàn đọc sách.', options: ['Đúng (True)', 'Sai (False)'], answer: 'Sai (False)', explain: 'Sai. Cô Mai nói: "food and drinks are not allowed because spills can damage the books."' },
      { type: 'mcq', q: '2. Học sinh được dùng máy tính thư viện vào mục đích gì?', options: ['Chơi game giải trí giờ ra chơi', 'Tìm kiếm thông tin cho dự án học tập', 'Gọi điện nói chuyện với bạn'], answer: 'Tìm kiếm thông tin cho dự án học tập', explain: 'Câu 5: "you can search for information for school projects, but no video games."' },
      { type: 'short', q: '3. Nếu trả sách trễ hạn, học sinh phải nộp cái gì? (1 từ tiếng Anh: pay a ___)', answer: 'fine', alt: ['a fine'], explain: 'Câu cuối: "...so I don’t pay a fine."' }
    ],
    highlights: ['turn to silent mode', 'search for information', 'return', 'pay a fine']
  },
  {
    id: 'sd07', topic: 'school', level: 'A1', day: 'Ngày 4', icon: '🗣️',
    title: 'Bài 7: Đăng ký CLB Nói Tiếng Anh cùng anh Khoa',
    context: 'Lan gặp anh Khoa (trưởng CLB) để đăng ký CLB Nói Tiếng Anh chiều thứ Tư tại Phòng 204.',
    lines: [
      { speaker: 'Lan', side: 'left', en: 'Hi Khoa! I want to sign up for the English Speaking Club this semester.', vi: 'Chào anh Khoa! Học kỳ này em muốn đăng ký tham gia CLB Nói Tiếng Anh.' },
      { speaker: 'Khoa', side: 'right', en: 'Welcome, Lan! Joining our club is completely free for all students.', vi: 'Chào mừng Lan! Tham gia câu lạc bộ của tụi anh hoàn toàn miễn phí cho mọi học sinh.' },
      { speaker: 'Lan', side: 'left', en: 'When and where do club members meet every week?', vi: 'Các thành viên câu lạc bộ sinh hoạt vào lúc nào và ở đâu mỗi tuần ạ?' },
      { speaker: 'Khoa', side: 'right', en: 'We meet every Wednesday afternoon at 4:15 p.m. in Room 204.', vi: 'Tụi mình họp vào mỗi chiều thứ Tư lúc 4 giờ 15 tại Phòng 204.' },
      { speaker: 'Lan', side: 'left', en: 'I am a little shy when speaking English. Is that okay?', vi: 'Em hơi nhút nhát khi nói tiếng Anh. Như vậy có sao không anh?' },
      { speaker: 'Khoa', side: 'right', en: 'Shy students are very welcome! We play fun vocabulary games and support each other.', vi: 'Các bạn nhút nhát rất được chào đón! Tụi mình chơi trò từ vựng vui nhộn và hỗ trợ nhau.' }
    ],
    blanks: [
      { lineIdx: 0, answer: 'sign up for' },
      { lineIdx: 1, answer: 'free' },
      { lineIdx: 3, answer: 'Wednesday' },
      { lineIdx: 3, answer: 'Room 204' },
      { lineIdx: 5, answer: 'vocabulary games' }
    ],
    questions: [
      { type: 'short', q: '1. CLB Nói Tiếng Anh sinh hoạt ở phòng số mấy? (Chỉ điền số hoặc Room + số)', answer: '204', alt: ['Room 204', 'room 204'], explain: 'Câu 4: "in Room 204."' },
      { type: 'mcq', q: '2. Phí tham gia câu lạc bộ là bao nhiêu?', options: ['Miễn phí (Free)', '20.000đ mỗi tháng', '50.000đ mỗi học kỳ'], answer: 'Miễn phí (Free)', explain: 'Câu 2: "Joining our club is completely free..."' },
      { type: 'mcq', q: '3. CLB sinh hoạt vào chiều thứ mấy hằng tuần?', options: ['Thứ Ba', 'Thứ Tư', 'Thứ Sáu'], answer: 'Thứ Tư', explain: 'Câu 4: "every Wednesday afternoon at 4:15 p.m."' }
    ],
    highlights: ['sign up for', 'club leader']
  },
  {
    id: 'sd08', topic: 'school', level: 'A1+', day: 'Ngày 4', icon: '📷',
    title: 'Bài 8: CLB Nhiếp ảnh, CLB Tình nguyện & Giải Cờ vua',
    context: 'Hai bạn chọn thêm câu lạc bộ thứ hai trong học kỳ và bàn về triển lãm ảnh ở hội trường.',
    lines: [
      { speaker: 'Nam', side: 'left', en: 'Each student can join up to two clubs. Which second club will you choose, Lan?', vi: 'Mỗi học sinh được tham gia tối đa 2 câu lạc bộ. Cậu định chọn CLB thứ hai nào vậy Lan?' },
      { speaker: 'Lan', side: 'right', en: 'I like the Photography Club on Fridays, but I don’t have an expensive camera.', vi: 'Mình thích CLB Nhiếp ảnh chiều thứ Sáu, nhưng mình không có máy ảnh đắt tiền.' },
      { speaker: 'Nam', side: 'left', en: 'A smartphone is completely fine! They also hold a photo exhibition in the school hall.', vi: 'Dùng điện thoại thông minh là ổn hoàn toàn! Họ còn mở triển lãm ảnh ở hội trường nữa.' },
      { speaker: 'Lan', side: 'right', en: 'Awesome! What about you? Did you join the Chess Club?', vi: 'Tuyệt quá! Còn cậu thì sao? Cậu đăng ký CLB Cờ vua hả?' },
      { speaker: 'Nam', side: 'left', en: 'Yes, we practice twice a week for the chess competition in December.', vi: 'Ừ, tụi mình luyện tập 2 lần một tuần cho giải cờ vua vào tháng Mười Hai.' },
      { speaker: 'Lan', side: 'right', en: 'My brother is in the Volunteer Club. On Sundays, they collect old books for rural kids.', vi: 'Anh trai mình ở CLB Tình nguyện. Chủ nhật hằng tuần họ quyên góp sách cũ cho trẻ em vùng quê.' }
    ],
    blanks: [
      { lineIdx: 0, answer: 'two clubs' },
      { lineIdx: 2, answer: 'smartphone' },
      { lineIdx: 2, answer: 'photo exhibition' },
      { lineIdx: 4, answer: 'twice a week' },
      { lineIdx: 5, answer: 'old books' }
    ],
    questions: [
      { type: 'tf', q: '1. Đúng hay Sai: Phải mua máy ảnh chuyên nghiệp mới được vào CLB Nhiếp ảnh.', options: ['Đúng (True)', 'Sai (False)'], answer: 'Sai (False)', explain: 'Sai. Câu 3: "A smartphone is completely fine!"' },
      { type: 'short', q: '2. Giải đấu cờ vua của trường được tổ chức vào tháng nào? (Tiếng Anh)', answer: 'December', alt: ['in December'], explain: 'Câu 5: "...for the chess competition in December."' },
      { type: 'mcq', q: '3. CLB Tình nguyện quyên góp vật gì vào sáng Chủ nhật?', options: ['Quần áo đồng phục mới', 'Sách cũ cho trẻ em vùng quê', 'Máy tính cũ'], answer: 'Sách cũ cho trẻ em vùng quê', explain: 'Câu 6: "they collect old books for rural kids."' }
    ],
    highlights: ['photo exhibition', 'twice a week', 'competition']
  },
  {
    id: 'sd09', topic: 'school', level: 'A1+', day: 'Ngày 5', icon: '📅',
    title: 'Bài 9: Kế hoạch ôn thi cuối kỳ không bị xao nhãng',
    context: 'Hoa chỉ cho Tuấn cách chia thời gian ôn 2 môn mỗi tối và tránh xa điện thoại.',
    lines: [
      { speaker: 'Tuan', side: 'left', en: 'Final exams are next week, and I feel quite stressed! How do you revise, Hoa?', vi: 'Tuần sau thi cuối kỳ rồi mà mình thấy căng thẳng quá! Cậu ôn bài thế nào vậy Hoa?' },
      { speaker: 'Hoa', side: 'right', en: 'Two weeks ago, I created a clear study plan and put it above my desk.', vi: 'Hai tuần trước, mình đã lập một kế hoạch học tập rõ ràng và dán phía trên bàn học.' },
      { speaker: 'Tuan', side: 'left', en: 'How many subjects do you study each evening?', vi: 'Mỗi buổi tối cậu ôn bao nhiêu môn?' },
      { speaker: 'Hoa', side: 'right', en: 'I study two subjects for forty-five minutes each, with a ten-minute break.', vi: 'Mình học 2 môn, mỗi môn 45 phút và nghỉ giải lao 10 phút ở giữa.' },
      { speaker: 'Tuan', side: 'left', en: 'Do you check social media during your break?', vi: 'Trong lúc nghỉ giải lao cậu có lướt mạng xã hội không?' },
      { speaker: 'Hoa', side: 'right', en: 'Never! Social media is too distracting, so I stay away from my phone and drink water.', vi: 'Không bao giờ! Mạng xã hội gây xao nhãng lắm nên mình tránh xa điện thoại và uống nước thôi.' }
    ],
    blanks: [
      { lineIdx: 1, answer: 'study plan' },
      { lineIdx: 3, answer: 'forty-five' },
      { lineIdx: 3, answer: 'ten-minute' },
      { lineIdx: 5, answer: 'distracting' },
      { lineIdx: 5, answer: 'stay away from' }
    ],
    questions: [
      { type: 'mcq', q: '1. Hoa lập kế hoạch ôn tập từ khi nào?', options: ['Hai ngày trước', 'Hai tuần trước', 'Tối hôm qua'], answer: 'Hai tuần trước', explain: 'Câu 2: "Two weeks ago, I created a clear study plan..."' },
      { type: 'tf', q: '2. Đúng hay Sai: Hoa lướt mạng xã hội trong 10 phút giải lao.', options: ['Đúng (True)', 'Sai (False)'], answer: 'Sai (False)', explain: 'Sai. Hoa đáp "Never! Social media is too distracting, so I stay away from my phone."' },
      { type: 'short', q: '3. Mỗi buổi tối Hoa ôn mấy môn học? (Điền số)', answer: '2', alt: ['two', 'two subjects', '2 subjects'], explain: 'Câu 4: "I study two subjects for forty-five minutes each..."' }
    ],
    highlights: ['create a study plan', 'distracting', 'stay away from']
  },
  {
    id: 'sd10', topic: 'school', level: 'A1+', day: 'Ngày 5', icon: '📝',
    title: 'Bài 10: Luyện đề thi cũ, Ngủ đủ giấc & Sáng ngày thi',
    context: 'Hoa và Tuấn trao đổi mẹo giải đề cũ, học flashcard và đến phòng thi sớm 15 phút.',
    lines: [
      { speaker: 'Tuan', side: 'left', en: 'Do you just read the textbook again and again to prepare for exams?', vi: 'Cậu có chỉ đọc đi đọc lại sách giáo khoa để chuẩn bị cho kỳ thi không?' },
      { speaker: 'Hoa', side: 'right', en: 'No, I write short summaries and practice past exam papers to manage my time.', vi: 'Không, mình viết tóm tắt ngắn và luyện giải đề thi các năm trước để căn giờ.' },
      { speaker: 'Tuan', side: 'left', en: 'How do you memorize new English words so quickly?', vi: 'Làm sao cậu ghi nhớ từ vựng tiếng Anh mới nhanh vậy?' },
      { speaker: 'Hoa', side: 'right', en: 'I use small flashcards and test myself before going to bed.', vi: 'Mình dùng các thẻ flashcard nhỏ và tự kiểm tra trước khi đi ngủ.' },
      { speaker: 'Tuan', side: 'left', en: 'Some classmates drink coffee and stay up until 2:00 a.m.!', vi: 'Vài bạn cùng lớp uống cà phê và thức tới tận 2 giờ sáng đấy!' },
      { speaker: 'Hoa', side: 'right', en: 'Sleeping eight hours is much better! Tomorrow, let’s eat breakfast and arrive at the exam room fifteen minutes early.', vi: 'Ngủ đủ 8 tiếng tốt hơn nhiều! Sáng mai tụi mình nhớ ăn sáng và tới phòng thi sớm 15 phút nhé.' }
    ],
    blanks: [
      { lineIdx: 1, answer: 'past exam papers' },
      { lineIdx: 2, answer: 'memorize' },
      { lineIdx: 3, answer: 'flashcards' },
      { lineIdx: 5, answer: 'exam room' },
      { lineIdx: 5, answer: 'fifteen' }
    ],
    questions: [
      { type: 'mcq', q: '1. Làm đề thi cũ (past exam papers) giúp Hoa điều gì?', options: ['Quản lý thời gian làm bài tốt hơn', 'Không cần đi học buổi sáng', 'Được miễn bài tập về nhà'], answer: 'Quản lý thời gian làm bài tốt hơn', explain: 'Câu 2: "...practice past exam papers to manage my time."' },
      { type: 'mcq', q: '2. Hoa học từ vựng tiếng Anh bằng cách nào?', options: ['Chép từ điển ra giấy', 'Dùng thẻ flashcards trước khi đi ngủ', 'Thức đến 2 giờ sáng uống cà phê'], answer: 'Dùng thẻ flashcards trước khi đi ngủ', explain: 'Câu 4: "I use small flashcards and test myself before going to bed."' },
      { type: 'short', q: '3. Hoa khuyên nên có mặt tại phòng thi sớm bao nhiêu phút? (Điền số)', answer: '15', alt: ['fifteen', '15 minutes', 'fifteen minutes'], explain: 'Câu 6: "...arrive at the exam room fifteen minutes early."' }
    ],
    highlights: ['prepare for', 'practice past exam papers', 'memorize', 'flashcard', 'at the exam room']
  },
  {
    id: 'sd11', topic: 'school', level: 'A1+', day: 'Ngày 6', icon: '🚌',
    title: 'Bài 11: Cô Thu thông báo lịch chuyến đi Bảo tàng Lịch sử',
    context: 'IELTS Part 2 Monologue (Độc thoại ngắn): Cô Thu dặn dò cả lớp giờ tập trung, trang phục và phiếu bài tập.',
    lines: [
      { speaker: 'Ms. Thu', side: 'left', en: 'Good morning, class! Listen carefully to the plan for Friday’s school field trip.', vi: 'Chào buổi sáng cả lớp! Các em nghe kỹ kế hoạch cho chuyến đi thực tế thứ Sáu này nhé.' },
      { speaker: 'Ms. Thu', side: 'left', en: 'You do not need to wear formal uniforms; please wear your class T-shirts and sneakers.', vi: 'Các em không cần mặc đồng phục chính khóa; hãy mặc áo phông lớp và giày thể thao.' },
      { speaker: 'Ms. Thu', side: 'left', en: 'Please arrive at the school gate at 7:15 a.m. so I can check the attendance list.', vi: 'Hãy có mặt ở cổng trường lúc 7:15 sáng để cô điểm danh sĩ số.' },
      { speaker: 'Ms. Thu', side: 'left', en: 'Our two buses will depart at 7:30 a.m. sharp for the History Museum.', vi: 'Hai xe buýt của chúng ta sẽ khởi hành đúng 7:30 sáng đi Bảo tàng Lịch sử.' },
      { speaker: 'Ms. Thu', side: 'left', en: 'At the museum, a tour guide will show us ancient tools and old coins for two hours.', vi: 'Tại bảo tàng, hướng dẫn viên sẽ giới thiệu công cụ cổ và tiền xu cổ trong hai tiếng.' },
      { speaker: 'Ms. Thu', side: 'left', en: 'Remember to bring a notebook and pen to complete your worksheet!', vi: 'Nhớ mang theo sổ tay và bút để hoàn thành phiếu bài tập nhé!' }
    ],
    blanks: [
      { lineIdx: 0, answer: 'field trip' },
      { lineIdx: 2, answer: '7:15 a.m.' },
      { lineIdx: 2, answer: 'attendance list' },
      { lineIdx: 3, answer: 'depart' },
      { lineIdx: 5, answer: 'worksheet' }
    ],
    questions: [
      { type: 'mcq', q: '1. Thứ Sáu đi dã ngoại học sinh mặc trang phục gì?', options: ['Đồng phục sơ mi trắng chính khóa', 'Áo phông lớp và giày thể thao', 'Áo khoác mùa đông dày'], answer: 'Áo phông lớp và giày thể thao', explain: 'Câu 2: "You do not need to wear formal uniforms; please wear your class T-shirts and sneakers."' },
      { type: 'short', q: '2. (Chú ý bẫy 7:15 vs 7:30!) Xe buýt chính thức khởi hành lúc mấy giờ? (VD: 7:30 a.m.)', answer: '7:30 a.m.', alt: ['7:30', '7:30 am'], explain: 'Bẫy giờ IELTS: 7:15 là giờ tập trung điểm danh ở cổng, còn 7:30 a.m. mới là giờ xe khởi hành (depart)!' },
      { type: 'short', q: '3. Học sinh mang sổ và bút để hoàn thành tờ phiếu gì? (1 từ tiếng Anh)', answer: 'worksheet', alt: ['a worksheet'], explain: 'Câu 6: "...to complete your worksheet!"' }
    ],
    highlights: ['go on a school field trip', 'check the attendance list', 'depart', 'tour guide', 'complete a worksheet']
  },
  {
    id: 'sd12', topic: 'school', level: 'A1+', day: 'Ngày 6', icon: '🌳',
    title: 'Bài 12: Bữa trưa Picnic ở Vườn Thực vật & Bài thu hoạch',
    context: 'Minh kể lại buổi trưa ăn sandwich dưới tán cây, chụp ảnh nhóm và bài báo cáo ngày thứ Hai.',
    lines: [
      { speaker: 'Mom', side: 'left', en: 'Welcome home, Minh! How was your school trip today?', vi: 'Mừng con về nhà, Minh! Chuyến đi dã ngoại của trường hôm nay thế nào con?' },
      { speaker: 'Minh', side: 'right', en: 'It was wonderful, Mom! At 11:30 a.m., we had a picnic lunch at the Botanical Gardens.', vi: 'Tuyệt lắm mẹ ơi! Lúc 11:30 trưa, tụi con ăn trưa dã ngoại ở Vườn Thực vật.' },
      { speaker: 'Mom', side: 'left', en: 'Was the weather hot in the afternoon?', vi: 'Buổi chiều thời tiết có nóng không con?' },
      { speaker: 'Minh', side: 'right', en: 'No, it was sunny and cool. Our Biology teacher showed us how to identify rare leaves.', vi: 'Dạ không, trời nắng nhẹ và mát mẻ. Cô Sinh học đã chỉ tụi con cách nhận biết các loại lá hiếm.' },
      { speaker: 'Mom', side: 'left', en: 'Do you have any homework for the weekend?', vi: 'Cuối tuần này con có bài tập nào không?' },
      { speaker: 'Minh', side: 'right', en: 'Yes, we have to write a short reflection report and hand it in on Monday.', vi: 'Dạ có, tụi con phải viết một bài thu hoạch ngắn và nộp vào thứ Hai ạ.' }
    ],
    blanks: [
      { lineIdx: 1, answer: 'picnic lunch' },
      { lineIdx: 3, answer: 'enjoyable', altAnswer: 'sunny and cool', fixedAnswer: 'sunny and cool' },
      { lineIdx: 3, answer: 'Biology' },
      { lineIdx: 5, answer: 'reflection report' },
      { lineIdx: 5, answer: 'Monday' }
    ],
    questions: [
      { type: 'mcq', q: '1. Thời tiết buổi chiều trong chuyến đi như thế nào?', options: ['Mưa to và gió lạnh', 'Nắng nhẹ và mát mẻ', 'Quá nóng bức'], answer: 'Nắng nhẹ và mát mẻ', explain: 'Câu 4: "No, it was sunny and cool."' },
      { type: 'short', q: '2. Cả lớp ăn trưa dã ngoại lúc mấy giờ? (VD: 11:30 a.m.)', answer: '11:30 a.m.', alt: ['11:30', '11:30 am'], explain: 'Câu 2: "At 11:30 a.m., we had a picnic lunch..."' },
      { type: 'short', q: '3. Thứ Hai Minh phải nộp bài viết gì? (2 từ tiếng Anh)', answer: 'reflection report', alt: ['a reflection report'], explain: 'Câu 6: "write a short reflection report and hand it in on Monday."' }
    ],
    highlights: ['picnic lunch', 'reflection report']
  },
  {
    id: 'sd13', topic: 'school', level: 'A1+', day: 'Ngày 7', icon: '💻',
    title: 'Bài 13: Ưu và nhược điểm khi Học Trực Tuyến ở nhà',
    context: 'Lan và Khoa so sánh sự tiện lợi khi xem lại bài giảng ghi hình với sự cố mạng yếu ở nhà.',
    lines: [
      { speaker: 'Khoa', side: 'left', en: 'Did you attend the online English lesson from home yesterday morning, Lan?', vi: 'Sáng qua cậu có tham dự buổi học Tiếng Anh trực tuyến ở nhà không Lan?' },
      { speaker: 'Lan', side: 'right', en: 'Yes! Online classes save travel time because I don’t get stuck in heavy traffic.', vi: 'Có chứ! Lớp trực tuyến giúp tiết kiệm thời gian đi lại vì không bị kẹt xe.' },
      { speaker: 'Khoa', side: 'left', en: 'My favorite part is that our teacher records every lesson.', vi: 'Điều mình thích nhất là giáo viên ghi hình lại mọi buổi học.' },
      { speaker: 'Lan', side: 'right', en: 'Me too! I watched the grammar part again at my own pace last night.', vi: 'Mình cũng vậy! Tối qua mình đã xem lại phần ngữ pháp theo tốc độ riêng của mình.' },
      { speaker: 'Khoa', side: 'left', en: 'However, my weak internet connection stopped the video twice!', vi: 'Tuy nhiên, đường truyền mạng yếu nhà mình đã làm đứng hình video tới hai lần!' },
      { speaker: 'Lan', side: 'right', en: 'True, and at home it is easy to get distracted by phone messages.', vi: 'Đúng thế, và ở nhà cũng rất dễ bị mất tập trung bởi tin nhắn điện thoại nữa.' }
    ],
    blanks: [
      { lineIdx: 0, answer: 'attend' },
      { lineIdx: 1, answer: 'save travel time' },
      { lineIdx: 3, answer: 'own pace' },
      { lineIdx: 4, answer: 'internet connection' },
      { lineIdx: 5, answer: 'get distracted' }
    ],
    questions: [
      { type: 'mcq', q: '1. Lợi ích nào của lớp học trực tuyến được Lan nhắc tới đầu tiên?', options: ['Tiết kiệm thời gian đi lại', 'Được phát máy tính miễn phí', 'Không phải làm bài kiểm tra'], answer: 'Tiết kiệm thời gian đi lại', explain: 'Câu 2: "Online classes save travel time..."' },
      { type: 'tf', q: '2. Đúng hay Sai: Lan không thể xem lại bài giảng sau khi buổi học kết thúc.', options: ['Đúng (True)', 'Sai (False)'], answer: 'Sai (False)', explain: 'Sai. Giáo viên có ghi hình lại nên tối qua Lan đã xem lại phần ngữ pháp.' },
      { type: 'short', q: '3. Điều gì ở nhà Khoa đã làm video bài học bị dừng 2 lần? (2 hoặc 3 từ tiếng Anh)', answer: 'weak internet connection', alt: ['internet connection'], explain: 'Câu 5: "my weak internet connection stopped the video twice!"' }
    ],
    highlights: ['attend a lesson', 'save travel time', 'at one\'s own pace', 'weak internet connection', 'get distracted']
  },
  {
    id: 'sd14', topic: 'school', level: 'A1+', day: 'Ngày 7', icon: '🏫',
    title: 'Bài 14: Tương tác trên lớp & Mô hình Học Kết Hợp (Blended Learning)',
    context: 'Thầy giáo tổng kết lợi ích của lớp học truyền thống và mô hình kết hợp thông minh.',
    lines: [
      { speaker: 'Teacher', side: 'left', en: 'Today we discussed online study and traditional classrooms. Which one do you prefer, Minh?', vi: 'Hôm nay lớp mình đã thảo luận về học trực tuyến và lớp truyền thống. Em thích bên nào hơn, Minh?' },
      { speaker: 'Minh', side: 'right', en: 'I still love real classrooms because of the face-to-face interaction with friends.', vi: 'Em vẫn thích lớp học thật vì có sự tương tác trực tiếp với bạn bè.' },
      { speaker: 'Teacher', side: 'left', en: 'Good point! In class, teachers can also notice confused students and give immediate feedback.', vi: 'Ý rất hay! Trên lớp, thầy cô cũng dễ nhận ra bạn nào chưa hiểu để phản hồi ngay lập tức.' },
      { speaker: 'Minh', side: 'right', en: 'And doing science experiments in person is much more enjoyable!', vi: 'Và làm thí nghiệm khoa học trực tiếp ngoài đời cũng vui hơn nhiều nữa ạ!' },
      { speaker: 'Teacher', side: 'left', en: 'Going to school daily also helps you develop important social skills.', vi: 'Đến trường mỗi ngày còn giúp các em phát triển kỹ năng xã hội quan trọng.' },
      { speaker: 'Minh', side: 'right', en: 'So combining both methods—blended learning—is really the best choice for us!', vi: 'Vậy nên kết hợp cả hai phương pháp—học tập kết hợp—thực sự là lựa chọn tốt nhất cho tụi em!' }
    ],
    blanks: [
      { lineIdx: 1, answer: 'face-to-face' },
      { lineIdx: 2, answer: 'immediate feedback' },
      { lineIdx: 3, answer: 'in person' },
      { lineIdx: 4, answer: 'social skills' },
      { lineIdx: 5, answer: 'blended learning' }
    ],
    questions: [
      { type: 'mcq', q: '1. Theo thầy giáo, khi học trên lớp, thầy cô có thể làm gì ngay khi thấy học sinh bối rối?', options: ['Đưa ra phản hồi/giải thích ngay lập tức', 'Tắt máy tính của học sinh', 'Cho cả lớp nghỉ sớm'], answer: 'Đưa ra phản hồi/giải thích ngay lập tức', explain: 'Câu 3: "...notice confused students and give immediate feedback."' },
      { type: 'short', q: '2. Đến trường mỗi ngày giúp học sinh phát triển kỹ năng gì? (2 từ tiếng Anh)', answer: 'social skills', alt: ['important social skills'], explain: 'Câu 5: "...helps you develop important social skills."' },
      { type: 'short', q: '3. Sự kết hợp giữa học trực tuyến và học trên lớp được gọi là gì? (2 từ tiếng Anh)', answer: 'blended learning', alt: [], explain: 'Câu 6: "combining both methods—blended learning—is really the best choice!"' }
    ],
    highlights: ['face-to-face interaction', 'give immediate feedback', 'in person', 'develop social skills', 'blended learning']
  }
];

// Chuẩn hóa answer phụ nếu có
window.SCHOOL_DIALOGUES.forEach(d => {
  d.blanks.forEach(b => {
    if (b.fixedAnswer) {
      b.answer = b.fixedAnswer;
      delete b.fixedAnswer;
      delete b.altAnswer;
    }
  });
});
