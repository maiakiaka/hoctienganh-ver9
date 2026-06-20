// Cơ sở dữ liệu học tập Tiếng Anh lớp 4 (Global Success)
// Hỗ trợ lưu trữ offline học tập và từ điển trực quan cho bé.

const ACADEMIC_DATA = {
  "grade_4": {
    "title": "Tiếng Anh 4 (Global Success)",
    "description": "Chương trình sách giáo khoa Tiếng Anh Lớp 4 gồm Tập 1 và Tập 2 (Unit 1 - 20)",
    "units": [
      {
        "id": 1,
        "title": "Unit 1: My friends",
        "topic": "Bạn bè và các quốc gia",
        "vocabulary": [
          { "word": "America", "type": "Danh từ", "ipa": "/əˈmerɪkə/", "translation": "Nước Mỹ", "usage": "Chỉ quốc gia Mỹ (Hoa Kỳ).", "examples": [{ "en": "I have a friend from America.", "vi": "Tớ có một người bạn đến từ nước Mỹ." }] },
          { "word": "Australia", "type": "Danh từ", "ipa": "/ɒˈstreɪliə/", "translation": "Nước Úc", "usage": "Chỉ quốc gia Úc (Australia).", "examples": [{ "en": "She is from Australia.", "vi": "Cô ấy đến từ nước Úc." }] },
          { "word": "Britain", "type": "Danh từ", "ipa": "/ˈbrɪtn/", "translation": "Nước Anh", "usage": "Chỉ nước Anh (Vương quốc Anh).", "examples": [{ "en": "He is from Britain.", "vi": "Cậu ấy đến từ nước Anh." }] },
          { "word": "Japan", "type": "Danh từ", "ipa": "/dʒəˈpæn/", "translation": "Nước Nhật Bản", "usage": "Chỉ quốc gia Nhật Bản.", "examples": [{ "en": "My friend is from Japan.", "vi": "Bạn của tớ đến từ nước Nhật." }] },
          { "word": "Malaysia", "type": "Danh từ", "ipa": "/məˈleɪziə/", "translation": "Nước Malaysia", "usage": "Chỉ quốc gia Malaysia ở Đông Nam Á.", "examples": [{ "en": "They are from Malaysia.", "vi": "Họ đến từ nước Malaysia." }] },
          { "word": "Singapore", "type": "Danh từ", "ipa": "/ˌsɪŋəˈpɔː(r)/", "translation": "Nước Singapore", "usage": "Chỉ quốc gia Singapore.", "examples": [{ "en": "We have friends in Singapore.", "vi": "Chúng tớ có những người bạn ở Singapore." }] },
          { "word": "Thailand", "type": "Danh từ", "ipa": "/ˈtaɪlænd/", "translation": "Nước Thái Lan", "usage": "Chỉ quốc gia Thái Lan.", "examples": [{ "en": "She lives in Thailand.", "vi": "Cô ấy sống ở Thái Lan." }] },
          { "word": "Viet Nam", "type": "Danh từ", "ipa": "/ˌviːetˈnɑːm/", "translation": "Nước Việt Nam", "usage": "Chỉ quốc gia Việt Nam chúng ta.", "examples": [{ "en": "I am from Viet Nam.", "vi": "Tớ đến từ Việt Nam." }] }
        ],
        "conversation": [
          { "speaker": "Mai", "text": "Hello, I'm Mai. I'm from Viet Nam." },
          { "speaker": "Tony", "text": "Hi, Mai. I'm Tony. I'm from America. Nice to meet you!" },
          { "speaker": "Mai", "text": "Nice to meet you, too, Tony. Where in America are you from?" },
          { "speaker": "Tony", "text": "I'm from New York." }
        ]
      },
      {
        "id": 2,
        "title": "Unit 2: Time and daily routines",
        "topic": "Thời gian và hoạt động hàng ngày",
        "vocabulary": [
          { "word": "get up", "type": "Động từ", "ipa": "/ɡet ʌp/", "translation": "Thức dậy", "usage": "Hoạt động thức dậy bước ra khỏi giường vào buổi sáng.", "examples": [{ "en": "I get up early in the morning.", "vi": "Tớ thức dậy sớm vào buổi sáng." }] },
          { "word": "breakfast", "type": "Danh từ", "ipa": "/ˈbrekfəst/", "translation": "Bữa ăn sáng", "usage": "Bữa ăn đầu tiên trong ngày.", "examples": [{ "en": "I have breakfast at 7 o'clock.", "vi": "Tớ ăn sáng lúc 7 giờ đúng." }] },
          { "word": "go to bed", "type": "Động từ", "ipa": "/ɡəʊ tu bed/", "translation": "Đi ngủ", "usage": "Hoạt động đi ngủ vào buổi tối.", "examples": [{ "en": "I go to bed at 9 p.m.", "vi": "Tớ đi ngủ lúc 9 giờ tối." }] },
          { "word": "go to school", "type": "Động từ", "ipa": "/ɡəʊ tu skuːl/", "translation": "Đi học", "usage": "Hoạt động đến trường để học tập.", "examples": [{ "en": "She goes to school by bus.", "vi": "Cô ấy đi học bằng xe buýt." }] },
          { "word": "o'clock", "type": "Trạng từ", "ipa": "/əˈklɒk/", "translation": "Giờ đúng", "usage": "Dùng sau số giờ để chỉ giờ đúng (không có phút lẻ).", "examples": [{ "en": "It is seven o'clock.", "vi": "Bây giờ là bảy giờ đúng." }] },
          { "word": "thirty", "type": "Số đếm", "ipa": "/ˈθɜːti/", "translation": "Ba mươi (30)", "usage": "Chỉ số 30 hoặc phút thứ 30.", "examples": [{ "en": "It's seven thirty now.", "vi": "Bây giờ là bảy giờ ba mươi phút." }] }
        ],
        "conversation": [
          { "speaker": "Nam", "text": "What time is it, Phong?" },
          { "speaker": "Phong", "text": "It's six o'clock. Time to get up!" },
          { "speaker": "Nam", "text": "What time do you go to school?" },
          { "speaker": "Phong", "text": "I go to school at seven fifteen." }
        ]
      },
      {
        "id": 3,
        "title": "Unit 3: My week",
        "topic": "Các thứ trong tuần và việc học",
        "vocabulary": [
          { "word": "Monday", "type": "Danh từ", "ipa": "/ˈmʌndeɪ/", "translation": "Thứ Hai", "usage": "Ngày đầu tiên của tuần làm việc/học tập.", "examples": [{ "en": "I go to school on Monday.", "vi": "Tớ đi học vào thứ Hai." }] },
          { "word": "Tuesday", "type": "Danh từ", "ipa": "/ˈtjuːzdeɪ/", "translation": "Thứ Ba", "usage": "Ngày thứ hai của tuần.", "examples": [{ "en": "We have English on Tuesday.", "vi": "Chúng tớ có môn tiếng Anh vào thứ Ba." }] },
          { "word": "Wednesday", "type": "Danh từ", "ipa": "/ˈwenzdeɪ/", "translation": "Thứ Tư", "usage": "Ngày giữa tuần.", "examples": [{ "en": "Today is Wednesday.", "vi": "Hôm nay là thứ Tư." }] },
          { "word": "Thursday", "type": "Danh từ", "ipa": "/ˈθɜːzdeɪ/", "translation": "Thứ Năm", "usage": "Ngày thứ tư của tuần.", "examples": [{ "en": "We play soccer on Thursday.", "vi": "Chúng tớ đá bóng vào thứ Năm." }] },
          { "word": "Friday", "type": "Danh từ", "ipa": "/ˈfraɪdeɪ/", "translation": "Thứ Sáu", "usage": "Ngày làm việc/học tập cuối tuần.", "examples": [{ "en": "Tomorrow is Friday.", "vi": "Ngày mai là thứ Sáu." }] },
          { "word": "Saturday", "type": "Danh từ", "ipa": "/ˈsætədeɪ/", "translation": "Thứ Bảy", "usage": "Ngày cuối tuần (ngày nghỉ học).", "examples": [{ "en": "I visit my grandparents on Saturday.", "vi": "Tớ đi thăm ông bà vào thứ Bảy." }] },
          { "word": "Sunday", "type": "Danh từ", "ipa": "/ˈsʌndeɪ/", "translation": "Chủ Nhật", "usage": "Ngày nghỉ cuối tuần chính thức.", "examples": [{ "en": "I stay at home on Sunday.", "vi": "Tớ ở nhà vào ngày Chủ Nhật." }] },
          { "word": "study", "type": "Động từ", "ipa": "/ˈstʌdi/", "translation": "Học tập", "usage": "Hành động học bài, tiếp thu kiến thức.", "examples": [{ "en": "I study English every day.", "vi": "Tớ học tiếng Anh mỗi ngày." }] }
        ],
        "conversation": [
          { "speaker": "Mai", "text": "What day is it today, Nam?" },
          { "speaker": "Nam", "text": "It's Tuesday." },
          { "speaker": "Mai", "text": "Do you study English today?" },
          { "speaker": "Nam", "text": "Yes, I do. I study English on Tuesdays and Thursdays." }
        ]
      },
      {
        "id": 4,
        "title": "Unit 4: My birthday party",
        "topic": "Bữa tiệc sinh nhật và các tháng",
        "vocabulary": [
          { "word": "January", "type": "Danh từ", "ipa": "/ˈdʒænjueri/", "translation": "Tháng Một", "usage": "Tháng đầu tiên trong năm.", "examples": [{ "en": "My birthday is in January.", "vi": "Sinh nhật của tớ vào tháng Một." }] },
          { "word": "February", "type": "Danh từ", "ipa": "/ˈfebrueri/", "translation": "Tháng Hai", "usage": "Tháng thứ hai trong năm.", "examples": [{ "en": "It is cold in February.", "vi": "Thời tiết lạnh vào tháng Hai." }] },
          { "word": "March", "type": "Danh từ", "ipa": "/mɑːtʃ/", "translation": "Tháng Ba", "usage": "Tháng thứ ba trong năm.", "examples": [{ "en": "We go swimming in March.", "vi": "Chúng tớ đi bơi vào tháng Ba." }] },
          { "word": "April", "type": "Danh từ", "ipa": "/ˈeɪprəl/", "translation": "Tháng Tư", "usage": "Tháng thứ tư trong năm.", "examples": [{ "en": "The party is in April.", "vi": "Bữa tiệc diễn ra vào tháng Tư." }] },
          { "word": "May", "type": "Danh từ", "ipa": "/meɪ/", "translation": "Tháng Năm", "usage": "Tháng thứ năm trong năm.", "examples": [{ "en": "School ends in May.", "vi": "Trường học kết thúc học kỳ vào tháng Năm." }] },
          { "word": "June", "type": "Danh từ", "ipa": "/dʒuːn/", "translation": "Tháng Sáu", "usage": "Tháng thứ sáu trong năm (bắt đầu nghỉ hè).", "examples": [{ "en": "My summer starts in June.", "vi": "Mùa hè của tớ bắt đầu vào tháng Sáu." }] },
          { "word": "July", "type": "Danh từ", "ipa": "/dʒuˈlaɪ/", "translation": "Tháng Bảy", "usage": "Tháng thứ bảy trong năm.", "examples": [{ "en": "It is very hot in July.", "vi": "Thời tiết rất nóng vào tháng Bảy." }] },
          { "word": "August", "type": "Danh từ", "ipa": "/ˈɔːɡəst/", "translation": "Tháng Tám", "usage": "Tháng thứ tám trong năm.", "examples": [{ "en": "We visit our hometown in August.", "vi": "Chúng tớ về thăm quê vào tháng Tám." }] }
        ],
        "conversation": [
          { "speaker": "Hoa", "text": "When is your birthday, Lucy?" },
          { "speaker": "Lucy", "text": "It's in May. How about you?" },
          { "speaker": "Hoa", "text": "It's in June. Let's sing a birthday song!" }
        ]
      },
      {
        "id": 5,
        "title": "Unit 5: Things we can do",
        "topic": "Khả năng và hành động",
        "vocabulary": [
          { "word": "can", "type": "Trợ động từ", "ipa": "/kæn/", "translation": "Có thể", "usage": "Dùng để diễn tả khả năng làm việc gì đó.", "examples": [{ "en": "I can swim.", "vi": "Tớ có thể bơi." }] },
          { "word": "swim", "type": "Động từ", "ipa": "/swɪm/", "translation": "Bơi", "usage": "Di chuyển dưới nước bằng tay chân.", "examples": [{ "en": "Can you swim?", "vi": "Cậu biết bơi không?" }] },
          { "word": "dance", "type": "Động từ", "ipa": "/dɑːns/", "translation": "Nhảy, múa", "usage": "Hành động chuyển động cơ thể theo điệu nhạc.", "examples": [{ "en": "She can dance beautifully.", "vi": "Cô ấy nhảy rất đẹp." }] },
          { "word": "sing", "type": "Động từ", "ipa": "/sɪŋ/", "translation": "Hát", "usage": "Hành động phát ra âm thanh âm nhạc bằng giọng.", "examples": [{ "en": "We can sing an English song.", "vi": "Chúng tớ có thể hát một bài hát tiếng Anh." }] },
          { "word": "play", "type": "Động từ", "ipa": "/pleɪ/", "translation": "Chơi", "usage": "Chơi nhạc cụ, thể thao hoặc trò chơi.", "examples": [{ "en": "They can play football.", "vi": "Họ có thể chơi đá bóng." }] },
          { "word": "cook", "type": "Động từ", "ipa": "/kʊk/", "translation": "Nấu ăn", "usage": "Chuẩn bị đồ ăn bằng nhiệt độ.", "examples": [{ "en": "My mother can cook well.", "vi": "Mẹ tớ nấu ăn rất ngon." }] }
        ],
        "conversation": [
          { "speaker": "Ben", "text": "Can you play the guitar, Minh?" },
          { "speaker": "Minh", "text": "No, I can't. But I can play the piano." },
          { "speaker": "Ben", "text": "Wow! Can you play a song for me?" },
          { "speaker": "Minh", "text": "Yes, of course. Listen!" }
        ]
      },
      {
        "id": 6,
        "title": "Unit 6: Our school facilities",
        "topic": "Cơ sở vật chất của trường học",
        "vocabulary": [
          { "word": "city", "type": "Danh từ", "ipa": "/ˈsɪti/", "translation": "Thành phố", "usage": "Nơi đông dân cư, có nhiều nhà cao tầng và xe cộ.", "examples": [{ "en": "I live in a big city.", "vi": "Tớ sống ở một thành phố lớn." }] },
          { "word": "mountains", "type": "Danh từ", "ipa": "/ˈmaʊntənz/", "translation": "Vùng núi", "usage": "Nơi có nhiều ngọn núi cao và rừng cây.", "examples": [{ "en": "My grandparents live in the mountains.", "vi": "Ông bà tớ sống ở vùng núi." }] },
          { "word": "town", "type": "Danh từ", "ipa": "/taʊn/", "translation": "Thị trấn", "usage": "Khu dân cư nhỏ hơn thành phố nhưng lớn hơn làng.", "examples": [{ "en": "There is a small bookshop in my town.", "vi": "Có một hiệu sách nhỏ ở thị trấn của tớ." }] },
          { "word": "village", "type": "Danh từ", "ipa": "/ˈvɪlɪdʒ/", "translation": "Ngôi làng", "usage": "Khu vực nông thôn, yên bình, nhiều đồng ruộng.", "examples": [{ "en": "My village is green and quiet.", "vi": "Ngôi làng của tớ xanh tươi và yên bình." }] },
          { "word": "building", "type": "Danh từ", "ipa": "/ˈbɪldɪŋ/", "translation": "Tòa nhà", "usage": "Công trình xây dựng có tường và mái che.", "examples": [{ "en": "There are many tall buildings.", "vi": "Có nhiều tòa nhà cao tầng." }] },
          { "word": "computer room", "type": "Danh từ", "ipa": "/kəmˈpjuːtə ruːm/", "translation": "Phòng máy tính", "usage": "Phòng học ở trường có trang bị máy tính cho học sinh.", "examples": [{ "en": "We study IT in the computer room.", "vi": "Chúng tớ học Tin học ở phòng máy tính." }] }
        ],
        "conversation": [
          { "speaker": "Hoa", "text": "Where is your school, Bill?" },
          { "speaker": "Bill", "text": "It's in a peaceful village. It has a big playground." },
          { "speaker": "Hoa", "text": "Does it have a computer room?" },
          { "speaker": "Bill", "text": "Yes, it does. It has a very modern computer room." }
        ]
      },
      {
        "id": 7,
        "title": "Unit 7: Our timetables",
        "topic": "Thời khóa biểu môn học",
        "vocabulary": [
          { "word": "Art", "type": "Danh từ", "ipa": "/ɑːt/", "translation": "Môn Mĩ thuật", "usage": "Môn học vẽ tranh, sáng tạo nghệ thuật.", "examples": [{ "en": "I have Art on Thursday.", "vi": "Tớ có môn Mĩ thuật vào thứ Năm." }] },
          { "word": "English", "type": "Danh từ", "ipa": "/ˈɪŋɡlɪʃ/", "translation": "Môn Tiếng Anh", "usage": "Môn học ngôn ngữ Anh.", "examples": [{ "en": "We have English today.", "vi": "Hôm nay chúng tớ có môn Tiếng Anh." }] },
          { "word": "Maths", "type": "Danh từ", "ipa": "/mæθs/", "translation": "Môn Toán", "usage": "Môn học về các con số và hình học.", "examples": [{ "en": "I love Maths because it's interesting.", "vi": "Tớ yêu môn Toán vì nó thú vị." }] },
          { "word": "Music", "type": "Danh từ", "ipa": "/ˈmjuːzɪk/", "translation": "Môn Âm nhạc", "usage": "Môn học hát và các nốt nhạc.", "examples": [{ "en": "We sing songs in Music class.", "vi": "Chúng tớ hát các bài hát trong giờ Âm nhạc." }] },
          { "word": "Science", "type": "Danh từ", "ipa": "/ˈsaɪəns/", "translation": "Môn Khoa học", "usage": "Môn học khám phá thế giới tự nhiên xung quanh.", "examples": [{ "en": "We do experiments in Science.", "vi": "Chúng tớ làm thí nghiệm trong giờ Khoa học." }] },
          { "word": "subject", "type": "Danh từ", "ipa": "/ˈsʌbdʒɪkt/", "translation": "Môn học", "usage": "Từ chỉ chung các môn học ở trường.", "examples": [{ "en": "What subjects do you have today?", "vi": "Hôm nay bạn có những môn học nào?" }] }
        ],
        "conversation": [
          { "speaker": "Linh", "text": "What subjects do you have today, Peter?" },
          { "speaker": "Peter", "text": "I have Maths, Science and Vietnamese." },
          { "speaker": "Linh", "text": "When do you have English?" },
          { "speaker": "Peter", "text": "I have it on Mondays and Wednesdays." }
        ]
      },
      {
        "id": 8,
        "title": "Unit 8: My favourite subjects",
        "topic": "Môn học yêu thích và lý do",
        "vocabulary": [
          { "word": "IT", "type": "Danh từ", "ipa": "/ˌaɪˈtiː/", "translation": "Môn Tin học", "usage": "Môn Công nghệ thông tin học về máy tính.", "examples": [{ "en": "My favourite subject is IT.", "vi": "Môn học yêu thích của tớ là Tin học." }] },
          { "word": "PE", "type": "Danh từ", "ipa": "/ˌpiːˈiː/", "translation": "Môn Thể dục", "usage": "Môn Giáo dục thể chất, vận động cơ thể.", "examples": [{ "en": "We play sports in PE class.", "vi": "Chúng tớ chơi thể thao trong giờ Thể dục." }] },
          { "word": "painter", "type": "Danh từ", "ipa": "/ˈpeɪntə(r)/", "translation": "Họa sĩ", "usage": "Người vẽ tranh chuyên nghiệp.", "examples": [{ "en": "He wants to be a painter because he loves Art.", "vi": "Cậu ấy muốn trở thành họa sĩ vì cậu ấy thích Mĩ thuật." }] },
          { "word": "singer", "type": "Danh từ", "ipa": "/ˈsɪŋə(r)/", "translation": "Ca sĩ", "usage": "Người hát nhạc chuyên nghiệp.", "examples": [{ "en": "She wants to be a singer.", "vi": "Cô ấy muốn trở thành ca sĩ." }] },
          { "word": "because", "type": "Liên từ", "ipa": "/bɪˈkəz/", "translation": "Bởi vì", "usage": "Dùng để nối mệnh đề chỉ nguyên nhân.", "examples": [{ "en": "I like English because I want to travel.", "vi": "Tớ thích Tiếng Anh vì tớ muốn đi du lịch." }] },
          { "word": "why", "type": "Từ để hỏi", "ipa": "/waɪ/", "translation": "Tại sao", "usage": "Dùng để hỏi lý do.", "examples": [{ "en": "Why do you like PE?", "vi": "Tại sao bạn lại thích môn Thể dục?" }] }
        ],
        "conversation": [
          { "speaker": "Mai", "text": "What is your favourite subject, Mary?" },
          { "speaker": "Mary", "text": "I like Music very much." },
          { "speaker": "Mai", "text": "Why do you like it?" },
          { "speaker": "Mary", "text": "Because I want to be a singer in the future." }
        ]
      },
      {
        "id": 9,
        "title": "Unit 9: Our sports day",
        "topic": "Ngày hội thể thao",
        "vocabulary": [
          { "word": "September", "type": "Danh từ", "ipa": "/sepˈtembə/", "translation": "Tháng Chín", "usage": "Tháng khai giảng năm học mới.", "examples": [{ "en": "Our Sports Day is in September.", "vi": "Ngày hội thể thao của trường diễn ra vào tháng Chín." }] },
          { "word": "October", "type": "Danh từ", "ipa": "/ɒkˈtəʊbə/", "translation": "Tháng Mười", "usage": "Tháng thứ 10 trong năm.", "examples": [{ "en": "The weather is cool in October.", "vi": "Thời tiết mát mẻ vào tháng Mười." }] },
          { "word": "November", "type": "Danh từ", "ipa": "/nəʊˈvembə/", "translation": "Tháng Mười một", "usage": "Tháng tri ân thầy cô giáo Việt Nam.", "examples": [{ "en": "Teacher's Day is in November.", "vi": "Ngày Nhà giáo Việt Nam vào tháng Mười một." }] },
          { "word": "December", "type": "Danh từ", "ipa": "/dɪˈsembə/", "translation": "Tháng Mười hai", "usage": "Tháng cuối cùng của năm.", "examples": [{ "en": "Christmas is in December.", "vi": "Lễ Giáng sinh diễn ra vào tháng Mười hai." }] },
          { "word": "sports day", "type": "Danh từ", "ipa": "/spɔːts deɪ/", "translation": "Ngày hội thể thao", "usage": "Ngày hội tranh tài thể thao ở trường học.", "examples": [{ "en": "When is Sports Day at your school?", "vi": "Khi nào trường bạn tổ chức Ngày hội thể thao?" }] }
        ],
        "conversation": [
          { "speaker": "Khoa", "text": "When is your Sports Day, Lucy?" },
          { "speaker": "Lucy", "text": "It is in October. What about your school?" },
          { "speaker": "Khoa", "text": "It is in November. We practice running every day." }
        ]
      },
      {
        "id": 10,
        "title": "Unit 10: Our summer holidays",
        "topic": "Địa danh du lịch và kỳ nghỉ hè",
        "vocabulary": [
          { "word": "beach", "type": "Danh từ", "ipa": "/biːtʃ/", "translation": "Bãi biển", "usage": "Bờ cát ven biển, nơi vui chơi tắm biển.", "examples": [{ "en": "I want to go to the beach this summer.", "vi": "Tớ muốn đi bãi biển vào mùa hè này." }] },
          { "word": "campsite", "type": "Danh từ", "ipa": "/ˈkæmpsaɪt/", "translation": "Khu cắm trại", "usage": "Nơi cắm lều trại ngoài trời.", "examples": [{ "en": "We set up a tent at the campsite.", "vi": "Chúng tớ dựng lều ở khu cắm trại." }] },
          { "word": "countryside", "type": "Danh từ", "ipa": "/ˈkʌntrisaɪd/", "translation": "Vùng nông thôn", "usage": "Nơi yên bình, có nhiều cây cỏ ruộng đồng.", "examples": [{ "en": "I visit my uncle in the countryside.", "vi": "Tớ đi thăm chú của tớ ở vùng quê." }] },
          { "word": "London", "type": "Danh từ", "ipa": "/ˈlʌndən/", "translation": "Thành phố Luân Đôn", "usage": "Thủ đô của nước Anh.", "examples": [{ "en": "He went to London last summer.", "vi": "Cậu ấy đã đi Luân Đôn vào mùa hè năm ngoái." }] },
          { "word": "Tokyo", "type": "Danh từ", "ipa": "/ˈtəʊkiəʊ/", "translation": "Thành phố Tô-ky-ô", "usage": "Thủ đô của nước Nhật Bản.", "examples": [{ "en": "Tokyo is a very modern city.", "vi": "Tô-ky-ô là một thành phố rất hiện đại." }] }
        ],
        "conversation": [
          { "speaker": "Nam", "text": "Where were you last summer, Tony?" },
          { "speaker": "Tony", "text": "I was in London. It was fantastic!" },
          { "speaker": "Nam", "text": "Where are you going this summer?" },
          { "speaker": "Tony", "text": "I am going to Tokyo with my parents." }
        ]
      },
      {
        "id": 11,
        "title": "Unit 11: My home",
        "topic": "Nơi ở và tính chất đường phố",
        "vocabulary": [
          { "word": "road", "type": "Danh từ", "ipa": "/rəʊd/", "translation": "Con đường lớn", "usage": "Đường cho xe cộ đi lại.", "examples": [{ "en": "Be careful when you cross a busy road.", "vi": "Hãy cẩn thận khi băng qua con đường đông đúc." }] },
          { "word": "street", "type": "Danh từ", "ipa": "/striːt/", "translation": "Con phố", "usage": "Đường trong thành phố, thường có nhà cửa hai bên.", "examples": [{ "en": "I live in a quiet street.", "vi": "Tớ sống ở một con phố yên tĩnh." }] },
          { "word": "busy", "type": "Tính từ", "ipa": "/ˈbɪzi/", "translation": "Đông đúc, bận rộn", "usage": "Có nhiều hoạt động, nhiều người qua lại.", "examples": [{ "en": "The street is very busy at 5 p.m.", "vi": "Con phố rất đông đúc vào lúc 5 giờ chiều." }] },
          { "word": "quiet", "type": "Tính từ", "ipa": "/ˈkwaɪət/", "translation": "Yên tĩnh", "usage": "Không có tiếng ồn, bình yên.", "examples": [{ "en": "Our classroom is very quiet now.", "vi": "Lớp học của chúng tớ hiện giờ rất yên tĩnh." }] },
          { "word": "noisy", "type": "Tính từ", "ipa": "/ˈnɔɪzi/", "translation": "Ồn ào", "usage": "Có nhiều tiếng động lớn, ồn ào.", "examples": [{ "en": "The market is noisy.", "vi": "Chợ rất ồn ào." }] },
          { "word": "live", "type": "Động từ", "ipa": "/lɪv/", "translation": "Sống, cư trú", "usage": "Sinh sống ở một nơi nào đó.", "examples": [{ "en": "Where do you live?", "vi": "Bạn sống ở đâu?" }] }
        ],
        "conversation": [
          { "speaker": "Linh", "text": "Where do you live, Tom?" },
          { "speaker": "Tom", "text": "I live in Green Street. It's a very quiet street." },
          { "speaker": "Linh", "text": "Really? I live in Quang Trung Road. It is very busy." }
        ]
      },
      {
        "id": 12,
        "title": "Unit 12: Jobs",
        "topic": "Nghề nghiệp và nơi làm việc",
        "vocabulary": [
          { "word": "actor", "type": "Danh từ", "ipa": "/ˈæktə(r)/", "translation": "Diễn viên", "usage": "Người diễn đóng kịch hoặc phim.", "examples": [{ "en": "He wants to be a famous actor.", "vi": "Cậu ấy muốn trở thành diễn viên nổi tiếng." }] },
          { "word": "farmer", "type": "Danh từ", "ipa": "/ˈfɑːmə(r)/", "translation": "Nông dân", "usage": "Người trồng trọt và chăn nuôi ở nông trại.", "examples": [{ "en": "My uncle is a farmer in a village.", "vi": "Bác của tớ là nông dân ở một ngôi làng." }] },
          { "word": "nurse", "type": "Danh từ", "ipa": "/nɜːs/", "translation": "Y tá", "usage": "Người chăm sóc bệnh nhân ở bệnh viện.", "examples": [{ "en": "She works as a nurse in a hospital.", "vi": "Cô ấy làm y tá ở một bệnh viện." }] },
          { "word": "office worker", "type": "Danh từ", "ipa": "/ˈɒfɪs ˈwɜːkə/", "translation": "Nhân viên văn phòng", "usage": "Người làm việc giấy tờ, máy tính trong văn phòng.", "examples": [{ "en": "My father is an office worker.", "vi": "Bố tớ là nhân viên văn phòng." }] },
          { "word": "factory", "type": "Danh từ", "ipa": "/ˈfæktri/", "translation": "Nhà máy, công xưởng", "usage": "Nơi công nhân sản xuất hàng hóa.", "examples": [{ "en": "He works in a big factory.", "vi": "Chú ấy làm việc trong một nhà máy lớn." }] },
          { "word": "hospital", "type": "Danh từ", "ipa": "/ˈhɒspɪtl/", "translation": "Bệnh viện", "usage": "Nơi khám chữa bệnh.", "examples": [{ "en": "A nurse works in a hospital.", "vi": "Y tá làm việc ở bệnh viện." }] }
        ],
        "conversation": [
          { "speaker": "Nga", "text": "What does your father do, Phong?" },
          { "speaker": "Phong", "text": "He is a farmer. He works in the field." },
          { "speaker": "Nga", "text": "What about your mother?" },
          { "speaker": "Phong", "text": "She is a nurse. She works in a local hospital." }
        ]
      },
      {
        "id": 13,
        "title": "Unit 13: Appearance",
        "topic": "Miêu tả ngoại hình",
        "vocabulary": [
          { "word": "tall", "type": "Tính từ", "ipa": "/tɔːl/", "translation": "Cao", "usage": "Có chiều cao hơn mức trung bình.", "examples": [{ "en": "He is a tall boy.", "vi": "Cậu ấy là một cậu bé cao." }] },
          { "word": "short", "type": "Tính từ", "ipa": "/ʃɔːt/", "translation": "Thấp, ngắn", "usage": "Có chiều cao khiêm tốn hoặc tóc ngắn.", "examples": [{ "en": "She is short but very cute.", "vi": "Cô ấy thấp nhưng rất đáng yêu." }] },
          { "word": "slim", "type": "Tính từ", "ipa": "/slɪm/", "translation": "Mảnh mai, thon gọn", "usage": "Có vóc dáng gầy, đẹp cân đối.", "examples": [{ "en": "My sister is tall and slim.", "vi": "Chị gái tớ cao và mảnh mai." }] },
          { "word": "round", "type": "Tính từ", "ipa": "/raʊnd/", "translation": "Tròn", "usage": "Có hình dạng tròn trịa.", "examples": [{ "en": "She has a round face.", "vi": "Cô ấy có khuôn mặt tròn." }] },
          { "word": "hair", "type": "Danh từ", "ipa": "/heə(r)/", "translation": "Tóc", "usage": "Mái tóc của con người.", "examples": [{ "en": "She has long black hair.", "vi": "Cô ấy có mái tóc đen dài." }] }
        ],
        "conversation": [
          { "speaker": "Ben", "text": "Who is that girl over there, Nam?" },
          { "speaker": "Nam", "text": "That's my sister, Lan. She is tall and has long hair." },
          { "speaker": "Ben", "text": "She is very slim. What does she like doing?" },
          { "speaker": "Nam", "text": "She likes reading books." }
        ]
      },
      {
        "id": 14,
        "title": "Unit 14: Daily activities",
        "topic": "Hoạt động hàng ngày tại nhà",
        "vocabulary": [
          { "word": "clean the floor", "type": "Cụm động từ", "ipa": "/kliːn ðə flɔː/", "translation": "Lau sàn nhà", "usage": "Hành động dọn dẹp vệ sinh sàn nhà.", "examples": [{ "en": "I help my mother clean the floor.", "vi": "Tớ giúp mẹ lau sàn nhà." }] },
          { "word": "wash the clothes", "type": "Cụm động từ", "ipa": "/wɒʃ ðə kləʊðz/", "translation": "Giặt quần áo", "usage": "Làm sạch quần áo bằng nước và xà phòng.", "examples": [{ "en": "She washes the clothes on Sundays.", "vi": "Cô ấy giặt quần áo vào những ngày Chủ Nhật." }] },
          { "word": "help with the cooking", "type": "Cụm động từ", "ipa": "/help wɪð ðə ˈkʊkɪŋ/", "translation": "Giúp việc nấu ăn", "usage": "Phụ giúp chuẩn bị bữa ăn trong bếp.", "examples": [{ "en": "I always help with the cooking in the evening.", "vi": "Tớ luôn giúp việc nấu ăn vào buổi tối." }] },
          { "word": "morning", "type": "Danh từ", "ipa": "/ˈmɔːnɪŋ/", "translation": "Buổi sáng", "usage": "Thời gian từ lúc bình minh đến trưa.", "examples": [{ "en": "I do exercise in the morning.", "vi": "Tớ tập thể dục vào buổi sáng." }] },
          { "word": "afternoon", "type": "Danh từ", "ipa": "/ˌɑːftəˈnuːn/", "translation": "Buổi chiều", "usage": "Thời gian từ trưa đến lúc mặt trời lặn.", "examples": [{ "en": "We play football in the afternoon.", "vi": "Chúng tớ chơi bóng đá vào buổi chiều." }] },
          { "word": "evening", "type": "Danh từ", "ipa": "/ˈiːvnɪŋ/", "translation": "Buổi tối", "usage": "Thời gian sau khi mặt trời lặn đến lúc đi ngủ.", "examples": [{ "en": "I watch TV in the evening.", "vi": "Tớ xem tivi vào buổi tối." }] }
        ],
        "conversation": [
          { "speaker": "Mai", "text": "What do you do in the afternoon, Mary?" },
          { "speaker": "Mary", "text": "I clean the floor and help with the cooking." },
          { "speaker": "Mai", "text": "You are a very good girl!" },
          { "speaker": "Mary", "text": "Thank you, Mai." }
        ]
      },
      {
        "id": 15,
        "title": "Unit 15: My family's weekends",
        "topic": "Hoạt động cuối tuần của gia đình",
        "vocabulary": [
          { "word": "cinema", "type": "Danh từ", "ipa": "/ˈsɪnəmə/", "translation": "Rạp chiếu phim", "usage": "Nơi mọi người đến để xem phim trên màn hình lớn.", "examples": [{ "en": "We go to the cinema to watch cartoons.", "vi": "Chúng tớ đến rạp chiếu phim để xem hoạt hình." }] },
          { "word": "shopping centre", "type": "Danh từ", "ipa": "/ˈʃɒpɪŋ sentə/", "translation": "Trung tâm mua sắm", "usage": "Khu tổ hợp nhiều cửa hàng mua sắm.", "examples": [{ "en": "My family goes to the shopping centre on weekends.", "vi": "Gia đình tớ đi trung tâm mua sắm vào cuối tuần." }] },
          { "word": "sports centre", "type": "Danh từ", "ipa": "/ˈspɔːts sentə/", "translation": "Trung tâm thể thao", "usage": "Nơi mọi người tập thể dục, thể thao.", "examples": [{ "en": "My dad plays badminton at the sports centre.", "vi": "Bố tớ chơi cầu lông ở trung tâm thể thao." }] },
          { "word": "swimming pool", "type": "Danh từ", "ipa": "/ˈswɪmɪŋ puːl/", "translation": "Hồ bơi", "usage": "Bể chứa nước được xây để mọi người bơi lội.", "examples": [{ "en": "I go to the swimming pool with my friends.", "vi": "Tớ đi hồ bơi cùng với các bạn." }] },
          { "word": "do yoga", "type": "Cụm động từ", "ipa": "/duː ˈjəʊɡə/", "translation": "Tập yoga", "usage": "Hoạt động rèn luyện thân thể dẻo dai.", "examples": [{ "en": "My mother does yoga every morning.", "vi": "Mẹ tớ tập yoga mỗi sáng." }] },
          { "word": "watch films", "type": "Cụm động từ", "ipa": "/wɒtʃ fɪlmz/", "translation": "Xem phim", "usage": "Xem các tác phẩm điện ảnh.", "examples": [{ "en": "We like to watch films together.", "vi": "Gia đình tớ thích xem phim cùng nhau." }] }
        ],
        "conversation": [
          { "speaker": "Lucy", "text": "What does your family do on Saturdays, Nam?" },
          { "speaker": "Nam", "text": "My parents go to the sports centre, and I go to the swimming pool." },
          { "speaker": "Lucy", "text": "Do you go out on Sundays?" },
          { "speaker": "Nam", "text": "Yes, we often go to the cinema or the shopping centre." }
        ]
      },
      {
        "id": 16,
        "title": "Unit 16: Weather",
        "topic": "Thời tiết và các địa điểm",
        "vocabulary": [
          { "word": "cloudy", "type": "Tính từ", "ipa": "/ˈklaʊdi/", "translation": "Có mây, nhiều mây", "usage": "Thời tiết có nhiều đám mây che bầu trời.", "examples": [{ "en": "It is cloudy today, it might rain.", "vi": "Hôm nay trời nhiều mây, có thể sẽ mưa." }] },
          { "word": "rainy", "type": "Tính từ", "ipa": "/ˈreɪni/", "translation": "Có mưa, nhiều mưa", "usage": "Thời tiết có mưa rơi.", "examples": [{ "en": "I stay at home on rainy days.", "vi": "Tớ ở nhà vào những ngày mưa." }] },
          { "word": "sunny", "type": "Tính từ", "ipa": "/ˈsʌni/", "translation": "Có nắng, đầy nắng", "usage": "Thời tiết có ánh nắng rực rỡ.", "examples": [{ "en": "It is sunny and hot in summer.", "vi": "Trời đầy nắng và nóng vào mùa hè." }] },
          { "word": "windy", "type": "Tính từ", "ipa": "/ˈwɪndi/", "translation": "Có gió, lộng gió", "usage": "Thời tiết có nhiều gió thổi mạnh.", "examples": [{ "en": "We fly kites on windy days.", "vi": "Chúng tớ thả diều vào những ngày có gió." }] },
          { "word": "bakery", "type": "Danh từ", "ipa": "/ˈbeɪkəri/", "translation": "Tiệm bánh mì/bánh ngọt", "usage": "Cửa hàng bán bánh mì, bánh sinh nhật.", "examples": [{ "en": "Let's go to the bakery to buy some bread.", "vi": "Chúng ta hãy đến tiệm bánh để mua bánh mì nhé." }] },
          { "word": "bookshop", "type": "Danh từ", "ipa": "/ˈbʊkʃɒp/", "translation": "Hiệu sách", "usage": "Nơi bán sách vở, truyện tranh, đồ dùng học tập.", "examples": [{ "en": "I want to buy some English books at the bookshop.", "vi": "Tớ muốn mua một vài cuốn sách tiếng Anh ở hiệu sách." }] }
        ],
        "conversation": [
          { "speaker": "Hoa", "text": "What is the weather like today, Lucy?" },
          { "speaker": "Lucy", "text": "It's sunny and windy. It's a beautiful day!" },
          { "speaker": "Hoa", "text": "Let's go to the water park." },
          { "speaker": "Lucy", "text": "Great idea! I love swimming in the water park." }
        ]
      },
      {
        "id": 17,
        "title": "Unit 17: In the city",
        "topic": "Hỏi đường và chỉ đường trong thành phố",
        "vocabulary": [
          { "word": "go straight", "type": "Cụm động từ", "ipa": "/ɡəʊ streɪt/", "translation": "Đi thẳng", "usage": "Di chuyển thẳng phía trước, không rẽ.", "examples": [{ "en": "Go straight, and you will see the cinema.", "vi": "Đi thẳng rồi bạn sẽ nhìn thấy rạp chiếu phim." }] },
          { "word": "turn left", "type": "Cụm động từ", "ipa": "/tɜːn left/", "translation": "Rẽ trái", "usage": "Rẽ sang phía bên tay trái.", "examples": [{ "en": "Turn left at the next corner.", "vi": "Rẽ trái ở góc phố tiếp theo." }] },
          { "word": "turn right", "type": "Cụm động từ", "ipa": "/tɜːn raɪt/", "translation": "Rẽ phải", "usage": "Rẽ sang phía bên tay phải.", "examples": [{ "en": "Turn right to get to the zoo.", "vi": "Rẽ phải để đến sở thú." }] },
          { "word": "stop", "type": "Động từ", "ipa": "/stɒp/", "translation": "Dừng lại", "usage": "Hành động đứng lại, không di chuyển tiếp.", "examples": [{ "en": "Please stop when the traffic light is red.", "vi": "Vui lòng dừng lại khi đèn giao thông có màu đỏ." }] }
        ],
        "conversation": [
          { "speaker": "Linh", "text": "Excuse me, where is the bakery?" },
          { "speaker": "Nam", "text": "Go straight, then turn left. It's next to the food stall." },
          { "speaker": "Linh", "text": "Thank you very much." },
          { "speaker": "Nam", "text": "You're welcome." }
        ]
      },
      {
        "id": 18,
        "title": "Unit 18: At the shopping centre",
        "topic": "Tại siêu thị mua sắm, quần áo và vị trí",
        "vocabulary": [
          { "word": "behind", "type": "Giới từ", "ipa": "/bɪˈhaɪnd/", "translation": "Phía sau, đằng sau", "usage": "Vị trí ở sau một vật thể khác.", "examples": [{ "en": "The cat is hiding behind the box.", "vi": "Con mèo đang trốn đằng sau cái hộp." }] },
          { "word": "between", "type": "Giới từ", "ipa": "/bɪˈtwiːn/", "translation": "Ở giữa", "usage": "Vị trí nằm giữa hai người hoặc hai vật.", "examples": [{ "en": "My house is between a school and a park.", "vi": "Nhà của tớ nằm ở giữa trường học và công viên." }] },
          { "word": "opposite", "type": "Giới từ", "ipa": "/ˈɒpəzɪt/", "translation": "Đối diện", "usage": "Vị trí mặt đối mặt, đối diện vật kia.", "examples": [{ "en": "The bakery is opposite our school.", "vi": "Tiệm bánh đối diện với trường học của chúng ta." }] },
          { "word": "skirt", "type": "Danh từ", "ipa": "/skɜːt/", "translation": "Chân váy", "usage": "Váy ngắn mặc ở phần thân dưới của nữ.", "examples": [{ "en": "She is wearing a beautiful pink skirt.", "vi": "Cô ấy đang mặc một chiếc chân váy màu hồng rất đẹp." }] },
          { "word": "T-shirt", "type": "Danh từ", "ipa": "/ˈtiː ʃɜːt/", "translation": "Áo thun, áo phông", "usage": "Áo ngắn tay, cổ tròn đơn giản.", "examples": [{ "en": "My dad bought me a blue T-shirt.", "vi": "Bố mua cho tớ một chiếc áo thun màu xanh dương." }] }
        ],
        "conversation": [
          { "speaker": "Mai", "text": "What do you want to buy, Mary?" },
          { "speaker": "Mary", "text": "I want to buy a new skirt for my summer camp." },
          { "speaker": "Mai", "text": "Where is the clothes shop?" },
          { "speaker": "Mary", "text": "It's opposite the gift shop on the second floor." }
        ]
      },
      {
        "id": 19,
        "title": "Unit 19: The animal world",
        "topic": "Khám phá thế giới động vật hoang dã",
        "vocabulary": [
          { "word": "crocodile", "type": "Danh từ", "ipa": "/ˈkrɒkədaɪl/", "translation": "Con cá sấu", "usage": "Động vật bò sát lớn, sống dưới nước, có hàm răng sắc nhọn.", "examples": [{ "en": "The crocodile has a long tail.", "vi": "Con cá sấu có một cái đuôi dài." }] },
          { "word": "giraffe", "type": "Danh từ", "ipa": "/dʒəˈrɑːf/", "translation": "Con hươu cao cổ", "usage": "Động vật ăn cỏ có cổ rất cao và đốm trên người.", "examples": [{ "en": "The giraffe is eating leaves from the tall tree.", "vi": "Con hươu cao cổ đang ăn lá từ cái cây cao." }] },
          { "word": "hippo", "type": "Danh từ", "ipa": "/ˈhɪpəʊ/", "translation": "Con hà mã", "usage": "Động vật ăn cỏ lớn, da dày, thích ngâm mình dưới nước.", "examples": [{ "en": "The hippo is very big and heavy.", "vi": "Con hà mã rất to và nặng." }] },
          { "word": "lion", "type": "Danh từ", "ipa": "/ˈlaɪən/", "translation": "Con sư tử", "usage": "Động vật ăn thịt lớn thuộc họ mèo, chúa tể sơn lâm.", "examples": [{ "en": "We can see a brave lion in the cage.", "vi": "Chúng ta có thể thấy một con sư tử dũng cảm trong chuồng." }] },
          { "word": "roar", "type": "Động từ", "ipa": "/rɔː(r)/", "translation": "Gầm, hét lớn", "usage": "Tiếng gầm rú lớn của các loài thú dữ như sư tử, hổ.", "examples": [{ "en": "The lion roars loudly at the zoo.", "vi": "Con sư tử gầm vang lớn ở sở thú." }] }
        ],
        "conversation": [
          { "speaker": "Tom", "text": "Let's go watch the lions, Minh." },
          { "speaker": "Minh", "text": "No, I'm scared. They roar very loudly!" },
          { "speaker": "Tom", "text": "Don't worry, they are in the cage. Look, they are very brave!" }
        ]
      },
      {
        "id": 20,
        "title": "Unit 20: At summer camp",
        "topic": "Hoạt động cắm trại hè",
        "vocabulary": [
          { "word": "summer camp", "type": "Danh từ", "ipa": "/ˈsʌmə kæmp/", "translation": "Trại hè", "usage": "Kỳ cắm trại, sinh hoạt tập thể của học sinh vào mùa hè.", "examples": [{ "en": "I have many new friends at summer camp.", "vi": "Tớ có nhiều người bạn mới tại trại hè." }] },
          { "word": "building a campfire", "type": "Cụm danh từ", "ipa": "/ˈbɪldɪŋ ə ˈkæmpfaɪə(r)/", "translation": "Hoạt động dựng lửa trại", "usage": "Chụm củi và đốt lửa trại ngoài trời khi đi cắm trại.", "examples": [{ "en": "We are building a campfire in the evening.", "vi": "Chúng tớ đang dựng lửa trại vào buổi tối." }] },
          { "word": "dancing", "type": "Danh từ/Động từ-ing", "ipa": "/ˈdɑːnsɪŋ/", "translation": "Hoạt động nhảy múa", "usage": "Khiêu vũ, múa hát theo nhạc.", "examples": [{ "en": "They like singing and dancing around the campfire.", "vi": "Họ thích ca hát và nhảy múa xung quanh lửa trại." }] },
          { "word": "email", "type": "Danh từ", "ipa": "/ˈiːmeɪl/", "translation": "Thư điện tử", "usage": "Thư viết gửi qua mạng internet.", "examples": [{ "en": "I will send an email to my teacher.", "vi": "Tớ sẽ gửi một thư điện tử cho cô giáo của tớ." }] }
        ],
        "conversation": [
          { "speaker": "Lucy", "text": "Are you having fun at the summer camp, Nam?" },
          { "speaker": "Nam", "text": "Yes, I am! We are building a campfire and dancing now." },
          { "speaker": "Lucy", "text": "That sounds wonderful. Remember to write an email to your parents!" },
          { "speaker": "Nam", "text": "I will do it tonight. Thank you!" }
        ]
      }
    ]
  }
};

// Cơ sở dữ liệu 500+ từ vựng thông dụng từ điển của bé
const DICTIONARY_DATA = [
  {
    "word": "cat",
    "type": "Danh từ",
    "ipa": "/kæt/",
    "translation": "con mèo",
    "emoji": "🐱",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The cat is sleeping.",
        "vi": "Con mèo đang ngủ."
      }
    ]
  },
  {
    "word": "dog",
    "type": "Danh từ",
    "ipa": "/dɒɡ/",
    "translation": "con chó",
    "emoji": "🐶",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The dog is barking.",
        "vi": "Con chó đang sủa."
      }
    ]
  },
  {
    "word": "rabbit",
    "type": "Danh từ",
    "ipa": "/ˈræbɪt/",
    "translation": "con thỏ",
    "emoji": "🐰",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The rabbit eats carrots.",
        "vi": "Con thỏ ăn cà rốt."
      }
    ]
  },
  {
    "word": "elephant",
    "type": "Danh từ",
    "ipa": "/ˈelɪfənt/",
    "translation": "con voi",
    "emoji": "🐘",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The elephant is very big.",
        "vi": "Con voi rất là to."
      }
    ]
  },
  {
    "word": "monkey",
    "type": "Danh từ",
    "ipa": "/ˈmʌŋki/",
    "translation": "con khỉ",
    "emoji": "🐒",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "Monkeys love bananas.",
        "vi": "Những con khỉ thích chuối."
      }
    ]
  },
  {
    "word": "tiger",
    "type": "Danh từ",
    "ipa": "/ˈtaɪɡə(r)/",
    "translation": "con hổ",
    "emoji": "🐯",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The tiger runs fast.",
        "vi": "Con hổ chạy rất nhanh."
      }
    ]
  },
  {
    "word": "bear",
    "type": "Danh từ",
    "ipa": "/beə(r)/",
    "translation": "con gấu",
    "emoji": "🐻",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The bear likes honey.",
        "vi": "Con gấu thích mật ong."
      }
    ]
  },
  {
    "word": "bird",
    "type": "Danh từ",
    "ipa": "/bɜːd/",
    "translation": "con chim",
    "emoji": "🐦",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "A bird is singing in the tree.",
        "vi": "Một chú chim đang hót trên cây."
      }
    ]
  },
  {
    "word": "fish",
    "type": "Danh từ",
    "ipa": "/fɪʃ/",
    "translation": "con cá",
    "emoji": "🐟",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "Fish swim in the water.",
        "vi": "Cá bơi dưới nước."
      }
    ]
  },
  {
    "word": "lion",
    "type": "Danh từ",
    "ipa": "/ˈlaɪən/",
    "translation": "con sư tử",
    "emoji": "🦁",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The lion is the king of the jungle.",
        "vi": "Sư tử là chúa tể sơn lâm."
      }
    ]
  },
  {
    "word": "mouse",
    "type": "Danh từ",
    "ipa": "/maʊs/",
    "translation": "con chuột",
    "emoji": "🐭",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The mouse likes cheese.",
        "vi": "Con chuột thích phô mai."
      }
    ]
  },
  {
    "word": "cow",
    "type": "Danh từ",
    "ipa": "/kaʊ/",
    "translation": "con bò",
    "emoji": "🐮",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The cow eats grass.",
        "vi": "Con bò ăn cỏ."
      }
    ]
  },
  {
    "word": "sheep",
    "type": "Danh từ",
    "ipa": "/ʃiːp/",
    "translation": "con cừu",
    "emoji": "🐑",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The sheep has white wool.",
        "vi": "Con cừu có bộ lông trắng."
      }
    ]
  },
  {
    "word": "pig",
    "type": "Danh từ",
    "ipa": "/pɪɡ/",
    "translation": "con heo, con lợn",
    "emoji": "🐷",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The pig is muddy.",
        "vi": "Con heo bị lấm bùn."
      }
    ]
  },
  {
    "word": "chicken",
    "type": "Danh từ",
    "ipa": "/ˈtʃɪkɪn/",
    "translation": "con gà",
    "emoji": "🐔",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The chicken lays an egg.",
        "vi": "Con gà đẻ một quả trứng."
      }
    ]
  },
  {
    "word": "horse",
    "type": "Danh từ",
    "ipa": "/hɔːs/",
    "translation": "con ngựa",
    "emoji": "🐴",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "He rides a black horse.",
        "vi": "Cậu ấy cưỡi một con ngựa đen."
      }
    ]
  },
  {
    "word": "duck",
    "type": "Danh từ",
    "ipa": "/dʌk/",
    "translation": "con vịt",
    "emoji": "🦆",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The duck swims in the pond.",
        "vi": "Con vịt bơi dưới ao."
      }
    ]
  },
  {
    "word": "frog",
    "type": "Danh từ",
    "ipa": "/frɒɡ/",
    "translation": "con ếch",
    "emoji": "🐸",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The green frog jumps high.",
        "vi": "Con ếch xanh nhảy cao."
      }
    ]
  },
  {
    "word": "bee",
    "type": "Danh từ",
    "ipa": "/biː/",
    "translation": "con ong",
    "emoji": "🐝",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The bee makes honey.",
        "vi": "Con ong làm ra mật ong."
      }
    ]
  },
  {
    "word": "spider",
    "type": "Danh từ",
    "ipa": "/ˈspaɪdə(r)/",
    "translation": "con nhện",
    "emoji": "🕷️",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The spider makes a web.",
        "vi": "Con nhện giăng tơ."
      }
    ]
  },
  {
    "word": "snake",
    "type": "Danh từ",
    "ipa": "/sneɪk/",
    "translation": "con rắn",
    "emoji": "🐍",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "I am afraid of snakes.",
        "vi": "Tớ rất sợ rắn."
      }
    ]
  },
  {
    "word": "zebra",
    "type": "Danh từ",
    "ipa": "/ˈzebrə/",
    "translation": "con ngựa vằn",
    "emoji": "🦓",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The zebra has stripes.",
        "vi": "Ngựa vằn có các sọc đen trắng."
      }
    ]
  },
  {
    "word": "kangaroo",
    "type": "Danh từ",
    "ipa": "/ˌkæŋɡəˈruː/",
    "translation": "con chuột túi",
    "emoji": "🦘",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "Kangaroos live in Australia.",
        "vi": "Chuột túi sống ở nước Úc."
      }
    ]
  },
  {
    "word": "panda",
    "type": "Danh từ",
    "ipa": "/ˈpændə/",
    "translation": "gấu trúc",
    "emoji": "🐼",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The panda eats bamboo.",
        "vi": "Gấu trúc ăn tre."
      }
    ]
  },
  {
    "word": "fox",
    "type": "Danh từ",
    "ipa": "/fɒks/",
    "translation": "con cáo",
    "emoji": "🦊",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The fox is very clever.",
        "vi": "Con cáo rất thông minh."
      }
    ]
  },
  {
    "word": "wolf",
    "type": "Danh từ",
    "ipa": "/wʊlf/",
    "translation": "con sói",
    "emoji": "🐺",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The wolf howls at the moon.",
        "vi": "Con sói hú dưới ánh trăng."
      }
    ]
  },
  {
    "word": "deer",
    "type": "Danh từ",
    "ipa": "/dɪə(r)/",
    "translation": "con nai",
    "emoji": "🦌",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The deer runs in the forest.",
        "vi": "Con nai chạy trong rừng."
      }
    ]
  },
  {
    "word": "squirrel",
    "type": "Danh từ",
    "ipa": "/ˈskwɪrəl/",
    "translation": "con sóc",
    "emoji": "🐿️",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The squirrel gathers nuts.",
        "vi": "Con sóc nhặt hạt dẻ."
      }
    ]
  },
  {
    "word": "dolphin",
    "type": "Danh từ",
    "ipa": "/ˈdɒlfɪn/",
    "translation": "cá heo",
    "emoji": "🐬",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "Dolphins are very friendly.",
        "vi": "Cá heo rất thân thiện."
      }
    ]
  },
  {
    "word": "whale",
    "type": "Danh từ",
    "ipa": "/weɪl/",
    "translation": "cá voi",
    "emoji": "🐳",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The blue whale is huge.",
        "vi": "Cá voi xanh rất khổng lồ."
      }
    ]
  },
  {
    "word": "shark",
    "type": "Danh từ",
    "ipa": "/ʃɑːk/",
    "translation": "cá mập",
    "emoji": "🦈",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The shark has sharp teeth.",
        "vi": "Cá mập có răng sắc nhọn."
      }
    ]
  },
  {
    "word": "octopus",
    "type": "Danh từ",
    "ipa": "/ˈɒktəpəs/",
    "translation": "con bạch tuộc",
    "emoji": "🐙",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The octopus has eight arms.",
        "vi": "Bạch tuộc có tám xúc tu."
      }
    ]
  },
  {
    "word": "penguin",
    "type": "Danh từ",
    "ipa": "/ˈpeŋɡwɪn/",
    "translation": "chim cánh cụt",
    "emoji": "🐧",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "Penguins walk slowly.",
        "vi": "Chim cánh cụt đi bộ chậm chạp."
      }
    ]
  },
  {
    "word": "owl",
    "type": "Danh từ",
    "ipa": "/aʊl/",
    "translation": "con cú mèo",
    "emoji": "🦉",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The owl wakes up at night.",
        "vi": "Cú mèo thức giấc vào ban đêm."
      }
    ]
  },
  {
    "word": "parrot",
    "type": "Danh từ",
    "ipa": "/ˈpærət/",
    "translation": "con vẹt",
    "emoji": "🦜",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The parrot can talk.",
        "vi": "Con vẹt có thể nói chuyện."
      }
    ]
  },
  {
    "word": "turtle",
    "type": "Danh từ",
    "ipa": "/ˈtɜːtl/",
    "translation": "con rùa",
    "emoji": "🐢",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The turtle moves slowly.",
        "vi": "Con rùa di chuyển chậm."
      }
    ]
  },
  {
    "word": "butterfly",
    "type": "Danh từ",
    "ipa": "/ˈbʌtəflaɪ/",
    "translation": "con bướm",
    "emoji": "🦋",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The butterfly is beautiful.",
        "vi": "Con bướm rất xinh đẹp."
      }
    ]
  },
  {
    "word": "snail",
    "type": "Danh từ",
    "ipa": "/sneɪl/",
    "translation": "con ốc sên",
    "emoji": "🐌",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The snail leaves a trail.",
        "vi": "Ốc sên để lại một vệt đi."
      }
    ]
  },
  {
    "word": "crab",
    "type": "Danh từ",
    "ipa": "/kræb/",
    "translation": "con cua",
    "emoji": "🦀",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The crab walks sideways.",
        "vi": "Con cua đi ngang."
      }
    ]
  },
  {
    "word": "shrimp",
    "type": "Danh từ",
    "ipa": "/ʃrɪmp/",
    "translation": "con tôm",
    "emoji": "🦐",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The shrimp lives in the sea.",
        "vi": "Con tôm sống ở dưới biển."
      }
    ]
  },
  {
    "word": "ant",
    "type": "Danh từ",
    "ipa": "/ænt/",
    "translation": "con kiến",
    "emoji": "🐜",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The ant is very small.",
        "vi": "Con kiến rất nhỏ bé."
      }
    ]
  },
  {
    "word": "ladybug",
    "type": "Danh từ",
    "ipa": "/ˈleɪdibʌɡ/",
    "translation": "con bọ rùa",
    "emoji": "🐞",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "A ladybug has black spots.",
        "vi": "Bọ rùa có các đốm đen."
      }
    ]
  },
  {
    "word": "koala",
    "type": "Danh từ",
    "ipa": "/kəʊˈɑːlə/",
    "translation": "gấu túi",
    "emoji": "🐨",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The koala sleeps on the tree.",
        "vi": "Gấu túi ngủ trên cây."
      }
    ]
  },
  {
    "word": "dinosaur",
    "type": "Danh từ",
    "ipa": "/ˈdaɪnəsɔː(r)/",
    "translation": "khủng long",
    "emoji": "🦖",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "Dinosaurs lived long ago.",
        "vi": "Khủng long đã sống từ lâu rồi."
      }
    ]
  },
  {
    "word": "goat",
    "type": "Danh từ",
    "ipa": "/ɡəʊt/",
    "translation": "con dê",
    "emoji": "🐐",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The goat has horns.",
        "vi": "Con dê có sừng."
      }
    ]
  },
  {
    "word": "camel",
    "type": "Danh từ",
    "ipa": "/ˈkæml/",
    "translation": "con lạc đà",
    "emoji": "🐫",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "Camels live in deserts.",
        "vi": "Lạc đà sống ở sa mạc."
      }
    ]
  },
  {
    "word": "hippo",
    "type": "Danh từ",
    "ipa": "/ˈhɪpəʊ/",
    "translation": "con hà mã",
    "emoji": "🦛",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The hippo opens its mouth wide.",
        "vi": "Con hà mã há to miệng."
      }
    ]
  },
  {
    "word": "giraffe",
    "type": "Danh từ",
    "ipa": "/dʒəˈrɑːf/",
    "translation": "hươu cao cổ",
    "emoji": "🦒",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "Giraffes eat leaves.",
        "vi": "Hươu cao cổ ăn lá cây."
      }
    ]
  },
  {
    "word": "gorilla",
    "type": "Danh từ",
    "ipa": "/ɡəˈrɪlə/",
    "translation": "khỉ đột",
    "emoji": "🦍",
    "usage": "Từ vựng thuộc chủ đề: Động vật.",
    "examples": [
      {
        "en": "The gorilla is very strong.",
        "vi": "Khỉ đột rất mạnh mẽ."
      }
    ]
  },
  {
    "word": "apple",
    "type": "Danh từ",
    "ipa": "/ˈæpl/",
    "translation": "quả táo",
    "emoji": "🍎",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "I eat an apple daily.",
        "vi": "Tớ ăn một quả táo mỗi ngày."
      }
    ]
  },
  {
    "word": "banana",
    "type": "Danh từ",
    "ipa": "/bəˈnɑːnə/",
    "translation": "quả chuối",
    "emoji": "🍌",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "The banana is sweet.",
        "vi": "Quả chuối rất ngọt."
      }
    ]
  },
  {
    "word": "orange",
    "type": "Danh từ",
    "ipa": "/ˈɒrɪndʒ/",
    "translation": "quả cam",
    "emoji": "🍊",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Orange juice is good.",
        "vi": "Nước cam rất tốt."
      }
    ]
  },
  {
    "word": "grape",
    "type": "Danh từ",
    "ipa": "/ɡreɪp/",
    "translation": "quả nho",
    "emoji": "🍇",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "I like green grapes.",
        "vi": "Tớ thích nho xanh."
      }
    ]
  },
  {
    "word": "strawberry",
    "type": "Danh từ",
    "ipa": "/ˈstrɔːbəri/",
    "translation": "quả dâu tây",
    "emoji": "🍓",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Strawberries are red.",
        "vi": "Dâu tây có màu đỏ."
      }
    ]
  },
  {
    "word": "watermelon",
    "type": "Danh từ",
    "ipa": "/ˈwɔːtəmelən/",
    "translation": "quả dưa hấu",
    "emoji": "🍉",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Watermelon is juicy.",
        "vi": "Dưa hấu rất nhiều nước."
      }
    ]
  },
  {
    "word": "peach",
    "type": "Danh từ",
    "ipa": "/piːtʃ/",
    "translation": "quả đào",
    "emoji": "🍑",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "The peach is soft.",
        "vi": "Quả đào rất mềm mại."
      }
    ]
  },
  {
    "word": "pear",
    "type": "Danh từ",
    "ipa": "/peə(r)/",
    "translation": "quả lê",
    "emoji": "🍐",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "The pear is sweet and yellow.",
        "vi": "Quả lê ngọt và có màu vàng."
      }
    ]
  },
  {
    "word": "cherry",
    "type": "Danh từ",
    "ipa": "/ˈtʃeri/",
    "translation": "quả anh đào",
    "emoji": "🍒",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "A cherry is small.",
        "vi": "Quả anh đào rất nhỏ."
      }
    ]
  },
  {
    "word": "mango",
    "type": "Danh từ",
    "ipa": "/ˈmæŋɡəʊ/",
    "translation": "quả xoài",
    "emoji": "🥭",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Mangoes are delicious.",
        "vi": "Xoài rất là ngon."
      }
    ]
  },
  {
    "word": "pineapple",
    "type": "Danh từ",
    "ipa": "/ˈpaɪnæpl/",
    "translation": "quả dứa (thơm)",
    "emoji": "🍍",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Pineapples are sweet and sour.",
        "vi": "Quả dứa có vị chua ngọt."
      }
    ]
  },
  {
    "word": "coconut",
    "type": "Danh từ",
    "ipa": "/ˈkəʊkənʌt/",
    "translation": "quả dừa",
    "emoji": "🥥",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Coconut water is sweet.",
        "vi": "Nước dừa rất ngọt."
      }
    ]
  },
  {
    "word": "lemon",
    "type": "Danh từ",
    "ipa": "/ˈlemən/",
    "translation": "quả chanh vàng",
    "emoji": "🍋",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Lemon is sour.",
        "vi": "Chanh vàng có vị chua."
      }
    ]
  },
  {
    "word": "lime",
    "type": "Danh từ",
    "ipa": "/laɪm/",
    "translation": "quả chanh ta (xanh)",
    "emoji": "🍋",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Lime is sour and green.",
        "vi": "Chanh ta chua và màu xanh."
      }
    ]
  },
  {
    "word": "melon",
    "type": "Danh từ",
    "ipa": "/ˈmelən/",
    "translation": "quả dưa lưới/dưa gang",
    "emoji": "🍈",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Melon is sweet.",
        "vi": "Dưa lưới rất ngọt."
      }
    ]
  },
  {
    "word": "kiwi",
    "type": "Danh từ",
    "ipa": "/ˈkiːwiː/",
    "translation": "quả kiwi",
    "emoji": "🥝",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Kiwi has brown skin.",
        "vi": "Kiwi có vỏ màu nâu."
      }
    ]
  },
  {
    "word": "plum",
    "type": "Danh từ",
    "ipa": "/plʌm/",
    "translation": "quả mận",
    "emoji": "🍑",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "The plum is purple.",
        "vi": "Quả mận có màu tím."
      }
    ]
  },
  {
    "word": "papaya",
    "type": "Danh từ",
    "ipa": "/pəˈpaɪə/",
    "translation": "quả đu đủ",
    "emoji": "🥭",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Papaya is orange inside.",
        "vi": "Đu đủ bên trong có màu cam."
      }
    ]
  },
  {
    "word": "avocado",
    "type": "Danh từ",
    "ipa": "/ˌævəˈkɑːdəʊ/",
    "translation": "quả bơ",
    "emoji": "🥑",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Avocado is creamy.",
        "vi": "Quả bơ ăn rất béo ngậy."
      }
    ]
  },
  {
    "word": "carrot",
    "type": "Danh từ",
    "ipa": "/ˈkærət/",
    "translation": "củ cà rốt",
    "emoji": "🥕",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Carrots are orange.",
        "vi": "Cà rốt có màu cam."
      }
    ]
  },
  {
    "word": "potato",
    "type": "Danh từ",
    "ipa": "/pəˈteɪtəʊ/",
    "translation": "củ khoai tây",
    "emoji": "🥔",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "I love potato chips.",
        "vi": "Tớ thích khoai tây chiên."
      }
    ]
  },
  {
    "word": "tomato",
    "type": "Danh từ",
    "ipa": "/təˈmɑːtəʊ/",
    "translation": "quả cà chua",
    "emoji": "🍅",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Tomatoes are red and round.",
        "vi": "Cà chua màu đỏ và tròn."
      }
    ]
  },
  {
    "word": "onion",
    "type": "Danh từ",
    "ipa": "/ˈʌnjən/",
    "translation": "củ hành tây",
    "emoji": "🧅",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Onions make me cry.",
        "vi": "Hành tây làm tớ cay mắt."
      }
    ]
  },
  {
    "word": "garlic",
    "type": "Danh từ",
    "ipa": "/ˈɡɑːlɪk/",
    "translation": "củ tỏi",
    "emoji": "🧄",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Garlic has a strong smell.",
        "vi": "Tỏi có mùi rất nồng."
      }
    ]
  },
  {
    "word": "cabbage",
    "type": "Danh từ",
    "ipa": "/ˈkæbɪdʒ/",
    "translation": "bắp cải",
    "emoji": "🥬",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Cabbage is green.",
        "vi": "Bắp cải có màu xanh."
      }
    ]
  },
  {
    "word": "cucumber",
    "type": "Danh từ",
    "ipa": "/ˈkjuːkʌmbə(r)/",
    "translation": "dưa chuột",
    "emoji": "🥒",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Cucumber is fresh.",
        "vi": "Dưa chuột ăn rất mát."
      }
    ]
  },
  {
    "word": "pumpkin",
    "type": "Danh từ",
    "ipa": "/ˈpʌmpkɪn/",
    "translation": "quả bí ngô",
    "emoji": "🎃",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Pumpkins are big.",
        "vi": "Quả bí ngô rất to."
      }
    ]
  },
  {
    "word": "corn",
    "type": "Danh từ",
    "ipa": "/kɔːn/",
    "translation": "bắp ngô",
    "emoji": "🌽",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Sweet corn is yellow.",
        "vi": "Ngô ngọt có màu vàng."
      }
    ]
  },
  {
    "word": "pea",
    "type": "Danh từ",
    "ipa": "/piː/",
    "translation": "hạt đậu Hà Lan",
    "emoji": "🫛",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Green peas are small.",
        "vi": "Đậu Hà Lan màu xanh và nhỏ."
      }
    ]
  },
  {
    "word": "bean",
    "type": "Danh từ",
    "ipa": "/biːn/",
    "translation": "hạt đậu, quả đỗ",
    "emoji": "🫘",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "I like black beans.",
        "vi": "Tớ thích hạt đậu đen."
      }
    ]
  },
  {
    "word": "broccoli",
    "type": "Danh từ",
    "ipa": "/ˈbrɒkəli/",
    "translation": "súp lơ xanh",
    "emoji": "🥦",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Broccoli is healthy.",
        "vi": "Súp lơ xanh rất tốt cho sức khỏe."
      }
    ]
  },
  {
    "word": "mushroom",
    "type": "Danh từ",
    "ipa": "/ˈmʌʃrʊm/",
    "translation": "cây nấm",
    "emoji": "🍄",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "The mushroom is small.",
        "vi": "Cây nấm rất nhỏ."
      }
    ]
  },
  {
    "word": "spinach",
    "type": "Danh từ",
    "ipa": "/ˈspɪnɪdʒ/",
    "translation": "rau chân vịt (cải bó xôi)",
    "emoji": "🥬",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Spinach makes you strong.",
        "vi": "Rau chân vịt giúp bạn khỏe mạnh."
      }
    ]
  },
  {
    "word": "chili",
    "type": "Danh từ",
    "ipa": "/ˈtʃɪli/",
    "translation": "quả ớt",
    "emoji": "🌶️",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Chili is very hot.",
        "vi": "Quả ớt rất cay."
      }
    ]
  },
  {
    "word": "eggplant",
    "type": "Danh từ",
    "ipa": "/ˈeɡplɑːnt/",
    "translation": "quả cà tím",
    "emoji": "🍆",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Eggplant is purple.",
        "vi": "Quả cà tím có màu tím."
      }
    ]
  },
  {
    "word": "sweet potato",
    "type": "Danh từ",
    "ipa": "/ˌswiːt pəˈteɪtəʊ/",
    "translation": "khoai lang",
    "emoji": "🍠",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Baked sweet potato is sweet.",
        "vi": "Khoai lang nướng rất ngọt."
      }
    ]
  },
  {
    "word": "radish",
    "type": "Danh từ",
    "ipa": "/ˈrædɪʃ/",
    "translation": "củ cải",
    "emoji": "🥕",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Radish is white or red.",
        "vi": "Củ cải có màu trắng hoặc đỏ."
      }
    ]
  },
  {
    "word": "peanut",
    "type": "Danh từ",
    "ipa": "/ˈpiːnʌt/",
    "translation": "hạt lạc (đậu phộng)",
    "emoji": "🥜",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "I like peanut butter.",
        "vi": "Tớ thích bơ đậu phộng."
      }
    ]
  },
  {
    "word": "ginger",
    "type": "Danh từ",
    "ipa": "/ˈdʒɪndʒə(r)/",
    "translation": "củ gừng",
    "emoji": "🫚",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Ginger is warm.",
        "vi": "Gừng có tính ấm."
      }
    ]
  },
  {
    "word": "lettuce",
    "type": "Danh từ",
    "ipa": "/ˈletɪs/",
    "translation": "rau xà lách",
    "emoji": "🥬",
    "usage": "Từ vựng thuộc chủ đề: Trái cây & Rau củ.",
    "examples": [
      {
        "en": "Lettuce is in the salad.",
        "vi": "Rau xà lách có ở trong đĩa salad."
      }
    ]
  },
  {
    "word": "milk",
    "type": "Danh từ",
    "ipa": "/mɪlk/",
    "translation": "sữa",
    "emoji": "🥛",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "I drink milk daily.",
        "vi": "Tớ uống sữa mỗi ngày."
      }
    ]
  },
  {
    "word": "water",
    "type": "Danh từ",
    "ipa": "/ˈwɔːtə(r)/",
    "translation": "nước uống",
    "emoji": "💧",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "Drink plenty of water.",
        "vi": "Hãy uống nhiều nước."
      }
    ]
  },
  {
    "word": "juice",
    "type": "Danh từ",
    "ipa": "/dʒuːs/",
    "translation": "nước hoa quả",
    "emoji": "🥤",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "I like orange juice.",
        "vi": "Tớ thích nước cam."
      }
    ]
  },
  {
    "word": "tea",
    "type": "Danh từ",
    "ipa": "/tiː/",
    "translation": "trà, chè",
    "emoji": "🍵",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "My mother drinks tea.",
        "vi": "Mẹ tớ uống trà."
      }
    ]
  },
  {
    "word": "bread",
    "type": "Danh từ",
    "ipa": "/bred/",
    "translation": "bánh mì",
    "emoji": "🍞",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "We buy fresh bread.",
        "vi": "Chúng tớ mua bánh mì tươi."
      }
    ]
  },
  {
    "word": "butter",
    "type": "Danh từ",
    "ipa": "/ˈbʌtə(r)/",
    "translation": "bơ (ăn)",
    "emoji": "🧈",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "Put butter on bread.",
        "vi": "Phết bơ lên bánh mì."
      }
    ]
  },
  {
    "word": "cheese",
    "type": "Danh từ",
    "ipa": "/tʃiːz/",
    "translation": "phô mai",
    "emoji": "🧀",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "Mice love cheese.",
        "vi": "Chuột rất thích phô mai."
      }
    ]
  },
  {
    "word": "egg",
    "type": "Danh từ",
    "ipa": "/eɡ/",
    "translation": "quả trứng",
    "emoji": "🥚",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "I want a boiled egg.",
        "vi": "Tớ muốn ăn trứng luộc."
      }
    ]
  },
  {
    "word": "rice",
    "type": "Danh từ",
    "ipa": "/raɪs/",
    "translation": "cơm, gạo",
    "emoji": "🍚",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "We eat rice every day.",
        "vi": "Chúng tớ ăn cơm hàng ngày."
      }
    ]
  },
  {
    "word": "soup",
    "type": "Danh từ",
    "ipa": "/suːp/",
    "translation": "canh, súp",
    "emoji": "🥣",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "The tomato soup is hot.",
        "vi": "Súp cà chua rất nóng."
      }
    ]
  },
  {
    "word": "meat",
    "type": "Danh từ",
    "ipa": "/miːt/",
    "translation": "thịt",
    "emoji": "🥩",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "My cat likes meat.",
        "vi": "Con mèo của tớ thích ăn thịt."
      }
    ]
  },
  {
    "word": "pizza",
    "type": "Danh từ",
    "ipa": "/ˈpiːtsə/",
    "translation": "bánh pizza",
    "emoji": "🍕",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "Let's share a pizza.",
        "vi": "Chúng mình cùng chia pizza nhé."
      }
    ]
  },
  {
    "word": "cake",
    "type": "Danh từ",
    "ipa": "/keɪk/",
    "translation": "bánh ngọt",
    "emoji": "🍰",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "I have a birthday cake.",
        "vi": "Tớ có một chiếc bánh sinh nhật."
      }
    ]
  },
  {
    "word": "cookie",
    "type": "Danh từ",
    "ipa": "/ˈkʊki/",
    "translation": "bánh quy",
    "emoji": "🍪",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "I want a chocolate cookie.",
        "vi": "Tớ muốn ăn bánh quy sô-cô-la."
      }
    ]
  },
  {
    "word": "ice cream",
    "type": "Danh từ",
    "ipa": "/ˌaɪs ˈkriːm/",
    "translation": "kem",
    "emoji": "🍦",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "Ice cream is cold and sweet.",
        "vi": "Kem lạnh và ngọt ngào."
      }
    ]
  },
  {
    "word": "chocolate",
    "type": "Danh từ",
    "ipa": "/ˈtʃɒklət/",
    "translation": "sô-cô-la",
    "emoji": "🍫",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "I love sweet chocolate.",
        "vi": "Tớ yêu sô-cô-la ngọt."
      }
    ]
  },
  {
    "word": "candy",
    "type": "Danh từ",
    "ipa": "/ˈkændi/",
    "translation": "kẹo",
    "emoji": "🍬",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "Don't eat too much candy.",
        "vi": "Bé đừng ăn quá nhiều kẹo nhé."
      }
    ]
  },
  {
    "word": "honey",
    "type": "Danh từ",
    "ipa": "/ˈhʌni/",
    "translation": "mật ong",
    "emoji": "🍯",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "Honey is made by bees.",
        "vi": "Mật ong được làm ra bởi loài ong."
      }
    ]
  },
  {
    "word": "sandwich",
    "type": "Danh từ",
    "ipa": "/ˈsænwɪtʃ/",
    "translation": "bánh kẹp",
    "emoji": "🥪",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "I eat a ham sandwich.",
        "vi": "Tớ ăn một cái bánh kẹp thịt."
      }
    ]
  },
  {
    "word": "hamburger",
    "type": "Danh từ",
    "ipa": "/ˈhæmbɜːɡə(r)/",
    "translation": "bánh kẹp thịt",
    "emoji": "🍔",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "He likes hamburgers.",
        "vi": "Cậu ấy thích hamburger."
      }
    ]
  },
  {
    "word": "sausage",
    "type": "Danh từ",
    "ipa": "/ˈsɒsɪdʒ/",
    "translation": "xúc xích",
    "emoji": "🌭",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "The sausage is delicious.",
        "vi": "Món xúc xích rất ngon."
      }
    ]
  },
  {
    "word": "noodles",
    "type": "Danh từ",
    "ipa": "/ˈnuːdlz/",
    "translation": "mì sợi",
    "emoji": "🍜",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "I have hot noodles.",
        "vi": "Tớ ăn bát mì nóng."
      }
    ]
  },
  {
    "word": "yogurt",
    "type": "Danh từ",
    "ipa": "/ˈjɒɡət/",
    "translation": "sữa chua",
    "emoji": "🥛",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "Strawberry yogurt is tasty.",
        "vi": "Sữa chua dâu tây ăn ngon tuyệt."
      }
    ]
  },
  {
    "word": "sugar",
    "type": "Danh từ",
    "ipa": "/ˈʃʊɡə(r)/",
    "translation": "đường (ăn)",
    "emoji": "🍬",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "Sugar is very sweet.",
        "vi": "Đường ăn rất ngọt."
      }
    ]
  },
  {
    "word": "salt",
    "type": "Danh từ",
    "ipa": "/sɔːlt/",
    "translation": "muối ăn",
    "emoji": "🧂",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "Salt is white and salty.",
        "vi": "Muối màu trắng và mặn."
      }
    ]
  },
  {
    "word": "popcorn",
    "type": "Danh từ",
    "ipa": "/ˈpɒpkɔːn/",
    "translation": "bỏng ngô",
    "emoji": "🍿",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "We eat popcorn at the cinema.",
        "vi": "Chúng tớ ăn bỏng ngô ở rạp phim."
      }
    ]
  },
  {
    "word": "salad",
    "type": "Danh từ",
    "ipa": "/ˈsæləd/",
    "translation": "rau trộn",
    "emoji": "🥗",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "Fruit salad is fresh.",
        "vi": "Rau trộn trái cây ăn mát."
      }
    ]
  },
  {
    "word": "spaghetti",
    "type": "Danh từ",
    "ipa": "/spəˈɡeti/",
    "translation": "mì Ý",
    "emoji": "🍝",
    "usage": "Từ vựng thuộc chủ đề: Đồ ăn & Thức uống.",
    "examples": [
      {
        "en": "I like spaghetti with tomato sauce.",
        "vi": "Tớ thích mì Ý sốt cà chua."
      }
    ]
  },
  {
    "word": "school",
    "type": "Danh từ",
    "ipa": "/skuːl/",
    "translation": "trường học",
    "emoji": "🏫",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "I go to school.",
        "vi": "Tớ đi đến trường."
      }
    ]
  },
  {
    "word": "class",
    "type": "Danh từ",
    "ipa": "/klɑːs/",
    "translation": "lớp học",
    "emoji": "🏫",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Our class is big.",
        "vi": "Lớp học của chúng tớ rất to."
      }
    ]
  },
  {
    "word": "teacher",
    "type": "Danh từ",
    "ipa": "/ˈtiːtʃə(r)/",
    "translation": "thầy/cô giáo",
    "emoji": "👩‍🏫",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "The teacher writes on the board.",
        "vi": "Cô giáo viết bài lên bảng."
      }
    ]
  },
  {
    "word": "student",
    "type": "Danh từ",
    "ipa": "/ˈstjuːdnt/",
    "translation": "học sinh, sinh viên",
    "emoji": "🧑‍🎓",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "I am a primary school student.",
        "vi": "Tớ là học sinh tiểu học."
      }
    ]
  },
  {
    "word": "book",
    "type": "Danh từ",
    "ipa": "/bʊk/",
    "translation": "quyển sách",
    "emoji": "📖",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "I read an English book.",
        "vi": "Tớ đọc một cuốn sách tiếng Anh."
      }
    ]
  },
  {
    "word": "notebook",
    "type": "Danh từ",
    "ipa": "/ˈnəʊtbʊk/",
    "translation": "vở viết",
    "emoji": "📓",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Write notes in your notebook.",
        "vi": "Hãy viết bài vào vở của bạn."
      }
    ]
  },
  {
    "word": "pen",
    "type": "Danh từ",
    "ipa": "/pen/",
    "translation": "bút mực",
    "emoji": "🖊️",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "I write with a blue pen.",
        "vi": "Tớ viết bằng bút mực xanh."
      }
    ]
  },
  {
    "word": "pencil",
    "type": "Danh từ",
    "ipa": "/ˈpensl/",
    "translation": "bút chì",
    "emoji": "✏️",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "I draw with a pencil.",
        "vi": "Tớ vẽ tranh bằng bút chì."
      }
    ]
  },
  {
    "word": "ruler",
    "type": "Danh từ",
    "ipa": "/ˈruːlə(r)/",
    "translation": "thước kẻ",
    "emoji": "📏",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Measure with a ruler.",
        "vi": "Đo khoảng cách bằng thước kẻ."
      }
    ]
  },
  {
    "word": "eraser",
    "type": "Danh từ",
    "ipa": "/ɪˈreɪsə(r)/",
    "translation": "cục tẩy (gôm)",
    "emoji": "🧼",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Erase errors with an eraser.",
        "vi": "Tẩy các nét vẽ sai bằng cục tẩy."
      }
    ]
  },
  {
    "word": "bag",
    "type": "Danh từ",
    "ipa": "/bæɡ/",
    "translation": "cặp sách, cái túi",
    "emoji": "🎒",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Put books in your bag.",
        "vi": "Hãy cất sách vào cặp."
      }
    ]
  },
  {
    "word": "desk",
    "type": "Danh từ",
    "ipa": "/desk/",
    "translation": "bàn học (có hộc)",
    "emoji": " desks",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Sit at your desk.",
        "vi": "Hãy ngồi vào bàn học của con."
      }
    ]
  },
  {
    "word": "chair",
    "type": "Danh từ",
    "ipa": "/tʃeə(r)/",
    "translation": "cái ghế",
    "emoji": "🪑",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Sit on the chair.",
        "vi": "Hãy ngồi lên ghế."
      }
    ]
  },
  {
    "word": "board",
    "type": "Danh từ",
    "ipa": "/bɔːd/",
    "translation": "bảng viết",
    "emoji": "📋",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Look at the black board.",
        "vi": "Bé hãy nhìn lên bảng đen."
      }
    ]
  },
  {
    "word": "crayon",
    "type": "Danh từ",
    "ipa": "/ˈkreɪən/",
    "translation": "bút màu sáp",
    "emoji": "🖍️",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Color with crayons.",
        "vi": "Hãy tô màu bằng sáp màu."
      }
    ]
  },
  {
    "word": "paper",
    "type": "Danh từ",
    "ipa": "/ˈpeɪpə(r)/",
    "translation": "tờ giấy",
    "emoji": "📄",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Draw on a sheet of paper.",
        "vi": "Hãy vẽ tranh lên một tờ giấy."
      }
    ]
  },
  {
    "word": "scissors",
    "type": "Danh từ",
    "ipa": "/ˈsɪzəz/",
    "translation": "cái kéo",
    "emoji": "✂️",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Cut paper with scissors.",
        "vi": "Cắt giấy bằng kéo."
      }
    ]
  },
  {
    "word": "glue",
    "type": "Danh từ",
    "ipa": "/ɡluː/",
    "translation": "hồ dán (keo)",
    "emoji": "🧪",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Stick paper with glue.",
        "vi": "Dán giấy bằng hồ dán."
      }
    ]
  },
  {
    "word": "clock",
    "type": "Danh từ",
    "ipa": "/klɒk/",
    "translation": "đồng hồ treo tường",
    "emoji": "⏰",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Look at the school clock.",
        "vi": "Hãy nhìn vào đồng hồ của trường."
      }
    ]
  },
  {
    "word": "map",
    "type": "Danh từ",
    "ipa": "/mæp/",
    "translation": "bản đồ",
    "emoji": "🗺️",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "The map is on the wall.",
        "vi": "Bản đồ treo trên tường."
      }
    ]
  },
  {
    "word": "backpack",
    "type": "Danh từ",
    "ipa": "/ˈbækpæk/",
    "translation": "ba lô",
    "emoji": "🎒",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "My backpack is red.",
        "vi": "Ba lô của tớ màu đỏ."
      }
    ]
  },
  {
    "word": "marker",
    "type": "Danh từ",
    "ipa": "/ˈmɑːkə(r)/",
    "translation": "bút dạ, bút viết bảng",
    "emoji": "🖍️",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "The teacher uses a marker.",
        "vi": "Cô giáo sử dụng bút dạ để viết."
      }
    ]
  },
  {
    "word": "classroom",
    "type": "Danh từ",
    "ipa": "/ˈklɑːsruːm/",
    "translation": "phòng học",
    "emoji": "🏫",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Our classroom is bright.",
        "vi": "Phòng học của chúng tớ rất sáng sủa."
      }
    ]
  },
  {
    "word": "homework",
    "type": "Danh từ",
    "ipa": "/ˈhəʊmwɜːk/",
    "translation": "bài tập về nhà",
    "emoji": "📝",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "I do my homework.",
        "vi": "Tớ làm bài tập về nhà."
      }
    ]
  },
  {
    "word": "library",
    "type": "Danh từ",
    "ipa": "/ˈlaɪbrəri/",
    "translation": "thư viện",
    "emoji": "📚",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Silence in the library.",
        "vi": "Hãy giữ im lặng trong thư viện."
      }
    ]
  },
  {
    "word": "playground",
    "type": "Danh từ",
    "ipa": "/ˈpleɪɡraʊnd/",
    "translation": "sân chơi",
    "emoji": "🛝",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "We play in the playground.",
        "vi": "Chúng tớ chơi ở sân chơi."
      }
    ]
  },
  {
    "word": "keyboard",
    "type": "Danh từ",
    "ipa": "/ˈkiːbɔːd/",
    "translation": "bàn phím",
    "emoji": "⌨️",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Type on the keyboard.",
        "vi": "Gõ chữ trên bàn phím."
      }
    ]
  },
  {
    "word": "computer",
    "type": "Danh từ",
    "ipa": "/kəmˈpjuːtə(r)/",
    "translation": "máy tính",
    "emoji": "💻",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "We have a computer.",
        "vi": "Chúng tớ có một chiếc máy tính."
      }
    ]
  },
  {
    "word": "bell",
    "type": "Danh từ",
    "ipa": "/bel/",
    "translation": "cái chuông",
    "emoji": "🔔",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "The school bell rings.",
        "vi": "Chuông trường học reo lên."
      }
    ]
  },
  {
    "word": "flag",
    "type": "Danh từ",
    "ipa": "/flæɡ/",
    "translation": "lá cờ",
    "emoji": "🚩",
    "usage": "Từ vựng thuộc chủ đề: Trường học.",
    "examples": [
      {
        "en": "Our flag is red with a star.",
        "vi": "Lá cờ nước mình màu đỏ có ngôi sao."
      }
    ]
  },
  {
    "word": "red",
    "type": "Tính từ",
    "ipa": "/red/",
    "translation": "màu đỏ",
    "emoji": "🔴",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "An apple is red.",
        "vi": "Quả táo có màu đỏ."
      }
    ]
  },
  {
    "word": "blue",
    "type": "Tính từ",
    "ipa": "/bluː/",
    "translation": "màu xanh dương",
    "emoji": "🔵",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "The sky is blue.",
        "vi": "Bầu trời màu xanh dương."
      }
    ]
  },
  {
    "word": "green",
    "type": "Tính từ",
    "ipa": "/ɡriːn/",
    "translation": "màu xanh lá",
    "emoji": "🟢",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "Grass is green.",
        "vi": "Cỏ có màu xanh lá."
      }
    ]
  },
  {
    "word": "yellow",
    "type": "Tính từ",
    "ipa": "/ˈjeləʊ/",
    "translation": "màu vàng",
    "emoji": "🟡",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "The sun is yellow.",
        "vi": "Mặt trời màu vàng."
      }
    ]
  },
  {
    "word": "pink",
    "type": "Tính từ",
    "ipa": "/pɪŋk/",
    "translation": "màu hồng",
    "emoji": "🌸",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "Roses can be pink.",
        "vi": "Hoa hồng có thể có màu hồng."
      }
    ]
  },
  {
    "word": "purple",
    "type": "Tính từ",
    "ipa": "/ˈpɜːpl/",
    "translation": "màu tím",
    "emoji": "🟣",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "The grapes are purple.",
        "vi": "Quả nho màu tím."
      }
    ]
  },
  {
    "word": "brown",
    "type": "Tính từ",
    "ipa": "/braʊn/",
    "translation": "màu nâu",
    "emoji": "🟤",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "The bear is brown.",
        "vi": "Con gấu màu nâu."
      }
    ]
  },
  {
    "word": "black",
    "type": "Tính từ",
    "ipa": "/blæk/",
    "translation": "màu đen",
    "emoji": "⚫",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "Night is black.",
        "vi": "Ban đêm màu đen."
      }
    ]
  },
  {
    "word": "white",
    "type": "Tính từ",
    "ipa": "/waɪt/",
    "translation": "màu trắng",
    "emoji": "⚪",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "Snow is white.",
        "vi": "Tuyết màu trắng."
      }
    ]
  },
  {
    "word": "gray",
    "type": "Tính từ",
    "ipa": "/ɡreɪ/",
    "translation": "màu xám",
    "emoji": "🔘",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "The cloud is gray.",
        "vi": "Đám mây màu xám."
      }
    ]
  },
  {
    "word": "circle",
    "type": "Danh từ",
    "ipa": "/ˈsɜːkl/",
    "translation": "hình tròn",
    "emoji": "⭕",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "A coin is a circle.",
        "vi": "Đồng xu là một hình tròn."
      }
    ]
  },
  {
    "word": "square",
    "type": "Danh từ",
    "ipa": "/skweə(r)/",
    "translation": "hình vuông",
    "emoji": "⏹️",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "A box is square.",
        "vi": "Cái hộp hình vuông."
      }
    ]
  },
  {
    "word": "triangle",
    "type": "Danh từ",
    "ipa": "/ˈtraɪæŋɡl/",
    "translation": "hình tam giác",
    "emoji": "🔺",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "A sandwich is a triangle.",
        "vi": "Bánh kẹp có hình tam giác."
      }
    ]
  },
  {
    "word": "rectangle",
    "type": "Danh từ",
    "ipa": "/ˈrektæŋɡl/",
    "translation": "hình chữ nhật",
    "emoji": "▭",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "The door is a rectangle.",
        "vi": "Cánh cửa là hình chữ nhật."
      }
    ]
  },
  {
    "word": "star",
    "type": "Danh từ",
    "ipa": "/stɑː(r)/",
    "translation": "hình ngôi sao",
    "emoji": "⭐",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "The yellow star is cute.",
        "vi": "Hình ngôi sao vàng rất đáng yêu."
      }
    ]
  },
  {
    "word": "heart",
    "type": "Danh từ",
    "ipa": "/hɑːt/",
    "translation": "hình trái tim",
    "emoji": "❤️",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "Draw a red heart.",
        "vi": "Vẽ một hình trái tim màu đỏ."
      }
    ]
  },
  {
    "word": "oval",
    "type": "Danh từ",
    "ipa": "/ˈəʊvl/",
    "translation": "hình bầu dục",
    "emoji": "🥚",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "An egg is oval.",
        "vi": "Quả trứng có hình bầu dục."
      }
    ]
  },
  {
    "word": "color",
    "type": "Danh từ",
    "ipa": "/ˈkʌlə(r)/",
    "translation": "màu sắc",
    "emoji": "🎨",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "What color is this?",
        "vi": "Đây là màu gì?"
      }
    ]
  },
  {
    "word": "rainbow",
    "type": "Danh từ",
    "ipa": "/ˈreɪnbəʊ/",
    "translation": "cầu vồng",
    "emoji": "🌈",
    "usage": "Từ vựng thuộc chủ đề: Màu sắc & Hình dạng.",
    "examples": [
      {
        "en": "The rainbow has seven colors.",
        "vi": "Cầu vồng có bảy màu."
      }
    ]
  },
  {
    "word": "family",
    "type": "Danh từ",
    "ipa": "/ˈfæməli/",
    "translation": "gia đình",
    "emoji": "👪",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "I love my family.",
        "vi": "Tớ yêu gia đình của tớ."
      }
    ]
  },
  {
    "word": "father",
    "type": "Danh từ",
    "ipa": "/ˈfɑːðə(r)/",
    "translation": "bố, cha",
    "emoji": "👨",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "My father works hard.",
        "vi": "Bố tớ làm việc chăm chỉ."
      }
    ]
  },
  {
    "word": "mother",
    "type": "Danh từ",
    "ipa": "/ˈmʌðə(r)/",
    "translation": "mẹ, má",
    "emoji": "👩",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "My mother is beautiful.",
        "vi": "Mẹ tớ rất đẹp."
      }
    ]
  },
  {
    "word": "brother",
    "type": "Danh từ",
    "ipa": "/ˈbrʌðə(r)/",
    "translation": "anh, em trai",
    "emoji": "👦",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "My brother plays games.",
        "vi": "Anh trai tớ chơi điện tử."
      }
    ]
  },
  {
    "word": "sister",
    "type": "Danh từ",
    "ipa": "/ˈsɪstə(r)/",
    "translation": "chị, em gái",
    "emoji": "👧",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "My sister has long hair.",
        "vi": "Em gái tớ có mái tóc dài."
      }
    ]
  },
  {
    "word": "baby",
    "type": "Danh từ",
    "ipa": "/ˈbeɪbi/",
    "translation": "em bé sơ sinh",
    "emoji": "👶",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "The baby is sleeping.",
        "vi": "Em bé đang ngủ."
      }
    ]
  },
  {
    "word": "grandfather",
    "type": "Danh từ",
    "ipa": "/ˈɡrænfɑːðə(r)/",
    "translation": "ông nội/ngoại",
    "emoji": "👴",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "My grandfather reads books.",
        "vi": "Ông của tớ đọc sách."
      }
    ]
  },
  {
    "word": "grandmother",
    "type": "Danh từ",
    "ipa": "/ˈɡrænmʌðə(r)/",
    "translation": "bà nội/ngoại",
    "emoji": "👵",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "My grandmother cooks dinner.",
        "vi": "Bà của tớ nấu bữa tối."
      }
    ]
  },
  {
    "word": "uncle",
    "type": "Danh từ",
    "ipa": "/ˈʌŋkl/",
    "translation": "chú, bác, cậu",
    "emoji": "👨",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "My uncle is a pilot.",
        "vi": "Chú tớ là phi công."
      }
    ]
  },
  {
    "word": "aunt",
    "type": "Danh từ",
    "ipa": "/ɑːnt/",
    "translation": "cô, dì, bác gái",
    "emoji": "👩",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "My aunt visits us.",
        "vi": "Bác gái đến thăm nhà tớ."
      }
    ]
  },
  {
    "word": "cousin",
    "type": "Danh từ",
    "ipa": "/ˈkʌzn/",
    "translation": "anh em họ",
    "emoji": "🧑",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "We play with our cousins.",
        "vi": "Chúng tớ chơi với anh em họ."
      }
    ]
  },
  {
    "word": "friend",
    "type": "Danh từ",
    "ipa": "/frend/",
    "translation": "bạn bè",
    "emoji": "🧑‍🤝‍🧑",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "You are my best friend.",
        "vi": "Cậu là người bạn tốt nhất của tớ."
      }
    ]
  },
  {
    "word": "doctor",
    "type": "Danh từ",
    "ipa": "/ˈdɒktə(r)/",
    "translation": "bác sĩ",
    "emoji": "🩺",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "The doctor checks me.",
        "vi": "Bác sĩ khám bệnh cho tớ."
      }
    ]
  },
  {
    "word": "nurse",
    "type": "Danh từ",
    "ipa": "/nɜːs/",
    "translation": "y tá",
    "emoji": "👩‍⚕️",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "The nurse is kind.",
        "vi": "Cô y tá rất tốt bụng."
      }
    ]
  },
  {
    "word": "police",
    "type": "Danh từ",
    "ipa": "/pəˈliːs/",
    "translation": "cảnh sát",
    "emoji": "👮",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "The police officer is brave.",
        "vi": "Chú cảnh sát rất dũng cảm."
      }
    ]
  },
  {
    "word": "driver",
    "type": "Danh từ",
    "ipa": "/ˈdraɪvə(r)/",
    "translation": "tài xế",
    "emoji": "🧑‍✈️",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "The bus driver stops.",
        "vi": "Bác tài xế xe buýt dừng xe."
      }
    ]
  },
  {
    "word": "pilot",
    "type": "Danh từ",
    "ipa": "/ˈpaɪlət/",
    "translation": "phi công",
    "emoji": "🧑‍✈️",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "The pilot flies a plane.",
        "vi": "Phi công lái máy bay."
      }
    ]
  },
  {
    "word": "chef",
    "type": "Danh từ",
    "ipa": "/ʃef/",
    "translation": "đầu bếp",
    "emoji": "🧑‍🍳",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "The chef cooks food.",
        "vi": "Đầu bếp nấu đồ ăn ngon."
      }
    ]
  },
  {
    "word": "dentist",
    "type": "Danh từ",
    "ipa": "/ˈdentɪst/",
    "translation": "nha sĩ",
    "emoji": "🧑‍⚕️",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "I visit the dentist.",
        "vi": "Tớ đi khám nha sĩ."
      }
    ]
  },
  {
    "word": "neighbor",
    "type": "Danh từ",
    "ipa": "/ˈneɪbə(r)/",
    "translation": "hàng xóm",
    "emoji": "🏡",
    "usage": "Từ vựng thuộc chủ đề: Gia đình & Nghề nghiệp.",
    "examples": [
      {
        "en": "Our neighbor is friendly.",
        "vi": "Người hàng xóm nhà tớ rất thân thiện."
      }
    ]
  },
  {
    "word": "house",
    "type": "Danh từ",
    "ipa": "/haʊs/",
    "translation": "ngôi nhà",
    "emoji": "🏠",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "I live in a house.",
        "vi": "Tớ sống trong một ngôi nhà."
      }
    ]
  },
  {
    "word": "room",
    "type": "Danh từ",
    "ipa": "/ruːm/",
    "translation": "phòng",
    "emoji": "🚪",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "Clean your room.",
        "vi": "Con hãy dọn dẹp phòng của mình."
      }
    ]
  },
  {
    "word": "bedroom",
    "type": "Danh từ",
    "ipa": "/ˈbedruːm/",
    "translation": "phòng ngủ",
    "emoji": "🛏️",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "I sleep in my bedroom.",
        "vi": "Tớ ngủ ở trong phòng ngủ."
      }
    ]
  },
  {
    "word": "bathroom",
    "type": "Danh từ",
    "ipa": "/ˈbɑːθruːm/",
    "translation": "phòng tắm",
    "emoji": "🚿",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "Wash hands in the bathroom.",
        "vi": "Hãy rửa tay trong phòng tắm."
      }
    ]
  },
  {
    "word": "kitchen",
    "type": "Danh từ",
    "ipa": "/ˈkɪtʃɪn/",
    "translation": "phòng bếp",
    "emoji": "🍳",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "Mom cooks in the kitchen.",
        "vi": "Mẹ nấu ăn ở trong bếp."
      }
    ]
  },
  {
    "word": "door",
    "type": "Danh từ",
    "ipa": "/dɔː(r)/",
    "translation": "cửa ra vào",
    "emoji": "🚪",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "Open the door.",
        "vi": "Hãy mở cửa ra."
      }
    ]
  },
  {
    "word": "window",
    "type": "Danh từ",
    "ipa": "/ˈwɪndəʊ/",
    "translation": "cửa sổ",
    "emoji": "🪟",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "Look out the window.",
        "vi": "Nhìn ra ngoài cửa sổ."
      }
    ]
  },
  {
    "word": "bed",
    "type": "Danh từ",
    "ipa": "/bed/",
    "translation": "cái giường",
    "emoji": "🛏️",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "The bed is soft.",
        "vi": "Cái giường rất êm ái."
      }
    ]
  },
  {
    "word": "pillow",
    "type": "Danh từ",
    "ipa": "/ˈpɪləʊ/",
    "translation": "cái gối",
    "emoji": "🛌",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "I have a soft pillow.",
        "vi": "Tớ có một cái gối êm."
      }
    ]
  },
  {
    "word": "blanket",
    "type": "Danh từ",
    "ipa": "/ˈblæŋkɪt/",
    "translation": "cái chăn, mền",
    "emoji": "🛌",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "Wrap yourself in a blanket.",
        "vi": "Hãy đắp chăn ấm vào con nhé."
      }
    ]
  },
  {
    "word": "table",
    "type": "Danh từ",
    "ipa": "/ˈteɪbl/",
    "translation": "cái bàn tròn/bàn ăn",
    "emoji": "🪟",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "Dinner is on the table.",
        "vi": "Bữa tối bày sẵn trên bàn."
      }
    ]
  },
  {
    "word": "sofa",
    "type": "Danh từ",
    "ipa": "/ˈsəʊfə/",
    "translation": "ghế sofa",
    "emoji": "🛋️",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "Sit on the cozy sofa.",
        "vi": "Ngồi trên ghế sofa ấm áp."
      }
    ]
  },
  {
    "word": "lamp",
    "type": "Danh từ",
    "ipa": "/læmp/",
    "translation": "đèn bàn, đèn ngủ",
    "emoji": "💡",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "Turn on the desk lamp.",
        "vi": "Hãy bật chiếc đèn học lên."
      }
    ]
  },
  {
    "word": "mirror",
    "type": "Danh từ",
    "ipa": "/ˈmɪrə(r)/",
    "translation": "cái gương",
    "emoji": "🪞",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "I look in the mirror.",
        "vi": "Tớ soi gương."
      }
    ]
  },
  {
    "word": "fridge",
    "type": "Danh từ",
    "ipa": "/frɪdʒ/",
    "translation": "tủ lạnh",
    "emoji": "🧊",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "Milk is in the fridge.",
        "vi": "Sữa để ở trong tủ lạnh."
      }
    ]
  },
  {
    "word": "garden",
    "type": "Danh từ",
    "ipa": "/ˈɡɑːdn/",
    "translation": "khu vườn",
    "emoji": "🏡",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "Flowers grow in the garden.",
        "vi": "Hoa nở ở trong vườn."
      }
    ]
  },
  {
    "word": "key",
    "type": "Danh từ",
    "ipa": "/kiː/",
    "translation": "chìa khóa",
    "emoji": "🔑",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "Use the key to open.",
        "vi": "Dùng chìa khóa để mở."
      }
    ]
  },
  {
    "word": "telephone",
    "type": "Danh từ",
    "ipa": "/ˈtelɪfəʊn/",
    "translation": "điện thoại bàn",
    "emoji": "☎️",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "The telephone is ringing.",
        "vi": "Điện thoại đang reo chuông."
      }
    ]
  },
  {
    "word": "carpet",
    "type": "Danh từ",
    "ipa": "/ˈkɑːpɪt/",
    "translation": "tấm thảm",
    "emoji": "🪵",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "The carpet is green.",
        "vi": "Tấm thảm có màu xanh lá."
      }
    ]
  },
  {
    "word": "cabinet",
    "type": "Danh từ",
    "ipa": "/ˈkæbɪnət/",
    "translation": "tủ đựng đồ",
    "emoji": "🗄️",
    "usage": "Từ vựng thuộc chủ đề: Nhà cửa & Đồ đạc.",
    "examples": [
      {
        "en": "Put plates in the cabinet.",
        "vi": "Cất bát đĩa vào trong tủ."
      }
    ]
  },
  {
    "word": "sun",
    "type": "Danh từ",
    "ipa": "/sʌn/",
    "translation": "mặt trời",
    "emoji": "☀️",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "The sun is bright.",
        "vi": "Mặt trời tỏa sáng rực rỡ."
      }
    ]
  },
  {
    "word": "moon",
    "type": "Danh từ",
    "ipa": "/muːn/",
    "translation": "mặt trăng",
    "emoji": "🌙",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "The moon shines at night.",
        "vi": "Mặt trăng chiếu sáng ban đêm."
      }
    ]
  },
  {
    "word": "sky",
    "type": "Danh từ",
    "ipa": "/skaɪ/",
    "translation": "bầu trời",
    "emoji": "🌌",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "The sky is clear.",
        "vi": "Bầu trời trong xanh."
      }
    ]
  },
  {
    "word": "cloud",
    "type": "Danh từ",
    "ipa": "/klaʊd/",
    "translation": "đám mây",
    "emoji": "☁️",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "The cloud is white.",
        "vi": "Đám mây có màu trắng."
      }
    ]
  },
  {
    "word": "rain",
    "type": "Danh từ/Động từ",
    "ipa": "/reɪn/",
    "translation": "cơn mưa, mưa",
    "emoji": "🌧️",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "I like the rain.",
        "vi": "Tớ thích những cơn mưa."
      }
    ]
  },
  {
    "word": "wind",
    "type": "Danh từ",
    "ipa": "/wɪnd/",
    "translation": "gió",
    "emoji": "💨",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "The wind blows hard.",
        "vi": "Gió thổi rất mạnh."
      }
    ]
  },
  {
    "word": "snow",
    "type": "Danh từ/Động từ",
    "ipa": "/snəʊ/",
    "translation": "tuyết rơi, tuyết",
    "emoji": "❄️",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "Snow falls in winter.",
        "vi": "Tuyết rơi vào mùa đông."
      }
    ]
  },
  {
    "word": "hot",
    "type": "Tính từ",
    "ipa": "/hɒt/",
    "translation": "nóng",
    "emoji": "🥵",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "Summer is hot.",
        "vi": "Mùa hè rất nóng bức."
      }
    ]
  },
  {
    "word": "cold",
    "type": "Tính từ",
    "ipa": "/kəʊld/",
    "translation": "lạnh",
    "emoji": "🥶",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "Winter is cold.",
        "vi": "Mùa đông lạnh giá."
      }
    ]
  },
  {
    "word": "warm",
    "type": "Tính từ",
    "ipa": "/wɔːm/",
    "translation": "ấm áp",
    "emoji": "☀️",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "Spring is warm.",
        "vi": "Mùa xuân ấm áp."
      }
    ]
  },
  {
    "word": "cool",
    "type": "Tính từ",
    "ipa": "/kuːl/",
    "translation": "mát mẻ",
    "emoji": "🍃",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "Autumn is cool.",
        "vi": "Mùa thu mát mẻ."
      }
    ]
  },
  {
    "word": "mountain",
    "type": "Danh từ",
    "ipa": "/ˈmaʊntən/",
    "translation": "ngọn núi",
    "emoji": "⛰️",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "We climb the mountain.",
        "vi": "Chúng tớ leo núi."
      }
    ]
  },
  {
    "word": "river",
    "type": "Danh từ",
    "ipa": "/ˈrɪvə(r)/",
    "translation": "dòng sông",
    "emoji": "🏞️",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "The river flows to sea.",
        "vi": "Dòng sông chảy ra biển cả."
      }
    ]
  },
  {
    "word": "sea",
    "type": "Danh từ",
    "ipa": "/siː/",
    "translation": "biển",
    "emoji": "🌊",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "I swim in the sea.",
        "vi": "Tớ bơi ở biển."
      }
    ]
  },
  {
    "word": "ocean",
    "type": "Danh từ",
    "ipa": "/ˈəʊʃn/",
    "translation": "đại dương",
    "emoji": "🌊",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "The ocean is deep.",
        "vi": "Đại dương rất sâu thẳm."
      }
    ]
  },
  {
    "word": "tree",
    "type": "Danh từ",
    "ipa": "/triː/",
    "translation": "cây bóng mát",
    "emoji": "🌳",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "The tree is tall.",
        "vi": "Cái cây rất cao."
      }
    ]
  },
  {
    "word": "flower",
    "type": "Danh từ",
    "ipa": "/ˈflaʊə(r)/",
    "translation": "bông hoa",
    "emoji": "🌸",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "The flower smells nice.",
        "vi": "Bông hoa có hương thơm dễ chịu."
      }
    ]
  },
  {
    "word": "grass",
    "type": "Danh từ",
    "ipa": "/ɡrɑːs/",
    "translation": "bãi cỏ",
    "emoji": "🌱",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "Sit on the grass.",
        "vi": "Hãy ngồi trên bãi cỏ."
      }
    ]
  },
  {
    "word": "stone",
    "type": "Danh từ",
    "ipa": "/stəʊn/",
    "translation": "hòn đá nhỏ",
    "emoji": "🪨",
    "usage": "Từ vựng thuộc chủ đề: Thời tiết & Thiên nhiên.",
    "examples": [
      {
        "en": "Throw a small stone.",
        "vi": "Ném một hòn đá nhỏ."
      }
    ]
  },
  {
    "word": "run",
    "type": "Động từ",
    "ipa": "/rʌn/",
    "translation": "chạy",
    "emoji": "🏃",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "I run fast.",
        "vi": "Tớ chạy nhanh."
      }
    ]
  },
  {
    "word": "walk",
    "type": "Động từ",
    "ipa": "/wɔːk/",
    "translation": "đi bộ",
    "emoji": "🚶",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "We walk to school.",
        "vi": "Chúng tớ đi bộ đến trường."
      }
    ]
  },
  {
    "word": "jump",
    "type": "Động từ",
    "ipa": "/dʒʌmp/",
    "translation": "nhảy lò cò, nhảy cao",
    "emoji": "🦘",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Jump up high.",
        "vi": "Hãy nhảy cao lên."
      }
    ]
  },
  {
    "word": "fly",
    "type": "Động từ",
    "ipa": "/flaɪ/",
    "translation": "bay",
    "emoji": "✈️",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Birds can fly.",
        "vi": "Chim có thể bay."
      }
    ]
  },
  {
    "word": "swim",
    "type": "Động từ",
    "ipa": "/swɪm/",
    "translation": "bơi lội",
    "emoji": "🏊",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Fish swim fast.",
        "vi": "Cá bơi rất nhanh."
      }
    ]
  },
  {
    "word": "dance",
    "type": "Động từ",
    "ipa": "/dɑːns/",
    "translation": "nhảy múa, khiêu vũ",
    "emoji": "💃",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "They dance at party.",
        "vi": "Họ nhảy múa ở bữa tiệc."
      }
    ]
  },
  {
    "word": "sing",
    "type": "Động từ",
    "ipa": "/sɪŋ/",
    "translation": "ca hát",
    "emoji": "🎤",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Sing a happy song.",
        "vi": "Hãy hát một bài hát vui vẻ."
      }
    ]
  },
  {
    "word": "play",
    "type": "Động từ",
    "ipa": "/pleɪ/",
    "translation": "chơi đùa",
    "emoji": "🧸",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Play with toys.",
        "vi": "Chơi cùng đồ chơi."
      }
    ]
  },
  {
    "word": "cook",
    "type": "Động từ",
    "ipa": "/kʊk/",
    "translation": "nấu nướng",
    "emoji": "🧑‍🍳",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Help cook dinner.",
        "vi": "Giúp mẹ nấu bữa tối."
      }
    ]
  },
  {
    "word": "eat",
    "type": "Động từ",
    "ipa": "/iːt/",
    "translation": "ăn",
    "emoji": "🍽️",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Eat healthy food.",
        "vi": "Hãy ăn đồ ăn tốt cho sức khỏe."
      }
    ]
  },
  {
    "word": "drink",
    "type": "Động từ",
    "ipa": "/drɪŋk/",
    "translation": "uống nước",
    "emoji": "🥤",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Drink fresh water.",
        "vi": "Hãy uống nước mát."
      }
    ]
  },
  {
    "word": "sleep",
    "type": "Động từ",
    "ipa": "/sliːp/",
    "translation": "ngủ",
    "emoji": "😴",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Sleep eight hours.",
        "vi": "Hãy ngủ đủ tám tiếng nhé bé."
      }
    ]
  },
  {
    "word": "read",
    "type": "Động từ",
    "ipa": "/riːd/",
    "translation": "đọc sách",
    "emoji": "📚",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Read a story book.",
        "vi": "Hãy đọc một cuốn truyện."
      }
    ]
  },
  {
    "word": "write",
    "type": "Động từ",
    "ipa": "/raɪt/",
    "translation": "viết chữ",
    "emoji": "✍️",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Write your name.",
        "vi": "Hãy viết tên của con."
      }
    ]
  },
  {
    "word": "draw",
    "type": "Động từ",
    "ipa": "/drɔː/",
    "translation": "vẽ tranh",
    "emoji": "🎨",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Draw a green tree.",
        "vi": "Hãy vẽ một cái cây xanh."
      }
    ]
  },
  {
    "word": "learn",
    "type": "Động từ",
    "ipa": "/lɜːn/",
    "translation": "học hỏi",
    "emoji": "🧠",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Learn new words.",
        "vi": "Học thêm từ mới mỗi ngày."
      }
    ]
  },
  {
    "word": "teach",
    "type": "Động từ",
    "ipa": "/tiːtʃ/",
    "translation": "giảng dạy",
    "emoji": "👩‍🏫",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Teachers teach us.",
        "vi": "Thầy cô giáo dạy học cho chúng ta."
      }
    ]
  },
  {
    "word": "open",
    "type": "Động từ",
    "ipa": "/ˈəʊpən/",
    "translation": "mở ra",
    "emoji": "🔓",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Open the window.",
        "vi": "Mở cửa sổ ra con."
      }
    ]
  },
  {
    "word": "close",
    "type": "Động từ",
    "ipa": "/kləʊz/",
    "translation": "đóng lại",
    "emoji": "🔒",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Close the door.",
        "vi": "Đóng cửa lại nhé."
      }
    ]
  },
  {
    "word": "help",
    "type": "Động từ",
    "ipa": "/help/",
    "translation": "giúp đỡ",
    "emoji": "🤝",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Help your parents.",
        "vi": "Hãy giúp đỡ bố mẹ con nhé."
      }
    ]
  },
  {
    "word": "give",
    "type": "Động từ",
    "ipa": "/ɡɪv/",
    "translation": "trao tặng, cho",
    "emoji": "🎁",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Give a present.",
        "vi": "Trao tặng một món quà."
      }
    ]
  },
  {
    "word": "take",
    "type": "Động từ",
    "ipa": "/teɪk/",
    "translation": "cầm, lấy",
    "emoji": "🖐️",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Take a pencil.",
        "vi": "Lấy một chiếc bút chì."
      }
    ]
  },
  {
    "word": "buy",
    "type": "Động từ",
    "ipa": "/baɪ/",
    "translation": "mua sắm",
    "emoji": "🛒",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Buy some candies.",
        "vi": "Mua một vài chiếc kẹo."
      }
    ]
  },
  {
    "word": "clean",
    "type": "Động từ",
    "ipa": "/kliːn/",
    "translation": "quét dọn, làm sạch",
    "emoji": "🧹",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Clean the board.",
        "vi": "Lau sạch bảng viết."
      }
    ]
  },
  {
    "word": "look",
    "type": "Động từ",
    "ipa": "/lʊk/",
    "translation": "nhìn, xem",
    "emoji": "👀",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Look at this!",
        "vi": "Hãy nhìn vào cái này xem!"
      }
    ]
  },
  {
    "word": "listen",
    "type": "Động từ",
    "ipa": "/ˈlɪsn/",
    "translation": "nghe tai",
    "emoji": "👂",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Listen to the music.",
        "vi": "Hãy lắng nghe nhạc."
      }
    ]
  },
  {
    "word": "smile",
    "type": "Động từ",
    "ipa": "/smaɪl/",
    "translation": "mỉm cười",
    "emoji": "😊",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Smile at your friends.",
        "vi": "Hãy mỉm cười với bạn bè của con."
      }
    ]
  },
  {
    "word": "wash",
    "type": "Động từ",
    "ipa": "/wɒʃ/",
    "translation": "rửa, giặt",
    "emoji": "🧼",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Wash your hands.",
        "vi": "Hãy rửa tay của con."
      }
    ]
  },
  {
    "word": "push",
    "type": "Động từ",
    "ipa": "/pʊʃ/",
    "translation": "đẩy",
    "emoji": "🚪",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Push the door open.",
        "vi": "Đẩy cửa để mở."
      }
    ]
  },
  {
    "word": "pull",
    "type": "Động từ",
    "ipa": "/pʊl/",
    "translation": "kéo",
    "emoji": "🚪",
    "usage": "Từ vựng thuộc chủ đề: Động từ hành động.",
    "examples": [
      {
        "en": "Pull the rope.",
        "vi": "Kéo sợi dây thừng."
      }
    ]
  },
  {
    "word": "antelope",
    "type": "Danh từ",
    "ipa": "/ˈæntɪləʊp/",
    "translation": "linh dương",
    "emoji": "🦌",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The antelope runs fast.",
        "vi": "Con linh dương chạy nhanh."
      }
    ]
  },
  {
    "word": "donkey",
    "type": "Danh từ",
    "ipa": "/ˈdɒŋki/",
    "translation": "con lừa",
    "emoji": "🫏",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The donkey carries wood.",
        "vi": "Con lừa thồ củi."
      }
    ]
  },
  {
    "word": "rooster",
    "type": "Danh từ",
    "ipa": "/ˈruːstə(r)/",
    "translation": "con gà trống",
    "emoji": "🐓",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The rooster crows in the morning.",
        "vi": "Gà trống gáy sáng vào buổi bình minh."
      }
    ]
  },
  {
    "word": "hen",
    "type": "Danh từ",
    "ipa": "/hen/",
    "translation": "con gà mái",
    "emoji": "🐔",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The hen lays eggs.",
        "vi": "Con gà mái đẻ trứng."
      }
    ]
  },
  {
    "word": "turkey",
    "type": "Danh từ",
    "ipa": "/ˈtɜːki/",
    "translation": "con gà tây",
    "emoji": "🦃",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "We have turkey on Thanksgiving.",
        "vi": "Chúng tớ ăn gà tây vào ngày Tạ Ơn."
      }
    ]
  },
  {
    "word": "goose",
    "type": "Danh từ",
    "ipa": "/ɡuːs/",
    "translation": "con ngỗng",
    "emoji": "🪿",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The goose is swimming.",
        "vi": "Con ngỗng đang bơi."
      }
    ]
  },
  {
    "word": "pigeon",
    "type": "Danh từ",
    "ipa": "/ˈpɪdʒɪn/",
    "translation": "chim bồ câu",
    "emoji": "🐦",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Pigeons live in cities.",
        "vi": "Chim bồ câu sống ở các thành phố."
      }
    ]
  },
  {
    "word": "swan",
    "type": "Danh từ",
    "ipa": "/swɒn/",
    "translation": "chim thiên nga",
    "emoji": "🦢",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The swan is white and beautiful.",
        "vi": "Chim thiên nga trắng muốt và xinh đẹp."
      }
    ]
  },
  {
    "word": "badger",
    "type": "Danh từ",
    "ipa": "/ˈbædʒə(r)/",
    "translation": "con lửng",
    "emoji": "🦡",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The badger digs a hole.",
        "vi": "Con lửng đào hố đất."
      }
    ]
  },
  {
    "word": "raccoon",
    "type": "Danh từ",
    "ipa": "/ræˈkuːn/",
    "translation": "con gấu mèo",
    "emoji": "🦝",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The raccoon is smart.",
        "vi": "Con gấu mèo rất tinh ranh."
      }
    ]
  },
  {
    "word": "seal",
    "type": "Danh từ",
    "ipa": "/siːl/",
    "translation": "hải cẩu",
    "emoji": "🦭",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The seal claps its flippers.",
        "vi": "Con hải cẩu vỗ vây chào."
      }
    ]
  },
  {
    "word": "walrus",
    "type": "Danh từ",
    "ipa": "/ˈwɔːlrəs/",
    "translation": "con voi biển",
    "emoji": "🦭",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The walrus has long tusks.",
        "vi": "Con voi biển có ngà dài."
      }
    ]
  },
  {
    "word": "otter",
    "type": "Danh từ",
    "ipa": "/ˈɒtə(r)/",
    "translation": "con rái cá",
    "emoji": "🦦",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The otter plays in the river.",
        "vi": "Con rái cá đùa nghịch dưới sông."
      }
    ]
  },
  {
    "word": "beaver",
    "type": "Danh từ",
    "ipa": "/ˈbiːvə(r)/",
    "translation": "con hải ly",
    "emoji": "🦫",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The beaver builds a dam.",
        "vi": "Con hải ly đắp đập nước."
      }
    ]
  },
  {
    "word": "platypus",
    "type": "Danh từ",
    "ipa": "/ˈplætɪpəs/",
    "translation": "thú mỏ vịt",
    "emoji": "🦫",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The platypus lives near water.",
        "vi": "Thú mỏ vịt sống gần nguồn nước."
      }
    ]
  },
  {
    "word": "sloth",
    "type": "Danh từ",
    "ipa": "/sləʊθ/",
    "translation": "con lười",
    "emoji": "🦥",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The sloth climbs very slowly.",
        "vi": "Con lười leo trèo rất chậm."
      }
    ]
  },
  {
    "word": "cheetah",
    "type": "Danh từ",
    "ipa": "/ˈtʃiːtə/",
    "translation": "con báo săn",
    "emoji": "🐆",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The cheetah is the fastest animal.",
        "vi": "Báo săn là loài động vật chạy nhanh nhất."
      }
    ]
  },
  {
    "word": "leopard",
    "type": "Danh từ",
    "ipa": "/ˈlepəd/",
    "translation": "con báo hoa mai",
    "emoji": "🐆",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The leopard has beautiful spots.",
        "vi": "Con báo hoa mai có các đốm rất đẹp."
      }
    ]
  },
  {
    "word": "jaguar",
    "type": "Danh từ",
    "ipa": "/ˈdʒæɡjuə(r)/",
    "translation": "báo đốm Mỹ",
    "emoji": "🐆",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The jaguar swims well.",
        "vi": "Báo đốm Mỹ bơi rất giỏi."
      }
    ]
  },
  {
    "word": "hyena",
    "type": "Danh từ",
    "ipa": "/haɪˈiːnə/",
    "translation": "linh cẩu",
    "emoji": "🐺",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The hyena laughs loudly.",
        "vi": "Linh cẩu kêu lớn như đang cười."
      }
    ]
  },
  {
    "word": "chameleon",
    "type": "Danh từ",
    "ipa": "/kəˈmiːliən/",
    "translation": "tắc kè hoa",
    "emoji": "🦎",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The chameleon changes color.",
        "vi": "Tắc kè hoa thay đổi màu sắc."
      }
    ]
  },
  {
    "word": "iguana",
    "type": "Danh từ",
    "ipa": "/ɪˈɡwɑːnə/",
    "translation": "kỳ đà cự đà",
    "emoji": "🦎",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The iguana climbs trees.",
        "vi": "Con cự đà leo trèo cây giỏi."
      }
    ]
  },
  {
    "word": "lizard",
    "type": "Danh từ",
    "ipa": "/ˈlɪzəd/",
    "translation": "con thằn lằn",
    "emoji": "🦎",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The lizard has a long tail.",
        "vi": "Con thằn lằn có cái đuôi dài."
      }
    ]
  },
  {
    "word": "scorpion",
    "type": "Danh từ",
    "ipa": "/ˈskɔːpiən/",
    "translation": "con bọ cạp",
    "emoji": "🦂",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The scorpion has a sting.",
        "vi": "Bọ cạp có nọc độc ở đuôi."
      }
    ]
  },
  {
    "word": "worm",
    "type": "Danh từ",
    "ipa": "/wɜːm/",
    "translation": "con giun đất",
    "emoji": "🪱",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The worm lives in the soil.",
        "vi": "Con giun sống ở dưới lòng đất ẩm."
      }
    ]
  },
  {
    "word": "caterpillar",
    "type": "Danh từ",
    "ipa": "/ˈkætəpɪlə(r)/",
    "translation": "con sâu bướm",
    "emoji": "🐛",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The caterpillar becomes a butterfly.",
        "vi": "Sâu bướm sẽ hóa thành bướm xinh."
      }
    ]
  },
  {
    "word": "dragonfly",
    "type": "Danh từ",
    "ipa": "/ˈdræɡənflaɪ/",
    "translation": "con chuồn chuồn",
    "emoji": "🦟",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The dragonfly flies fast.",
        "vi": "Con chuồn chuồn bay lượn rất nhanh."
      }
    ]
  },
  {
    "word": "mosquito",
    "type": "Danh từ",
    "ipa": "/məˈskiːtəʊ/",
    "translation": "con muỗi",
    "emoji": "🦟",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Mosquitoes bite in summer.",
        "vi": "Muỗi đốt vào ban đêm mùa hè."
      }
    ]
  },
  {
    "word": "cricket",
    "type": "Danh từ",
    "ipa": "/ˈkrɪkɪt/",
    "translation": "con dế mèn",
    "emoji": "🦗",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The cricket chirps at night.",
        "vi": "Con dế gáy vang vào ban đêm."
      }
    ]
  },
  {
    "word": "grasshopper",
    "type": "Danh từ",
    "ipa": "/ˈɡrɑːshɒpə(r)/",
    "translation": "con châu chấu",
    "emoji": "🦗",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The grasshopper jumps high.",
        "vi": "Con châu chấu nhảy rất cao."
      }
    ]
  },
  {
    "word": "lobster",
    "type": "Danh từ",
    "ipa": "/ˈlɒbstə(r)/",
    "translation": "tôm hùm",
    "emoji": "🦞",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The lobster is red when cooked.",
        "vi": "Tôm hùm có màu đỏ khi hấp chín."
      }
    ]
  },
  {
    "word": "squid",
    "type": "Danh từ",
    "ipa": "/skwɪd/",
    "translation": "con mực",
    "emoji": "🦑",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The squid releases ink.",
        "vi": "Con mực phun mực đen."
      }
    ]
  },
  {
    "word": "jellyfish",
    "type": "Danh từ",
    "ipa": "/ˈdʒelɪfɪʃ/",
    "translation": "con sứa",
    "emoji": "🪼",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The jellyfish glows in the dark.",
        "vi": "Con sứa phát sáng dưới đại dương."
      }
    ]
  },
  {
    "word": "starfish",
    "type": "Danh từ",
    "ipa": "/ˈstɑːfɪʃ/",
    "translation": "sao biển",
    "emoji": "⭐",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Starfish live on the seabed.",
        "vi": "Sao biển sống ở dưới đáy biển."
      }
    ]
  },
  {
    "word": "seahorse",
    "type": "Danh từ",
    "ipa": "/ˈsiːhɔːs/",
    "translation": "cá ngựa",
    "emoji": "🫏",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "The seahorse is small.",
        "vi": "Cá ngựa có kích thước rất nhỏ."
      }
    ]
  },
  {
    "word": "clam",
    "type": "Danh từ",
    "ipa": "/klæm/",
    "translation": "con ngao, con nghêu",
    "emoji": "🐚",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Clams bury themselves in sand.",
        "vi": "Con ngao tự đào cát lấp mình."
      }
    ]
  },
  {
    "word": "oyster",
    "type": "Danh từ",
    "ipa": "/ˈɔɪstə(r)/",
    "translation": "con hàu",
    "emoji": "🐚",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Oysters make pearls.",
        "vi": "Hàu biển có thể tạo ra ngọc trai."
      }
    ]
  },
  {
    "word": "coral",
    "type": "Danh từ",
    "ipa": "/ˈkɒrəl/",
    "translation": "san hô",
    "emoji": "🪸",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Coral reefs are colorful.",
        "vi": "Rạn san hô biển rất rực rỡ sắc màu."
      }
    ]
  },
  {
    "word": "apricot",
    "type": "Danh từ",
    "ipa": "/ˈeɪprɪkɒt/",
    "translation": "quả mơ",
    "emoji": "🍑",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the apricot!",
        "vi": "Bé hãy nhìn vào quả mơ này!"
      }
    ]
  },
  {
    "word": "blackberry",
    "type": "Danh từ",
    "ipa": "/ˈblækbəri/",
    "translation": "quả mâm xôi đen",
    "emoji": "🫐",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the blackberry!",
        "vi": "Bé hãy nhìn vào quả mâm xôi đen này!"
      }
    ]
  },
  {
    "word": "blueberry",
    "type": "Danh từ",
    "ipa": "/ˈbluːbəri/",
    "translation": "quả việt quất",
    "emoji": "🫐",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the blueberry!",
        "vi": "Bé hãy nhìn vào quả việt quất này!"
      }
    ]
  },
  {
    "word": "cranberry",
    "type": "Danh từ",
    "ipa": "/ˈkrænbəri/",
    "translation": "quả nam việt quất",
    "emoji": "🍒",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the cranberry!",
        "vi": "Bé hãy nhìn vào quả nam việt quất này!"
      }
    ]
  },
  {
    "word": "raspberry",
    "type": "Danh từ",
    "ipa": "/ˈrɑːzbəri/",
    "translation": "quả mâm xôi",
    "emoji": "🍓",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the raspberry!",
        "vi": "Bé hãy nhìn vào quả mâm xôi này!"
      }
    ]
  },
  {
    "word": "grapefruit",
    "type": "Danh từ",
    "ipa": "/ˈɡreɪpfruːt/",
    "translation": "quả bưởi chùm",
    "emoji": "🍊",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the grapefruit!",
        "vi": "Bé hãy nhìn vào quả bưởi chùm này!"
      }
    ]
  },
  {
    "word": "pomegranate",
    "type": "Danh từ",
    "ipa": "/ˈpɒmɪɡrænɪt/",
    "translation": "quả lựu",
    "emoji": "🍎",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the pomegranate!",
        "vi": "Bé hãy nhìn vào quả lựu này!"
      }
    ]
  },
  {
    "word": "starfruit",
    "type": "Danh từ",
    "ipa": "/ˈstɑː(r)fruːt/",
    "translation": "quả khế",
    "emoji": "⭐",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the starfruit!",
        "vi": "Bé hãy nhìn vào quả khế này!"
      }
    ]
  },
  {
    "word": "jackfruit",
    "type": "Danh từ",
    "ipa": "/ˈdʒækfruːt/",
    "translation": "quả mít",
    "emoji": "🥭",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the jackfruit!",
        "vi": "Bé hãy nhìn vào quả mít này!"
      }
    ]
  },
  {
    "word": "durian",
    "type": "Danh từ",
    "ipa": "/ˈdʊəriən/",
    "translation": "quả sầu riêng",
    "emoji": "🍈",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the durian!",
        "vi": "Bé hãy nhìn vào quả sầu riêng này!"
      }
    ]
  },
  {
    "word": "rambutan",
    "type": "Danh từ",
    "ipa": "/ræmˈbuːtn/",
    "translation": "quả chôm chôm",
    "emoji": "🍓",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the rambutan!",
        "vi": "Bé hãy nhìn vào quả chôm chôm này!"
      }
    ]
  },
  {
    "word": "longan",
    "type": "Danh từ",
    "ipa": "/ˈlɒŋɡən/",
    "translation": "quả nhãn",
    "emoji": "🟤",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the longan!",
        "vi": "Bé hãy nhìn vào quả nhãn này!"
      }
    ]
  },
  {
    "word": "lychee",
    "type": "Danh từ",
    "ipa": "/ˈlaɪtʃiː/",
    "translation": "quả vải",
    "emoji": "🍓",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the lychee!",
        "vi": "Bé hãy nhìn vào quả vải này!"
      }
    ]
  },
  {
    "word": "guava",
    "type": "Danh từ",
    "ipa": "/ˈɡwɑːvə/",
    "translation": "quả ổi",
    "emoji": "🍈",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the guava!",
        "vi": "Bé hãy nhìn vào quả ổi này!"
      }
    ]
  },
  {
    "word": "fig",
    "type": "Danh từ",
    "ipa": "/fɪɡ/",
    "translation": "quả sung, vả",
    "emoji": "🫚",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the fig!",
        "vi": "Bé hãy nhìn vào quả sung, vả này!"
      }
    ]
  },
  {
    "word": "cauliflower",
    "type": "Danh từ",
    "ipa": "/ˈkɒliflaʊə(r)/",
    "translation": "súp lơ trắng",
    "emoji": "🥦",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the cauliflower!",
        "vi": "Bé hãy nhìn vào súp lơ trắng này!"
      }
    ]
  },
  {
    "word": "celery",
    "type": "Danh từ",
    "ipa": "/ˈseləri/",
    "translation": "rau cần tây",
    "emoji": "🥬",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the celery!",
        "vi": "Bé hãy nhìn vào rau cần tây này!"
      }
    ]
  },
  {
    "word": "beetroot",
    "type": "Danh từ",
    "ipa": "/ˈbiːtruːt/",
    "translation": "củ dền",
    "emoji": "🧅",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the beetroot!",
        "vi": "Bé hãy nhìn vào củ dền này!"
      }
    ]
  },
  {
    "word": "turnip",
    "type": "Danh từ",
    "ipa": "/ˈtɜːnɪp/",
    "translation": "củ cải trắng",
    "emoji": "🥕",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the turnip!",
        "vi": "Bé hãy nhìn vào củ cải trắng này!"
      }
    ]
  },
  {
    "word": "sweetcorn",
    "type": "Danh từ",
    "ipa": "/ˈswiːtkɔːn/",
    "translation": "bắp ngô ngọt",
    "emoji": "🌽",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the sweetcorn!",
        "vi": "Bé hãy nhìn vào bắp ngô ngọt này!"
      }
    ]
  },
  {
    "word": "peas",
    "type": "Danh từ",
    "ipa": "/piːz/",
    "translation": "đậu Hà Lan",
    "emoji": "🫛",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the peas!",
        "vi": "Bé hãy nhìn vào đậu Hà Lan này!"
      }
    ]
  },
  {
    "word": "beans",
    "type": "Danh từ",
    "ipa": "/biːnz/",
    "translation": "hạt đậu đỗ",
    "emoji": "🫘",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the beans!",
        "vi": "Bé hãy nhìn vào hạt đậu đỗ này!"
      }
    ]
  },
  {
    "word": "asparagras",
    "type": "Danh từ",
    "ipa": "/əˈspærəɡəs/",
    "translation": "măng tây",
    "emoji": "🥬",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the asparagras!",
        "vi": "Bé hãy nhìn vào măng tây này!"
      }
    ]
  },
  {
    "word": "bamboo shoot",
    "type": "Danh từ",
    "ipa": "/bæmˈbuː ʃuːt/",
    "translation": "măng tre",
    "emoji": "🎋",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the bamboo shoot!",
        "vi": "Bé hãy nhìn vào măng tre này!"
      }
    ]
  },
  {
    "word": "parsley",
    "type": "Danh từ",
    "ipa": "/ˈpɑːsli/",
    "translation": "rau mùi tây",
    "emoji": "🌿",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the parsley!",
        "vi": "Bé hãy nhìn vào rau mùi tây này!"
      }
    ]
  },
  {
    "word": "basil",
    "type": "Danh từ",
    "ipa": "/ˈbæzl/",
    "translation": "rau húng quế",
    "emoji": "🌿",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the basil!",
        "vi": "Bé hãy nhìn vào rau húng quế này!"
      }
    ]
  },
  {
    "word": "mint",
    "type": "Danh từ",
    "ipa": "/mɪnt/",
    "translation": "rau bạc hà",
    "emoji": "🌱",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the mint!",
        "vi": "Bé hãy nhìn vào rau bạc hà này!"
      }
    ]
  },
  {
    "word": "leek",
    "type": "Danh từ",
    "ipa": "/liːk/",
    "translation": "tỏi tây",
    "emoji": "🥬",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the leek!",
        "vi": "Bé hãy nhìn vào tỏi tây này!"
      }
    ]
  },
  {
    "word": "olive",
    "type": "Danh từ",
    "ipa": "/ˈɒlɪv/",
    "translation": "quả ô-liu",
    "emoji": "🫒",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the olive!",
        "vi": "Bé hãy nhìn vào quả ô-liu này!"
      }
    ]
  },
  {
    "word": "zucchini",
    "type": "Danh từ",
    "ipa": "/zʊˈkiːni/",
    "translation": "bí ngòi",
    "emoji": "🥒",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the zucchini!",
        "vi": "Bé hãy nhìn vào bí ngòi này!"
      }
    ]
  },
  {
    "word": "soda",
    "type": "Danh từ",
    "ipa": "/ˈsəʊdə/",
    "translation": "nước ngọt có ga",
    "emoji": "🥤",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the soda!",
        "vi": "Bé hãy nhìn vào nước ngọt có ga này!"
      }
    ]
  },
  {
    "word": "milkshake",
    "type": "Danh từ",
    "ipa": "/ˈmɪlkʃeɪk/",
    "translation": "sữa lắc",
    "emoji": "🥤",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the milkshake!",
        "vi": "Bé hãy nhìn vào sữa lắc này!"
      }
    ]
  },
  {
    "word": "smoothie",
    "type": "Danh từ",
    "ipa": "/ˈsmuːði/",
    "translation": "sinh tố trái cây",
    "emoji": "🥤",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the smoothie!",
        "vi": "Bé hãy nhìn vào sinh tố trái cây này!"
      }
    ]
  },
  {
    "word": "lemonade",
    "type": "Danh từ",
    "ipa": "/ˌleməˈneɪd/",
    "translation": "nước chanh",
    "emoji": "🥤",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the lemonade!",
        "vi": "Bé hãy nhìn vào nước chanh này!"
      }
    ]
  },
  {
    "word": "vanilla",
    "type": "Danh từ",
    "ipa": "/vəˈnɪlə/",
    "translation": "hương va-ni",
    "emoji": "🍦",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the vanilla!",
        "vi": "Bé hãy nhìn vào hương va-ni này!"
      }
    ]
  },
  {
    "word": "biscuit",
    "type": "Danh từ",
    "ipa": "/ˈbɪskɪt/",
    "translation": "bánh quy",
    "emoji": "🍪",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the biscuit!",
        "vi": "Bé hãy nhìn vào bánh quy này!"
      }
    ]
  },
  {
    "word": "pancake",
    "type": "Danh từ",
    "ipa": "/ˈpænkeɪk/",
    "translation": "bánh kếp",
    "emoji": "🥞",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the pancake!",
        "vi": "Bé hãy nhìn vào bánh kếp này!"
      }
    ]
  },
  {
    "word": "donut",
    "type": "Danh từ",
    "ipa": "/ˈdəʊnʌt/",
    "translation": "bánh vòng donut",
    "emoji": "🍩",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the donut!",
        "vi": "Bé hãy nhìn vào bánh vòng donut này!"
      }
    ]
  },
  {
    "word": "waffle",
    "type": "Danh từ",
    "ipa": "/ˈwɒfl/",
    "translation": "bánh kẹp tổ ong",
    "emoji": "🧇",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the waffle!",
        "vi": "Bé hãy nhìn vào bánh kẹp tổ ong này!"
      }
    ]
  },
  {
    "word": "chips",
    "type": "Danh từ",
    "ipa": "/tʃɪps/",
    "translation": "khoai tây chiên lát",
    "emoji": "🍟",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the chips!",
        "vi": "Bé hãy nhìn vào khoai tây chiên lát này!"
      }
    ]
  },
  {
    "word": "jam",
    "type": "Danh từ",
    "ipa": "/dʒæm/",
    "translation": "mứt trái cây",
    "emoji": "🍯",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the jam!",
        "vi": "Bé hãy nhìn vào mứt trái cây này!"
      }
    ]
  },
  {
    "word": "jelly",
    "type": "Danh từ",
    "ipa": "/ˈdʒeli/",
    "translation": "thạch",
    "emoji": "🍮",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the jelly!",
        "vi": "Bé hãy nhìn vào thạch này!"
      }
    ]
  },
  {
    "word": "pudding",
    "type": "Danh từ",
    "ipa": "/ˈpʊdɪŋ/",
    "translation": "bánh pudding",
    "emoji": "🍮",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the pudding!",
        "vi": "Bé hãy nhìn vào bánh pudding này!"
      }
    ]
  },
  {
    "word": "beef",
    "type": "Danh từ",
    "ipa": "/biːf/",
    "translation": "thịt bò",
    "emoji": "🥩",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the beef!",
        "vi": "Bé hãy nhìn vào thịt bò này!"
      }
    ]
  },
  {
    "word": "pork",
    "type": "Danh từ",
    "ipa": "/pɔːk/",
    "translation": "thịt lợn (heo)",
    "emoji": "🥩",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the pork!",
        "vi": "Bé hãy nhìn vào thịt lợn (heo) này!"
      }
    ]
  },
  {
    "word": "meatball",
    "type": "Danh từ",
    "ipa": "/ˈmiːtbɔːl/",
    "translation": "thịt viên",
    "emoji": "🧆",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the meatball!",
        "vi": "Bé hãy nhìn vào thịt viên này!"
      }
    ]
  },
  {
    "word": "noodle",
    "type": "Danh từ",
    "ipa": "/ˈnuːdl/",
    "translation": "sợi mì",
    "emoji": "🍜",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the noodle!",
        "vi": "Bé hãy nhìn vào sợi mì này!"
      }
    ]
  },
  {
    "word": "pasta",
    "type": "Danh từ",
    "ipa": "/ˈpæstə/",
    "translation": "mì ống, nui",
    "emoji": "🍝",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the pasta!",
        "vi": "Bé hãy nhìn vào mì ống, nui này!"
      }
    ]
  },
  {
    "word": "cereal",
    "type": "Danh từ",
    "ipa": "/ˈsɪəriəl/",
    "translation": "ngũ cốc ăn sáng",
    "emoji": "🥣",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the cereal!",
        "vi": "Bé hãy nhìn vào ngũ cốc ăn sáng này!"
      }
    ]
  },
  {
    "word": "toast",
    "type": "Danh từ",
    "ipa": "/təʊst/",
    "translation": "bánh mì nướng",
    "emoji": "🍞",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the toast!",
        "vi": "Bé hãy nhìn vào bánh mì nướng này!"
      }
    ]
  },
  {
    "word": "oil",
    "type": "Danh từ",
    "ipa": "/ɔɪl/",
    "translation": "dầu ăn",
    "emoji": "🛢️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the oil!",
        "vi": "Bé hãy nhìn vào dầu ăn này!"
      }
    ]
  },
  {
    "word": "sauce",
    "type": "Danh từ",
    "ipa": "/sɔːs/",
    "translation": "nước sốt",
    "emoji": "🥣",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the sauce!",
        "vi": "Bé hãy nhìn vào nước sốt này!"
      }
    ]
  },
  {
    "word": "pepper",
    "type": "Danh từ",
    "ipa": "/ˈpepə(r)/",
    "translation": "hạt tiêu",
    "emoji": "🧂",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the pepper!",
        "vi": "Bé hãy nhìn vào hạt tiêu này!"
      }
    ]
  },
  {
    "word": "living room",
    "type": "Danh từ",
    "ipa": "/ˈlɪvɪŋ ruːm/",
    "translation": "phòng khách",
    "emoji": "🛋️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the living room!",
        "vi": "Bé hãy nhìn vào phòng khách này!"
      }
    ]
  },
  {
    "word": "dining room",
    "type": "Danh từ",
    "ipa": "/ˈdaɪnɪŋ ruːm/",
    "translation": "phòng ăn",
    "emoji": "🪑",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the dining room!",
        "vi": "Bé hãy nhìn vào phòng ăn này!"
      }
    ]
  },
  {
    "word": "hallway",
    "type": "Danh từ",
    "ipa": "/ˈhɔːlweɪ/",
    "translation": "hành lang",
    "emoji": "🚪",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the hallway!",
        "vi": "Bé hãy nhìn vào hành lang này!"
      }
    ]
  },
  {
    "word": "attic",
    "type": "Danh từ",
    "ipa": "/ˈætɪk/",
    "translation": "gác mái",
    "emoji": "🏚️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the attic!",
        "vi": "Bé hãy nhìn vào gác mái này!"
      }
    ]
  },
  {
    "word": "basement",
    "type": "Danh từ",
    "ipa": "/ˈbeɪsmənt/",
    "translation": "tầng hầm",
    "emoji": "🧱",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the basement!",
        "vi": "Bé hãy nhìn vào tầng hầm này!"
      }
    ]
  },
  {
    "word": "balcony",
    "type": "Danh từ",
    "ipa": "/ˈbælkəni/",
    "translation": "ban công",
    "emoji": "🪟",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the balcony!",
        "vi": "Bé hãy nhìn vào ban công này!"
      }
    ]
  },
  {
    "word": "garage",
    "type": "Danh từ",
    "ipa": "/ˈɡærɑːʒ/",
    "translation": "nhà để xe",
    "emoji": "🚗",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the garage!",
        "vi": "Bé hãy nhìn vào nhà để xe này!"
      }
    ]
  },
  {
    "word": "roof",
    "type": "Danh từ",
    "ipa": "/ruːf/",
    "translation": "mái nhà",
    "emoji": "🏠",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the roof!",
        "vi": "Bé hãy nhìn vào mái nhà này!"
      }
    ]
  },
  {
    "word": "wall",
    "type": "Danh từ",
    "ipa": "/wɔːl/",
    "translation": "bức tường",
    "emoji": "🧱",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the wall!",
        "vi": "Bé hãy nhìn vào bức tường này!"
      }
    ]
  },
  {
    "word": "floor",
    "type": "Danh từ",
    "ipa": "/flɔː(r)/",
    "translation": "sàn nhà",
    "emoji": "🪵",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the floor!",
        "vi": "Bé hãy nhìn vào sàn nhà này!"
      }
    ]
  },
  {
    "word": "stairs",
    "type": "Danh từ",
    "ipa": "/steəz/",
    "translation": "cầu thang",
    "emoji": "🪜",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the stairs!",
        "vi": "Bé hãy nhìn vào cầu thang này!"
      }
    ]
  },
  {
    "word": "gate",
    "type": "Danh từ",
    "ipa": "/ɡeɪt/",
    "translation": "cổng nhà",
    "emoji": "🚪",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the gate!",
        "vi": "Bé hãy nhìn vào cổng nhà này!"
      }
    ]
  },
  {
    "word": "fence",
    "type": "Danh từ",
    "ipa": "/fens/",
    "translation": "hàng rào",
    "emoji": "🪵",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the fence!",
        "vi": "Bé hãy nhìn vào hàng rào này!"
      }
    ]
  },
  {
    "word": "lock",
    "type": "Danh từ",
    "ipa": "/lɒk/",
    "translation": "ổ khóa",
    "emoji": "🔒",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the lock!",
        "vi": "Bé hãy nhìn vào ổ khóa này!"
      }
    ]
  },
  {
    "word": "sheet",
    "type": "Danh từ",
    "ipa": "/ʃiːt/",
    "translation": "ga giường",
    "emoji": "🛌",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the sheet!",
        "vi": "Bé hãy nhìn vào ga giường này!"
      }
    ]
  },
  {
    "word": "bookshelf",
    "type": "Danh từ",
    "ipa": "/ˈbʊkʃelf/",
    "translation": "giá sách",
    "emoji": "📚",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the bookshelf!",
        "vi": "Bé hãy nhìn vào giá sách này!"
      }
    ]
  },
  {
    "word": "wardrobe",
    "type": "Danh từ",
    "ipa": "/ˈwɔːdrəʊb/",
    "translation": "tủ quần áo",
    "emoji": "🗄️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the wardrobe!",
        "vi": "Bé hãy nhìn vào tủ quần áo này!"
      }
    ]
  },
  {
    "word": "curtain",
    "type": "Danh từ",
    "ipa": "/ˈkɜːtn/",
    "translation": "rèm cửa",
    "emoji": "🪟",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the curtain!",
        "vi": "Bé hãy nhìn vào rèm cửa này!"
      }
    ]
  },
  {
    "word": "rug",
    "type": "Danh từ",
    "ipa": "/rʌɡ/",
    "translation": "thảm nhỏ trải chân",
    "emoji": "🪡",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the rug!",
        "vi": "Bé hãy nhìn vào thảm nhỏ trải chân này!"
      }
    ]
  },
  {
    "word": "oven",
    "type": "Danh từ",
    "ipa": "/ˈʌvn/",
    "translation": "lò nướng",
    "emoji": "🍳",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the oven!",
        "vi": "Bé hãy nhìn vào lò nướng này!"
      }
    ]
  },
  {
    "word": "stove",
    "type": "Danh từ",
    "ipa": "/stəʊv/",
    "translation": "bếp lò nấu",
    "emoji": "🍳",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the stove!",
        "vi": "Bé hãy nhìn vào bếp lò nấu này!"
      }
    ]
  },
  {
    "word": "sink",
    "type": "Danh từ",
    "ipa": "/sɪŋk/",
    "translation": "bồn rửa mặt/bát",
    "emoji": "🚰",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the sink!",
        "vi": "Bé hãy nhìn vào bồn rửa mặt/bát này!"
      }
    ]
  },
  {
    "word": "shower",
    "type": "Danh từ",
    "ipa": "/ˈʃaʊə(r)/",
    "translation": "vòi hoa sen",
    "emoji": "🚿",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the shower!",
        "vi": "Bé hãy nhìn vào vòi hoa sen này!"
      }
    ]
  },
  {
    "word": "bathtub",
    "type": "Danh từ",
    "ipa": "/ˈbɑːθtʌb/",
    "translation": "bồn tắm",
    "emoji": "🛁",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the bathtub!",
        "vi": "Bé hãy nhìn vào bồn tắm này!"
      }
    ]
  },
  {
    "word": "toilet",
    "type": "Danh từ",
    "ipa": "/ˈtɔɪlət/",
    "translation": "bồn vệ sinh",
    "emoji": "🚽",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the toilet!",
        "vi": "Bé hãy nhìn vào bồn vệ sinh này!"
      }
    ]
  },
  {
    "word": "towel",
    "type": "Danh từ",
    "ipa": "/ˈtaʊəl/",
    "translation": "khăn tắm",
    "emoji": "🧻",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the towel!",
        "vi": "Bé hãy nhìn vào khăn tắm này!"
      }
    ]
  },
  {
    "word": "soap",
    "type": "Danh từ",
    "ipa": "/səʊp/",
    "translation": "xà phòng",
    "emoji": "🧼",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the soap!",
        "vi": "Bé hãy nhìn vào xà phòng này!"
      }
    ]
  },
  {
    "word": "broom",
    "type": "Danh từ",
    "ipa": "/bruːm/",
    "translation": "cái chổi quét nhà",
    "emoji": "🧹",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the broom!",
        "vi": "Bé hãy nhìn vào cái chổi quét nhà này!"
      }
    ]
  },
  {
    "word": "dustbin",
    "type": "Danh từ",
    "ipa": "/ˈdʌstbɪn/",
    "translation": "thùng rác",
    "emoji": "🗑️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the dustbin!",
        "vi": "Bé hãy nhìn vào thùng rác này!"
      }
    ]
  },
  {
    "word": "fan",
    "type": "Danh từ",
    "ipa": "/fæn/",
    "translation": "quạt gió",
    "emoji": "🪭",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the fan!",
        "vi": "Bé hãy nhìn vào quạt gió này!"
      }
    ]
  },
  {
    "word": "television",
    "type": "Danh từ",
    "ipa": "/ˈtelɪvɪʒn/",
    "translation": "tivi",
    "emoji": "📺",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the television!",
        "vi": "Bé hãy nhìn vào tivi này!"
      }
    ]
  },
  {
    "word": "head",
    "type": "Danh từ",
    "ipa": "/hed/",
    "translation": "cái đầu",
    "emoji": "👤",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the head!",
        "vi": "Bé hãy nhìn vào cái đầu này!"
      }
    ]
  },
  {
    "word": "face",
    "type": "Danh từ",
    "ipa": "/feɪs/",
    "translation": "khuôn mặt",
    "emoji": "😊",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the face!",
        "vi": "Bé hãy nhìn vào khuôn mặt này!"
      }
    ]
  },
  {
    "word": "hair",
    "type": "Danh từ",
    "ipa": "/heə(r)/",
    "translation": "mái tóc",
    "emoji": "💇",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the hair!",
        "vi": "Bé hãy nhìn vào mái tóc này!"
      }
    ]
  },
  {
    "word": "eye",
    "type": "Danh từ",
    "ipa": "/aɪ/",
    "translation": "mắt",
    "emoji": "👁️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the eye!",
        "vi": "Bé hãy nhìn vào mắt này!"
      }
    ]
  },
  {
    "word": "ear",
    "type": "Danh từ",
    "ipa": "/ɪə(r)/",
    "translation": "tai",
    "emoji": "👂",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the ear!",
        "vi": "Bé hãy nhìn vào tai này!"
      }
    ]
  },
  {
    "word": "nose",
    "type": "Danh từ",
    "ipa": "/nəʊz/",
    "translation": "mũi",
    "emoji": "👃",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the nose!",
        "vi": "Bé hãy nhìn vào mũi này!"
      }
    ]
  },
  {
    "word": "mouth",
    "type": "Danh từ",
    "ipa": "/maʊθ/",
    "translation": "miệng",
    "emoji": "👄",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the mouth!",
        "vi": "Bé hãy nhìn vào miệng này!"
      }
    ]
  },
  {
    "word": "lip",
    "type": "Danh từ",
    "ipa": "/lɪp/",
    "translation": "môi",
    "emoji": "👄",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the lip!",
        "vi": "Bé hãy nhìn vào môi này!"
      }
    ]
  },
  {
    "word": "tongue",
    "type": "Danh từ",
    "ipa": "/tʌŋ/",
    "translation": "lưỡi",
    "emoji": "👅",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the tongue!",
        "vi": "Bé hãy nhìn vào lưỡi này!"
      }
    ]
  },
  {
    "word": "tooth",
    "type": "Danh từ",
    "ipa": "/tuːθ/",
    "translation": "chiếc răng",
    "emoji": "🦷",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the tooth!",
        "vi": "Bé hãy nhìn vào chiếc răng này!"
      }
    ]
  },
  {
    "word": "teeth",
    "type": "Danh từ",
    "ipa": "/tiːθ/",
    "translation": "hàm răng",
    "emoji": "🦷",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the teeth!",
        "vi": "Bé hãy nhìn vào hàm răng này!"
      }
    ]
  },
  {
    "word": "neck",
    "type": "Danh từ",
    "ipa": "/nek/",
    "translation": "cái cổ",
    "emoji": "👤",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the neck!",
        "vi": "Bé hãy nhìn vào cái cổ này!"
      }
    ]
  },
  {
    "word": "shoulder",
    "type": "Danh từ",
    "ipa": "/ˈʃəʊldə(r)/",
    "translation": "bờ vai",
    "emoji": "👤",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the shoulder!",
        "vi": "Bé hãy nhìn vào bờ vai này!"
      }
    ]
  },
  {
    "word": "arm",
    "type": "Danh từ",
    "ipa": "/ɑːm/",
    "translation": "cánh tay",
    "emoji": "💪",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the arm!",
        "vi": "Bé hãy nhìn vào cánh tay này!"
      }
    ]
  },
  {
    "word": "elbow",
    "type": "Danh từ",
    "ipa": "/ˈelbəʊ/",
    "translation": "khủy tay",
    "emoji": "💪",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the elbow!",
        "vi": "Bé hãy nhìn vào khủy tay này!"
      }
    ]
  },
  {
    "word": "hand",
    "type": "Danh từ",
    "ipa": "/hænd/",
    "translation": "bàn tay",
    "emoji": "✋",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the hand!",
        "vi": "Bé hãy nhìn vào bàn tay này!"
      }
    ]
  },
  {
    "word": "finger",
    "type": "Danh từ",
    "ipa": "/ˈfɪŋɡə(r)/",
    "translation": "ngón tay",
    "emoji": "☝️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the finger!",
        "vi": "Bé hãy nhìn vào ngón tay này!"
      }
    ]
  },
  {
    "word": "thumb",
    "type": "Danh từ",
    "ipa": "/θʌm/",
    "translation": "ngón tay cái",
    "emoji": "👍",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the thumb!",
        "vi": "Bé hãy nhìn vào ngón tay cái này!"
      }
    ]
  },
  {
    "word": "nail",
    "type": "Danh từ",
    "ipa": "/neɪl/",
    "translation": "móng tay",
    "emoji": "💅",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the nail!",
        "vi": "Bé hãy nhìn vào móng tay này!"
      }
    ]
  },
  {
    "word": "leg",
    "type": "Danh từ",
    "ipa": "/leɡ/",
    "translation": "cái chân",
    "emoji": "🦵",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the leg!",
        "vi": "Bé hãy nhìn vào cái chân này!"
      }
    ]
  },
  {
    "word": "knee",
    "type": "Danh từ",
    "ipa": "/niː/",
    "translation": "đầu gối",
    "emoji": "🦵",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the knee!",
        "vi": "Bé hãy nhìn vào đầu gối này!"
      }
    ]
  },
  {
    "word": "foot",
    "type": "Danh từ",
    "ipa": "/fʊt/",
    "translation": "bàn chân",
    "emoji": "🦶",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the foot!",
        "vi": "Bé hãy nhìn vào bàn chân này!"
      }
    ]
  },
  {
    "word": "feet",
    "type": "Danh từ",
    "ipa": "/fiːt/",
    "translation": "đôi bàn chân",
    "emoji": "🦶",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the feet!",
        "vi": "Bé hãy nhìn vào đôi bàn chân này!"
      }
    ]
  },
  {
    "word": "toe",
    "type": "Danh từ",
    "ipa": "/təʊ/",
    "translation": "ngón chân",
    "emoji": "🦶",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the toe!",
        "vi": "Bé hãy nhìn vào ngón chân này!"
      }
    ]
  },
  {
    "word": "brain",
    "type": "Danh từ",
    "ipa": "/breɪn/",
    "translation": "bộ não",
    "emoji": "🧠",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the brain!",
        "vi": "Bé hãy nhìn vào bộ não này!"
      }
    ]
  },
  {
    "word": "stomach",
    "type": "Danh từ",
    "ipa": "/ˈstʌmək/",
    "translation": "dạ dày, bụng",
    "emoji": "🤰",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the stomach!",
        "vi": "Bé hãy nhìn vào dạ dày, bụng này!"
      }
    ]
  },
  {
    "word": "back",
    "type": "Danh từ",
    "ipa": "/bæk/",
    "translation": "lưng",
    "emoji": "👤",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the back!",
        "vi": "Bé hãy nhìn vào lưng này!"
      }
    ]
  },
  {
    "word": "skin",
    "type": "Danh từ",
    "ipa": "/skɪn/",
    "translation": "làn da",
    "emoji": "👤",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the skin!",
        "vi": "Bé hãy nhìn vào làn da này!"
      }
    ]
  },
  {
    "word": "bone",
    "type": "Danh từ",
    "ipa": "/bəʊn/",
    "translation": "khung xương",
    "emoji": "🦴",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the bone!",
        "vi": "Bé hãy nhìn vào khung xương này!"
      }
    ]
  },
  {
    "word": "clothes",
    "type": "Danh từ",
    "ipa": "/kləʊðz/",
    "translation": "quần áo",
    "emoji": "👕",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the clothes!",
        "vi": "Bé hãy nhìn vào quần áo này!"
      }
    ]
  },
  {
    "word": "shirt",
    "type": "Danh từ",
    "ipa": "/ʃɜːt/",
    "translation": "áo sơ mi",
    "emoji": "👕",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the shirt!",
        "vi": "Bé hãy nhìn vào áo sơ mi này!"
      }
    ]
  },
  {
    "word": "T-shirt",
    "type": "Danh từ",
    "ipa": "/ˈtiː ʃɜːt/",
    "translation": "áo phông thun",
    "emoji": "👕",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the T-shirt!",
        "vi": "Bé hãy nhìn vào áo phông thun này!"
      }
    ]
  },
  {
    "word": "pants",
    "type": "Danh từ",
    "ipa": "/pænts/",
    "translation": "quần dài",
    "emoji": "👖",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the pants!",
        "vi": "Bé hãy nhìn vào quần dài này!"
      }
    ]
  },
  {
    "word": "trousers",
    "type": "Danh từ",
    "ipa": "/ˈtraʊzəz/",
    "translation": "quần tây",
    "emoji": "👖",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the trousers!",
        "vi": "Bé hãy nhìn vào quần tây này!"
      }
    ]
  },
  {
    "word": "shorts",
    "type": "Danh từ",
    "ipa": "/ʃɔːts/",
    "translation": "quần đùi",
    "emoji": "🩳",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the shorts!",
        "vi": "Bé hãy nhìn vào quần đùi này!"
      }
    ]
  },
  {
    "word": "skirt",
    "type": "Danh từ",
    "ipa": "/skɜːt/",
    "translation": "chân váy",
    "emoji": "👗",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the skirt!",
        "vi": "Bé hãy nhìn vào chân váy này!"
      }
    ]
  },
  {
    "word": "dress",
    "type": "Danh từ",
    "ipa": "/dres/",
    "translation": "váy đầm liền",
    "emoji": "👗",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the dress!",
        "vi": "Bé hãy nhìn vào váy đầm liền này!"
      }
    ]
  },
  {
    "word": "coat",
    "type": "Danh từ",
    "ipa": "/kəʊt/",
    "translation": "áo khoác dày",
    "emoji": "🧥",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the coat!",
        "vi": "Bé hãy nhìn vào áo khoác dày này!"
      }
    ]
  },
  {
    "word": "jacket",
    "type": "Danh từ",
    "ipa": "/ˈdʒækɪt/",
    "translation": "áo khoác nhẹ",
    "emoji": "🧥",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the jacket!",
        "vi": "Bé hãy nhìn vào áo khoác nhẹ này!"
      }
    ]
  },
  {
    "word": "sweater",
    "type": "Danh từ",
    "ipa": "/ˈswetə(r)/",
    "translation": "áo len",
    "emoji": "🧥",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the sweater!",
        "vi": "Bé hãy nhìn vào áo len này!"
      }
    ]
  },
  {
    "word": "socks",
    "type": "Danh từ",
    "ipa": "/sɒks/",
    "translation": "đôi tất",
    "emoji": "🧦",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the socks!",
        "vi": "Bé hãy nhìn vào đôi tất này!"
      }
    ]
  },
  {
    "word": "shoes",
    "type": "Danh từ",
    "ipa": "/ʃuːz/",
    "translation": "đôi giày",
    "emoji": "👟",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the shoes!",
        "vi": "Bé hãy nhìn vào đôi giày này!"
      }
    ]
  },
  {
    "word": "boots",
    "type": "Danh từ",
    "ipa": "/buːts/",
    "translation": "đôi bốt ủng",
    "emoji": "👢",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the boots!",
        "vi": "Bé hãy nhìn vào đôi bốt ủng này!"
      }
    ]
  },
  {
    "word": "sandals",
    "type": "Danh từ",
    "ipa": "/ˈsændlz/",
    "translation": "dép xăng-đan",
    "emoji": "👡",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the sandals!",
        "vi": "Bé hãy nhìn vào dép xăng-đan này!"
      }
    ]
  },
  {
    "word": "hat",
    "type": "Danh từ",
    "ipa": "/hæt/",
    "translation": "cái mũ rộng vành",
    "emoji": "👒",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the hat!",
        "vi": "Bé hãy nhìn vào cái mũ rộng vành này!"
      }
    ]
  },
  {
    "word": "cap",
    "type": "Danh từ",
    "ipa": "/kæp/",
    "translation": "mũ lưỡi trai",
    "emoji": "🧢",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the cap!",
        "vi": "Bé hãy nhìn vào mũ lưỡi trai này!"
      }
    ]
  },
  {
    "word": "scarf",
    "type": "Danh từ",
    "ipa": "/skɑːf/",
    "translation": "khăn quàng cổ",
    "emoji": "🧣",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the scarf!",
        "vi": "Bé hãy nhìn vào khăn quàng cổ này!"
      }
    ]
  },
  {
    "word": "gloves",
    "type": "Danh từ",
    "ipa": "/ɡlʌvz/",
    "translation": "đôi găng tay",
    "emoji": "🧤",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the gloves!",
        "vi": "Bé hãy nhìn vào đôi găng tay này!"
      }
    ]
  },
  {
    "word": "belt",
    "type": "Danh từ",
    "ipa": "/belt/",
    "translation": "thắt lưng",
    "emoji": "ベルト",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the belt!",
        "vi": "Bé hãy nhìn vào thắt lưng này!"
      }
    ]
  },
  {
    "word": "tie",
    "type": "Danh từ",
    "ipa": "/taɪ/",
    "translation": "cà vạt",
    "emoji": "👔",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the tie!",
        "vi": "Bé hãy nhìn vào cà vạt này!"
      }
    ]
  },
  {
    "word": "pocket",
    "type": "Danh từ",
    "ipa": "/ˈpɒkɪt/",
    "translation": "túi quần áo",
    "emoji": "👕",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the pocket!",
        "vi": "Bé hãy nhìn vào túi quần áo này!"
      }
    ]
  },
  {
    "word": "glasses",
    "type": "Danh từ",
    "ipa": "/ˈɡlɑːsɪz/",
    "translation": "kính mắt",
    "emoji": "👓",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the glasses!",
        "vi": "Bé hãy nhìn vào kính mắt này!"
      }
    ]
  },
  {
    "word": "umbrella",
    "type": "Danh từ",
    "ipa": "/ʌmˈbrelə/",
    "translation": "chiếc ô dù",
    "emoji": "☂️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the umbrella!",
        "vi": "Bé hãy nhìn vào chiếc ô dù này!"
      }
    ]
  },
  {
    "word": "watch",
    "type": "Danh từ",
    "ipa": "/wɒtʃ/",
    "translation": "đồng hồ đeo tay",
    "emoji": "⌚",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the watch!",
        "vi": "Bé hãy nhìn vào đồng hồ đeo tay này!"
      }
    ]
  },
  {
    "word": "ring",
    "type": "Danh từ",
    "ipa": "/rɪŋ/",
    "translation": "chiếc nhẫn",
    "emoji": "💍",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the ring!",
        "vi": "Bé hãy nhìn vào chiếc nhẫn này!"
      }
    ]
  },
  {
    "word": "pyjamas",
    "type": "Danh từ",
    "ipa": "/pəˈdʒɑːməz/",
    "translation": "quần áo ngủ",
    "emoji": "🥼",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the pyjamas!",
        "vi": "Bé hãy nhìn vào quần áo ngủ này!"
      }
    ]
  },
  {
    "word": "raincoat",
    "type": "Danh từ",
    "ipa": "/ˈreɪnkəʊt/",
    "translation": "áo mưa",
    "emoji": "🧥",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the raincoat!",
        "vi": "Bé hãy nhìn vào áo mưa này!"
      }
    ]
  },
  {
    "word": "swimsuit",
    "type": "Danh từ",
    "ipa": "/ˈswɪmsuːt/",
    "translation": "đồ bơi",
    "emoji": "🩱",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the swimsuit!",
        "vi": "Bé hãy nhìn vào đồ bơi này!"
      }
    ]
  },
  {
    "word": "sunshine",
    "type": "Danh từ",
    "ipa": "/ˈsʌnʃaɪn/",
    "translation": "ánh nắng mặt trời",
    "emoji": "☀️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the sunshine!",
        "vi": "Bé hãy nhìn vào ánh nắng mặt trời này!"
      }
    ]
  },
  {
    "word": "starry",
    "type": "Tính từ",
    "ipa": "/ˈstɑːri/",
    "translation": "nhiều sao sáng",
    "emoji": "⭐",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the starry!",
        "vi": "Bé hãy nhìn vào nhiều sao sáng này!"
      }
    ]
  },
  {
    "word": "foggy",
    "type": "Tính từ",
    "ipa": "/ˈfɒɡi/",
    "translation": "nhiều sương mù",
    "emoji": "🌫️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the foggy!",
        "vi": "Bé hãy nhìn vào nhiều sương mù này!"
      }
    ]
  },
  {
    "word": "stormy",
    "type": "Tính từ",
    "ipa": "/ˈstɔːmi/",
    "translation": "bão bùng",
    "emoji": "⛈️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the stormy!",
        "vi": "Bé hãy nhìn vào bão bùng này!"
      }
    ]
  },
  {
    "word": "earth",
    "type": "Danh từ",
    "ipa": "/ɜːθ/",
    "translation": "Trái Đất",
    "emoji": "🌍",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the earth!",
        "vi": "Bé hãy nhìn vào Trái Đất này!"
      }
    ]
  },
  {
    "word": "world",
    "type": "Danh từ",
    "ipa": "/wɜːld/",
    "translation": "thế giới",
    "emoji": "🗺️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the world!",
        "vi": "Bé hãy nhìn vào thế giới này!"
      }
    ]
  },
  {
    "word": "land",
    "type": "Danh từ",
    "ipa": "/lænd/",
    "translation": "đất liền",
    "emoji": "⛰️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the land!",
        "vi": "Bé hãy nhìn vào đất liền này!"
      }
    ]
  },
  {
    "word": "hill",
    "type": "Danh từ",
    "ipa": "/hɪl/",
    "translation": "đồi",
    "emoji": "⛰️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the hill!",
        "vi": "Bé hãy nhìn vào đồi này!"
      }
    ]
  },
  {
    "word": "valley",
    "type": "Danh từ",
    "ipa": "/ˈvæli/",
    "translation": "thung lũng",
    "emoji": "🏞️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the valley!",
        "vi": "Bé hãy nhìn vào thung lũng này!"
      }
    ]
  },
  {
    "word": "lake",
    "type": "Danh từ",
    "ipa": "/leɪk/",
    "translation": "hồ nước",
    "emoji": "🏞️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the lake!",
        "vi": "Bé hãy nhìn vào hồ nước này!"
      }
    ]
  },
  {
    "word": "pond",
    "type": "Danh từ",
    "ipa": "/pɒnd/",
    "translation": "cái ao nước",
    "emoji": "🏞️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the pond!",
        "vi": "Bé hãy nhìn vào cái ao nước này!"
      }
    ]
  },
  {
    "word": "beach",
    "type": "Danh từ",
    "ipa": "/biːtʃ/",
    "translation": "bãi biển cát",
    "emoji": "🏖️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the beach!",
        "vi": "Bé hãy nhìn vào bãi biển cát này!"
      }
    ]
  },
  {
    "word": "leaf",
    "type": "Danh từ",
    "ipa": "/liːf/",
    "translation": "lá cây",
    "emoji": "🍃",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the leaf!",
        "vi": "Bé hãy nhìn vào lá cây này!"
      }
    ]
  },
  {
    "word": "plant",
    "type": "Danh từ",
    "ipa": "/plɑːnt/",
    "translation": "thực vật cây cối",
    "emoji": "🌱",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the plant!",
        "vi": "Bé hãy nhìn vào thực vật cây cối này!"
      }
    ]
  },
  {
    "word": "rock",
    "type": "Danh từ",
    "ipa": "/rɒk/",
    "translation": "tảng đá lớn",
    "emoji": "🪨",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the rock!",
        "vi": "Bé hãy nhìn vào tảng đá lớn này!"
      }
    ]
  },
  {
    "word": "sand",
    "type": "Danh từ",
    "ipa": "/sænd/",
    "translation": "cát",
    "emoji": "🏖️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the sand!",
        "vi": "Bé hãy nhìn vào cát này!"
      }
    ]
  },
  {
    "word": "forest",
    "type": "Danh từ",
    "ipa": "/ˈfɒrɪst/",
    "translation": "khu rừng",
    "emoji": "🌲",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the forest!",
        "vi": "Bé hãy nhìn vào khu rừng này!"
      }
    ]
  },
  {
    "word": "jungle",
    "type": "Danh từ",
    "ipa": "/ˈdʒʌŋɡl/",
    "translation": "rừng rậm nhiệt đới",
    "emoji": "🌴",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the jungle!",
        "vi": "Bé hãy nhìn vào rừng rậm nhiệt đới này!"
      }
    ]
  },
  {
    "word": "desert",
    "type": "Danh từ",
    "ipa": "/ˈdezət/",
    "translation": "sa mạc",
    "emoji": "🏜️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the desert!",
        "vi": "Bé hãy nhìn vào sa mạc này!"
      }
    ]
  },
  {
    "word": "island",
    "type": "Danh từ",
    "ipa": "/ˈaɪlənd/",
    "translation": "hòn đảo",
    "emoji": "🏝️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the island!",
        "vi": "Bé hãy nhìn vào hòn đảo này!"
      }
    ]
  },
  {
    "word": "galaxy",
    "type": "Danh từ",
    "ipa": "/ˈɡæləksi/",
    "translation": "thiên hà",
    "emoji": "🌌",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the galaxy!",
        "vi": "Bé hãy nhìn vào thiên hà này!"
      }
    ]
  },
  {
    "word": "go",
    "type": "Động từ",
    "ipa": "/ɡəʊ/",
    "translation": "đi",
    "emoji": "🚶",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the go!",
        "vi": "Bé hãy nhìn vào đi này!"
      }
    ]
  },
  {
    "word": "come",
    "type": "Động từ",
    "ipa": "/kʌm/",
    "translation": "đến",
    "emoji": "🚶",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the come!",
        "vi": "Bé hãy nhìn vào đến này!"
      }
    ]
  },
  {
    "word": "hop",
    "type": "Động từ",
    "ipa": "/hɒp/",
    "translation": "nhảy lò cò",
    "emoji": "🦘",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the hop!",
        "vi": "Bé hãy nhìn vào nhảy lò cò này!"
      }
    ]
  },
  {
    "word": "skip",
    "type": "Động từ",
    "ipa": "/skɪp/",
    "translation": "nhảy dây, bỏ qua",
    "emoji": "🦘",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the skip!",
        "vi": "Bé hãy nhìn vào nhảy dây, bỏ qua này!"
      }
    ]
  },
  {
    "word": "wake up",
    "type": "Động từ",
    "ipa": "/weɪk ʌp/",
    "translation": "thức giấc",
    "emoji": "⏰",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the wake up!",
        "vi": "Bé hãy nhìn vào thức giấc này!"
      }
    ]
  },
  {
    "word": "get up",
    "type": "Động từ",
    "ipa": "/ɡet ʌp/",
    "translation": "thức dậy",
    "emoji": "⏰",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the get up!",
        "vi": "Bé hãy nhìn vào thức dậy này!"
      }
    ]
  },
  {
    "word": "see",
    "type": "Động từ",
    "ipa": "/siː/",
    "translation": "nhìn thấy",
    "emoji": "👁️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the see!",
        "vi": "Bé hãy nhìn vào nhìn thấy này!"
      }
    ]
  },
  {
    "word": "hear",
    "type": "Động từ",
    "ipa": "/hɪə(r)/",
    "translation": "nghe thấy",
    "emoji": "👂",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the hear!",
        "vi": "Bé hãy nhìn vào nghe thấy này!"
      }
    ]
  },
  {
    "word": "speak",
    "type": "Động từ",
    "ipa": "/spiːk/",
    "translation": "nói phát biểu",
    "emoji": "🗣️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the speak!",
        "vi": "Bé hãy nhìn vào nói phát biểu này!"
      }
    ]
  },
  {
    "word": "talk",
    "type": "Động từ",
    "ipa": "/tɔːk/",
    "translation": "nói chuyện trò",
    "emoji": "💬",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the talk!",
        "vi": "Bé hãy nhìn vào nói chuyện trò này!"
      }
    ]
  },
  {
    "word": "paint",
    "type": "Động từ",
    "ipa": "/peɪnt/",
    "translation": "tô màu sơn",
    "emoji": "🎨",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the paint!",
        "vi": "Bé hãy nhìn vào tô màu sơn này!"
      }
    ]
  },
  {
    "word": "study",
    "type": "Động từ",
    "ipa": "/ˈstʌdi/",
    "translation": "học bài",
    "emoji": "📖",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the study!",
        "vi": "Bé hãy nhìn vào học bài này!"
      }
    ]
  },
  {
    "word": "ask",
    "type": "Động từ",
    "ipa": "/ɑːsk/",
    "translation": "hỏi",
    "emoji": "❓",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the ask!",
        "vi": "Bé hãy nhìn vào hỏi này!"
      }
    ]
  },
  {
    "word": "answer",
    "type": "Động từ",
    "ipa": "/ˈɑːnsə(r)/",
    "translation": "trả lời",
    "emoji": "💬",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the answer!",
        "vi": "Bé hãy nhìn vào trả lời này!"
      }
    ]
  },
  {
    "word": "carry",
    "type": "Động từ",
    "ipa": "/ˈkæri/",
    "translation": "mang xách",
    "emoji": "🎒",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the carry!",
        "vi": "Bé hãy nhìn vào mang xách này!"
      }
    ]
  },
  {
    "word": "hold",
    "type": "Động từ",
    "ipa": "/həʊld/",
    "translation": "cầm nắm",
    "emoji": "✊",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the hold!",
        "vi": "Bé hãy nhìn vào cầm nắm này!"
      }
    ]
  },
  {
    "word": "throw",
    "type": "Động từ",
    "ipa": "/θrəʊ/",
    "translation": "ném quăng",
    "emoji": "☄️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the throw!",
        "vi": "Bé hãy nhìn vào ném quăng này!"
      }
    ]
  },
  {
    "word": "catch",
    "type": "Động từ",
    "ipa": "/kætʃ/",
    "translation": "bắt chụp",
    "emoji": "🧤",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the catch!",
        "vi": "Bé hãy nhìn vào bắt chụp này!"
      }
    ]
  },
  {
    "word": "kick",
    "type": "Động từ",
    "ipa": "/kɪk/",
    "translation": "đá",
    "emoji": "⚽",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the kick!",
        "vi": "Bé hãy nhìn vào đá này!"
      }
    ]
  },
  {
    "word": "hit",
    "type": "Động từ",
    "ipa": "/hɪt/",
    "translation": "đánh, trúng",
    "emoji": "☄️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the hit!",
        "vi": "Bé hãy nhìn vào đánh, trúng này!"
      }
    ]
  },
  {
    "word": "send",
    "type": "Động từ",
    "ipa": "/send/",
    "translation": "gửi đi",
    "emoji": "✉️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the send!",
        "vi": "Bé hãy nhìn vào gửi đi này!"
      }
    ]
  },
  {
    "word": "receive",
    "type": "Động từ",
    "ipa": "/rɪˈsiːv/",
    "translation": "nhận được",
    "emoji": "📩",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the receive!",
        "vi": "Bé hãy nhìn vào nhận được này!"
      }
    ]
  },
  {
    "word": "bring",
    "type": "Động từ",
    "ipa": "/brɪŋ/",
    "translation": "mang lại",
    "emoji": "🎒",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the bring!",
        "vi": "Bé hãy nhìn vào mang lại này!"
      }
    ]
  },
  {
    "word": "find",
    "type": "Động từ",
    "ipa": "/faɪnd/",
    "translation": "tìm thấy",
    "emoji": "🔍",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the find!",
        "vi": "Bé hãy nhìn vào tìm thấy này!"
      }
    ]
  },
  {
    "word": "lose",
    "type": "Động từ",
    "ipa": "/luːz/",
    "translation": "đánh mất, thua",
    "emoji": "😢",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the lose!",
        "vi": "Bé hãy nhìn vào đánh mất, thua này!"
      }
    ]
  },
  {
    "word": "win",
    "type": "Động từ",
    "ipa": "/wɪn/",
    "translation": "chiến thắng",
    "emoji": "🏆",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the win!",
        "vi": "Bé hãy nhìn vào chiến thắng này!"
      }
    ]
  },
  {
    "word": "start",
    "type": "Động từ",
    "ipa": "/stɑːt/",
    "translation": "bắt đầu",
    "emoji": "🏁",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the start!",
        "vi": "Bé hãy nhìn vào bắt đầu này!"
      }
    ]
  },
  {
    "word": "stop",
    "type": "Động từ",
    "ipa": "/stɒp/",
    "translation": "dừng lại",
    "emoji": "🛑",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the stop!",
        "vi": "Bé hãy nhìn vào dừng lại này!"
      }
    ]
  },
  {
    "word": "finish",
    "type": "Động từ",
    "ipa": "/ˈfɪnɪʃ/",
    "translation": "hoàn thành",
    "emoji": "🏁",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the finish!",
        "vi": "Bé hãy nhìn vào hoàn thành này!"
      }
    ]
  },
  {
    "word": "live",
    "type": "Động từ",
    "ipa": "/lɪv/",
    "translation": "sống",
    "emoji": "🏠",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the live!",
        "vi": "Bé hãy nhìn vào sống này!"
      }
    ]
  },
  {
    "word": "love",
    "type": "Động từ",
    "ipa": "/lʌv/",
    "translation": "yêu thích",
    "emoji": "❤️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the love!",
        "vi": "Bé hãy nhìn vào yêu thích này!"
      }
    ]
  },
  {
    "word": "like",
    "type": "Động từ",
    "ipa": "/laɪk/",
    "translation": "thích",
    "emoji": "👍",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the like!",
        "vi": "Bé hãy nhìn vào thích này!"
      }
    ]
  },
  {
    "word": "want",
    "type": "Động từ",
    "ipa": "/wɒnt/",
    "translation": "muốn",
    "emoji": "🙋",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the want!",
        "vi": "Bé hãy nhìn vào muốn này!"
      }
    ]
  },
  {
    "word": "think",
    "type": "Động từ",
    "ipa": "/θɪŋk/",
    "translation": "suy nghĩ",
    "emoji": "🧠",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the think!",
        "vi": "Bé hãy nhìn vào suy nghĩ này!"
      }
    ]
  },
  {
    "word": "know",
    "type": "Động từ",
    "ipa": "/nəʊ/",
    "translation": "biết",
    "emoji": "🧠",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the know!",
        "vi": "Bé hãy nhìn vào biết này!"
      }
    ]
  },
  {
    "word": "understand",
    "type": "Động từ",
    "ipa": "/ˌʌndəˈstænd/",
    "translation": "hiểu bài",
    "emoji": "🧠",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the understand!",
        "vi": "Bé hãy nhìn vào hiểu bài này!"
      }
    ]
  },
  {
    "word": "remember",
    "type": "Động từ",
    "ipa": "/rɪˈmembə(r)/",
    "translation": "ghi nhớ",
    "emoji": "🧠",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the remember!",
        "vi": "Bé hãy nhìn vào ghi nhớ này!"
      }
    ]
  },
  {
    "word": "forget",
    "type": "Động từ",
    "ipa": "/fəˈɡet/",
    "translation": "quên mất",
    "emoji": "🤷",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the forget!",
        "vi": "Bé hãy nhìn vào quên mất này!"
      }
    ]
  },
  {
    "word": "cry",
    "type": "Động từ",
    "ipa": "/kraɪ/",
    "translation": "khóc nhè",
    "emoji": "😢",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the cry!",
        "vi": "Bé hãy nhìn vào khóc nhè này!"
      }
    ]
  },
  {
    "word": "laugh",
    "type": "Động từ",
    "ipa": "/lɑːf/",
    "translation": "cười lớn",
    "emoji": "😆",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the laugh!",
        "vi": "Bé hãy nhìn vào cười lớn này!"
      }
    ]
  },
  {
    "word": "shout",
    "type": "Động từ",
    "ipa": "/ʃaʊt/",
    "translation": "hét lớn",
    "emoji": "🗣️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the shout!",
        "vi": "Bé hãy nhìn vào hét lớn này!"
      }
    ]
  },
  {
    "word": "wait",
    "type": "Động từ",
    "ipa": "/weɪt/",
    "translation": "chờ đợi",
    "emoji": "⏳",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the wait!",
        "vi": "Bé hãy nhìn vào chờ đợi này!"
      }
    ]
  },
  {
    "word": "make",
    "type": "Động từ",
    "ipa": "/meɪk/",
    "translation": "chế tạo làm",
    "emoji": "🛠️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the make!",
        "vi": "Bé hãy nhìn vào chế tạo làm này!"
      }
    ]
  },
  {
    "word": "do",
    "type": "Động từ",
    "ipa": "/duː/",
    "translation": "làm việc",
    "emoji": "🛠️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the do!",
        "vi": "Bé hãy nhìn vào làm việc này!"
      }
    ]
  },
  {
    "word": "cut",
    "type": "Động từ",
    "ipa": "/kʌt/",
    "translation": "cắt đứt",
    "emoji": "✂️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the cut!",
        "vi": "Bé hãy nhìn vào cắt đứt này!"
      }
    ]
  },
  {
    "word": "climb",
    "type": "Động từ",
    "ipa": "/klaɪm/",
    "translation": "leo trèo",
    "emoji": "🪜",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the climb!",
        "vi": "Bé hãy nhìn vào leo trèo này!"
      }
    ]
  },
  {
    "word": "ride",
    "type": "Động từ",
    "ipa": "/raɪd/",
    "translation": "cưỡi (ngựa/xe)",
    "emoji": "🚲",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the ride!",
        "vi": "Bé hãy nhìn vào cưỡi (ngựa/xe) này!"
      }
    ]
  },
  {
    "word": "drive",
    "type": "Động từ",
    "ipa": "/draɪv/",
    "translation": "lái xe",
    "emoji": "🚗",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the drive!",
        "vi": "Bé hãy nhìn vào lái xe này!"
      }
    ]
  },
  {
    "word": "travel",
    "type": "Động từ",
    "ipa": "/ˈtrævl/",
    "translation": "đi du lịch",
    "emoji": "✈️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the travel!",
        "vi": "Bé hãy nhìn vào đi du lịch này!"
      }
    ]
  },
  {
    "word": "big",
    "type": "Tính từ",
    "ipa": "/bɪɡ/",
    "translation": "to lớn",
    "emoji": "🐘",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the big!",
        "vi": "Bé hãy nhìn vào to lớn này!"
      }
    ]
  },
  {
    "word": "small",
    "type": "Tính từ",
    "ipa": "/smɔːl/",
    "translation": "nhỏ bé",
    "emoji": "🐭",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the small!",
        "vi": "Bé hãy nhìn vào nhỏ bé này!"
      }
    ]
  },
  {
    "word": "little",
    "type": "Tính từ",
    "ipa": "/ˈlɪtl/",
    "translation": "nhỏ bé một chút",
    "emoji": "🐭",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the little!",
        "vi": "Bé hãy nhìn vào nhỏ bé một chút này!"
      }
    ]
  },
  {
    "word": "large",
    "type": "Tính từ",
    "ipa": "/lɑːdʒ/",
    "translation": "rộng lớn",
    "emoji": "🐘",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the large!",
        "vi": "Bé hãy nhìn vào rộng lớn này!"
      }
    ]
  },
  {
    "word": "tall",
    "type": "Tính từ",
    "ipa": "/tɔːl/",
    "translation": "cao",
    "emoji": "🦒",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the tall!",
        "vi": "Bé hãy nhìn vào cao này!"
      }
    ]
  },
  {
    "word": "short",
    "type": "Tính từ",
    "ipa": "/ʃɔːt/",
    "translation": "thấp, ngắn",
    "emoji": "🩳",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the short!",
        "vi": "Bé hãy nhìn vào thấp, ngắn này!"
      }
    ]
  },
  {
    "word": "long",
    "type": "Tính từ",
    "ipa": "/lɒŋ/",
    "translation": "dài",
    "emoji": "📏",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the long!",
        "vi": "Bé hãy nhìn vào dài này!"
      }
    ]
  },
  {
    "word": "heavy",
    "type": "Tính từ",
    "ipa": "/ˈhevi/",
    "translation": "nặng nề",
    "emoji": "🪨",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the heavy!",
        "vi": "Bé hãy nhìn vào nặng nề này!"
      }
    ]
  },
  {
    "word": "light",
    "type": "Tính từ",
    "ipa": "/laɪt/",
    "translation": "nhẹ nhàng, ánh sáng",
    "emoji": "🪶",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the light!",
        "vi": "Bé hãy nhìn vào nhẹ nhàng, ánh sáng này!"
      }
    ]
  },
  {
    "word": "fast",
    "type": "Tính từ",
    "ipa": "/fɑːst/",
    "translation": "nhanh",
    "emoji": "⚡",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the fast!",
        "vi": "Bé hãy nhìn vào nhanh này!"
      }
    ]
  },
  {
    "word": "slow",
    "type": "Tính từ",
    "ipa": "/sləʊ/",
    "translation": "chậm chạp",
    "emoji": "🐌",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the slow!",
        "vi": "Bé hãy nhìn vào chậm chạp này!"
      }
    ]
  },
  {
    "word": "quick",
    "type": "Tính từ",
    "ipa": "/kwɪk/",
    "translation": "nhanh nhẹn",
    "emoji": "⚡",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the quick!",
        "vi": "Bé hãy nhìn vào nhanh nhẹn này!"
      }
    ]
  },
  {
    "word": "hard",
    "type": "Tính từ",
    "ipa": "/hɑːd/",
    "translation": "cứng, chăm chỉ",
    "emoji": "🪨",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the hard!",
        "vi": "Bé hãy nhìn vào cứng, chăm chỉ này!"
      }
    ]
  },
  {
    "word": "soft",
    "type": "Tính từ",
    "ipa": "/sɒft/",
    "translation": "mềm mại",
    "emoji": "🧸",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the soft!",
        "vi": "Bé hãy nhìn vào mềm mại này!"
      }
    ]
  },
  {
    "word": "loud",
    "type": "Tính từ",
    "ipa": "/laʊd/",
    "translation": "ồn, to tiếng",
    "emoji": "🔊",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the loud!",
        "vi": "Bé hãy nhìn vào ồn, to tiếng này!"
      }
    ]
  },
  {
    "word": "quiet",
    "type": "Tính từ",
    "ipa": "/ˈkwaɪət/",
    "translation": "yên tĩnh",
    "emoji": "🤫",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the quiet!",
        "vi": "Bé hãy nhìn vào yên tĩnh này!"
      }
    ]
  },
  {
    "word": "noisy",
    "type": "Tính từ",
    "ipa": "/ˈnɔɪzi/",
    "translation": "ồn ào náo nhiệt",
    "emoji": "🔊",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the noisy!",
        "vi": "Bé hãy nhìn vào ồn ào náo nhiệt này!"
      }
    ]
  },
  {
    "word": "dirty",
    "type": "Tính từ",
    "ipa": "/ˈdɜːti/",
    "translation": "bẩn thỉu",
    "emoji": "💩",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the dirty!",
        "vi": "Bé hãy nhìn vào bẩn thỉu này!"
      }
    ]
  },
  {
    "word": "dry",
    "type": "Tính từ",
    "ipa": "/draɪ/",
    "translation": "khô ráo",
    "emoji": "🏜️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the dry!",
        "vi": "Bé hãy nhìn vào khô ráo này!"
      }
    ]
  },
  {
    "word": "wet",
    "type": "Tính từ",
    "ipa": "/wet/",
    "translation": "ướt át",
    "emoji": "💦",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the wet!",
        "vi": "Bé hãy nhìn vào ướt át này!"
      }
    ]
  },
  {
    "word": "new",
    "type": "Tính từ",
    "ipa": "/njuː/",
    "translation": "mới tinh",
    "emoji": "✨",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the new!",
        "vi": "Bé hãy nhìn vào mới tinh này!"
      }
    ]
  },
  {
    "word": "old",
    "type": "Tính từ",
    "ipa": "/əʊld/",
    "translation": "cũ kỹ, già",
    "emoji": "👴",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the old!",
        "vi": "Bé hãy nhìn vào cũ kỹ, già này!"
      }
    ]
  },
  {
    "word": "young",
    "type": "Tính từ",
    "ipa": "/jʌŋ/",
    "translation": "trẻ trung",
    "emoji": "👦",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the young!",
        "vi": "Bé hãy nhìn vào trẻ trung này!"
      }
    ]
  },
  {
    "word": "happy",
    "type": "Tính từ",
    "ipa": "/ˈhæpi/",
    "translation": "vui vẻ",
    "emoji": "😊",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the happy!",
        "vi": "Bé hãy nhìn vào vui vẻ này!"
      }
    ]
  },
  {
    "word": "sad",
    "type": "Tính từ",
    "ipa": "/sæd/",
    "translation": "buồn bã",
    "emoji": "😢",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the sad!",
        "vi": "Bé hãy nhìn vào buồn bã này!"
      }
    ]
  },
  {
    "word": "angry",
    "type": "Tính từ",
    "ipa": "/ˈæŋɡri/",
    "translation": "tức giận",
    "emoji": "😠",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the angry!",
        "vi": "Bé hãy nhìn vào tức giận này!"
      }
    ]
  },
  {
    "word": "tired",
    "type": "Tính từ",
    "ipa": "/ˈtaɪəd/",
    "translation": "mệt mỏi",
    "emoji": "😴",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the tired!",
        "vi": "Bé hãy nhìn vào mệt mỏi này!"
      }
    ]
  },
  {
    "word": "hungry",
    "type": "Tính từ",
    "ipa": "/ˈhʌŋɡri/",
    "translation": "đói bụng",
    "emoji": "🍽️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the hungry!",
        "vi": "Bé hãy nhìn vào đói bụng này!"
      }
    ]
  },
  {
    "word": "thirsty",
    "type": "Tính từ",
    "ipa": "/ˈθɜːsti/",
    "translation": "khát nước",
    "emoji": "🥤",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the thirsty!",
        "vi": "Bé hãy nhìn vào khát nước này!"
      }
    ]
  },
  {
    "word": "sick",
    "type": "Tính từ",
    "ipa": "/sɪk/",
    "translation": "ốm, bệnh",
    "emoji": "🤒",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the sick!",
        "vi": "Bé hãy nhìn vào ốm, bệnh này!"
      }
    ]
  },
  {
    "word": "good",
    "type": "Tính từ",
    "ipa": "/ɡʊd/",
    "translation": "tốt, ngoan",
    "emoji": "👍",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the good!",
        "vi": "Bé hãy nhìn vào tốt, ngoan này!"
      }
    ]
  },
  {
    "word": "bad",
    "type": "Tính từ",
    "ipa": "/bæd/",
    "translation": "xấu, tồi",
    "emoji": "👎",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the bad!",
        "vi": "Bé hãy nhìn vào xấu, tồi này!"
      }
    ]
  },
  {
    "word": "nice",
    "type": "Tính từ",
    "ipa": "/naɪs/",
    "translation": "tốt bụng, đẹp",
    "emoji": "😊",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the nice!",
        "vi": "Bé hãy nhìn vào tốt bụng, đẹp này!"
      }
    ]
  },
  {
    "word": "beautiful",
    "type": "Tính từ",
    "ipa": "/ˈbjuːtɪfl/",
    "translation": "xinh đẹp",
    "emoji": "🌸",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the beautiful!",
        "vi": "Bé hãy nhìn vào xinh đẹp này!"
      }
    ]
  },
  {
    "word": "ugly",
    "type": "Tính từ",
    "ipa": "/ˈʌɡli/",
    "translation": "xấu xí",
    "emoji": "👹",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the ugly!",
        "vi": "Bé hãy nhìn vào xấu xí này!"
      }
    ]
  },
  {
    "word": "smart",
    "type": "Tính từ",
    "ipa": "/smɑːt/",
    "translation": "thông minh",
    "emoji": "🧠",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the smart!",
        "vi": "Bé hãy nhìn vào thông minh này!"
      }
    ]
  },
  {
    "word": "clever",
    "type": "Tính từ",
    "ipa": "/ˈklevə(r)/",
    "translation": "nhanh trí",
    "emoji": "🧠",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the clever!",
        "vi": "Bé hãy nhìn vào nhanh trí này!"
      }
    ]
  },
  {
    "word": "funny",
    "type": "Tính từ",
    "ipa": "/ˈfʌni/",
    "translation": "buồn cười vui nhộn",
    "emoji": "😆",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the funny!",
        "vi": "Bé hãy nhìn vào buồn cười vui nhộn này!"
      }
    ]
  },
  {
    "word": "friendly",
    "type": "Tính từ",
    "ipa": "/ˈfrendli/",
    "translation": "thân thiện",
    "emoji": "🤝",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the friendly!",
        "vi": "Bé hãy nhìn vào thân thiện này!"
      }
    ]
  },
  {
    "word": "brave",
    "type": "Tính từ",
    "ipa": "/breɪv/",
    "translation": "dũng cảm",
    "emoji": "🦁",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the brave!",
        "vi": "Bé hãy nhìn vào dũng cảm này!"
      }
    ]
  },
  {
    "word": "scared",
    "type": "Tính từ",
    "ipa": "/skeəd/",
    "translation": "sợ hãi",
    "emoji": "😱",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the scared!",
        "vi": "Bé hãy nhìn vào sợ hãi này!"
      }
    ]
  },
  {
    "word": "afraid",
    "type": "Tính từ",
    "ipa": "/əˈfreɪd/",
    "translation": "lo sợ",
    "emoji": "😱",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "I am not afraid of dogs.",
        "vi": "Tớ không sợ những chú chó."
      }
    ]
  },
  {
    "word": "rich",
    "type": "Tính từ",
    "ipa": "/rɪtʃ/",
    "translation": "giàu có",
    "emoji": "💰",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the rich!",
        "vi": "Bé hãy nhìn vào giàu có này!"
      }
    ]
  },
  {
    "word": "poor",
    "type": "Tính từ",
    "ipa": "/pɔː(r)/",
    "translation": "nghèo khó",
    "emoji": "🏚",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the poor!",
        "vi": "Bé hãy nhìn vào nghèo khó này!"
      }
    ]
  },
  {
    "word": "full",
    "type": "Tính từ",
    "ipa": "/fʊl/",
    "translation": "đầy ắp, no bụng",
    "emoji": "🍷",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the full!",
        "vi": "Bé hãy nhìn vào đầy ắp, no bụng này!"
      }
    ]
  },
  {
    "word": "empty",
    "type": "Tính từ",
    "ipa": "/ˈempti/",
    "translation": "trống rỗng",
    "emoji": "🍷",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the empty!",
        "vi": "Bé hãy nhìn vào trống rỗng này!"
      }
    ]
  },
  {
    "word": "correct",
    "type": "Tính từ",
    "ipa": "/kəˈrekt/",
    "translation": "chính xác đúng",
    "emoji": "✅",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the correct!",
        "vi": "Bé hãy nhìn vào chính xác đúng này!"
      }
    ]
  },
  {
    "word": "wrong",
    "type": "Tính từ",
    "ipa": "/rɒŋ/",
    "translation": "sai lệch",
    "emoji": "❌",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the wrong!",
        "vi": "Bé hãy nhìn vào sai lệch này!"
      }
    ]
  },
  {
    "word": "easy",
    "type": "Tính từ",
    "ipa": "/ˈiːzi/",
    "translation": "dễ dàng",
    "emoji": "🧩",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the easy!",
        "vi": "Bé hãy nhìn vào dễ dàng này!"
      }
    ]
  },
  {
    "word": "difficult",
    "type": "Tính từ",
    "ipa": "/ˈdɪfɪkəlt/",
    "translation": "khó khăn",
    "emoji": "🧩",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the difficult!",
        "vi": "Bé hãy nhìn vào khó khăn này!"
      }
    ]
  },
  {
    "word": "safe",
    "type": "Tính từ",
    "ipa": "/seɪf/",
    "translation": "an toàn",
    "emoji": "🛡️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the safe!",
        "vi": "Bé hãy nhìn vào an toàn này!"
      }
    ]
  },
  {
    "word": "dangerous",
    "type": "Tính từ",
    "ipa": "/ˈdeɪndʒərəs/",
    "translation": "nguy hiểm",
    "emoji": "⚠️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the dangerous!",
        "vi": "Bé hãy nhìn vào nguy hiểm này!"
      }
    ]
  },
  {
    "word": "sweet",
    "type": "Tính từ",
    "ipa": "/swiːt/",
    "translation": "ngọt ngào",
    "emoji": "🍬",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the sweet!",
        "vi": "Bé hãy nhìn vào ngọt ngào này!"
      }
    ]
  },
  {
    "word": "sour",
    "type": "Tính từ",
    "ipa": "/ˈsaʊə(r)/",
    "translation": "chua",
    "emoji": "🍋",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the sour!",
        "vi": "Bé hãy nhìn vào chua này!"
      }
    ]
  },
  {
    "word": "salty",
    "type": "Tính từ",
    "ipa": "/ˈsɔːlti/",
    "translation": "mặn",
    "emoji": "🧂",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the salty!",
        "vi": "Bé hãy nhìn vào mặn này!"
      }
    ]
  },
  {
    "word": "spicy",
    "type": "Tính từ",
    "ipa": "/ˈspaɪsi/",
    "translation": "cay nồng",
    "emoji": "🌶️",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the spicy!",
        "vi": "Bé hãy nhìn vào cay nồng này!"
      }
    ]
  },
  {
    "word": "cheap",
    "type": "Tính từ",
    "ipa": "/tʃiːp/",
    "translation": "giá rẻ",
    "emoji": "🪙",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the cheap!",
        "vi": "Bé hãy nhìn vào giá rẻ này!"
      }
    ]
  },
  {
    "word": "expensive",
    "type": "Tính từ",
    "ipa": "/ɪkˈspensɪv/",
    "translation": "đắt đỏ",
    "emoji": "💰",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the expensive!",
        "vi": "Bé hãy nhìn vào đắt đỏ này!"
      }
    ]
  },
  {
    "word": "early",
    "type": "Tính từ/Trạng từ",
    "ipa": "/ˈɜːli/",
    "translation": "sớm",
    "emoji": "⏰",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the early!",
        "vi": "Bé hãy nhìn vào sớm này!"
      }
    ]
  },
  {
    "word": "late",
    "type": "Tính từ/Trạng từ",
    "ipa": "/leɪt/",
    "translation": "muộn trễ",
    "emoji": "⏰",
    "usage": "Từ vựng từ điển mở rộng.",
    "examples": [
      {
        "en": "Look at the late!",
        "vi": "Bé hãy nhìn vào muộn trễ này!"
      }
    ]
  }
];

// Dữ liệu cho phần Lấy lại gốc Cơ Bản
const BASIC_LESSONS_DATA = {
  alphabet: [
    { letter: "A a", ipa: "/eɪ/", word: "Apple", wordIpa: "/ˈæpl/", translation: "Quả táo", emoji: "🍎" },
    { letter: "B b", ipa: "/biː/", word: "Bear", wordIpa: "/beə(r)/", translation: "Con gấu", emoji: "🐻" },
    { letter: "C c", ipa: "/siː/", word: "Cat", wordIpa: "/kæt/", translation: "Con mèo", emoji: "🐱" },
    { letter: "D d", ipa: "/diː/", word: "Dog", wordIpa: "/dɒɡ/", translation: "Con chó", emoji: "🐶" },
    { letter: "E e", ipa: "/iː/", word: "Elephant", wordIpa: "/ˈelɪfənt/", translation: "Con voi", emoji: "🐘" },
    { letter: "F f", ipa: "/ef/", word: "Fish", wordIpa: "/fɪʃ/", translation: "Con cá", emoji: "🐟" },
    { letter: "G g", ipa: "/dʒiː/", word: "Goat", wordIpa: "/ɡəʊt/", translation: "Con dê", emoji: "🐐" },
    { letter: "H h", ipa: "/eɪtʃ/", word: "Horse", wordIpa: "/hɔːs/", translation: "Con ngựa", emoji: "🐴" },
    { letter: "I i", ipa: "/aɪ/", word: "Ice cream", wordIpa: "/ˌaɪs ˈkriːm/", translation: "Cây kem", emoji: "🍦" },
    { letter: "J j", ipa: "/dʒeɪ/", word: "Juice", wordIpa: "/dʒuːs/", translation: "Nước ép", emoji: "🧃" },
    { letter: "K k", ipa: "/keɪ/", word: "Kite", wordIpa: "/kaɪt/", translation: "Cái diều", emoji: "🪁" },
    { letter: "L l", ipa: "/el/", word: "Lion", wordIpa: "/ˈlaɪən/", translation: "Con sư tử", emoji: "🦁" },
    { letter: "M m", ipa: "/em/", word: "Monkey", wordIpa: "/ˈmʌŋki/", translation: "Con khỉ", emoji: "🐒" },
    { letter: "N n", ipa: "/en/", word: "Nest", wordIpa: "/nest/", translation: "Cái tổ", emoji: "🪹" },
    { letter: "O o", ipa: "/əʊ/", word: "Orange", wordIpa: "/ˈɒrɪndʒ/", translation: "Quả cam", emoji: "🍊" },
    { letter: "P p", ipa: "/piː/", word: "Pig", wordIpa: "/pɪɡ/", translation: "Con lợn", emoji: "🐷" },
    { letter: "Q q", ipa: "/kjuː/", word: "Queen", wordIpa: "/kwiːn/", translation: "Nữ hoàng", emoji: "👸" },
    { letter: "R r", ipa: "/ɑː(r)/", word: "Rabbit", wordIpa: "/ˈræbɪt/", translation: "Con thỏ", emoji: "🐰" },
    { letter: "S s", ipa: "/es/", word: "Sun", wordIpa: "/sʌn/", translation: "Mặt trời", emoji: "☀️" },
    { letter: "T t", ipa: "/tiː/", word: "Tiger", wordIpa: "/ˈtaɪɡə(r)/", translation: "Con hổ", emoji: "🐯" },
    { letter: "U u", ipa: "/juː/", word: "Umbrella", wordIpa: "/ʌmˈbrelə/", translation: "Cái ô", emoji: "☔" },
    { letter: "V v", ipa: "/viː/", word: "Van", wordIpa: "/væn/", translation: "Xe tải nhỏ", emoji: "🚐" },
    { letter: "W w", ipa: "/ˈdʌbljuː/", word: "Water", wordIpa: "/ˈwɔːtə(r)/", translation: "Nước", emoji: "💧" },
    { letter: "X x", ipa: "/eks/", word: "X-ray", wordIpa: "/ˈeks reɪ/", translation: "Tia X", emoji: "🩻" },
    { letter: "Y y", ipa: "/waɪ/", word: "Yo-yo", wordIpa: "/ˈjəʊ jəʊ/", translation: "Đồ chơi Yo-yo", emoji: "🪀" },
    { letter: "Z z", ipa: "/zed/ (UK) /ziː/ (US)", word: "Zebra", wordIpa: "/ˈzebrə/", translation: "Con ngựa vằn", emoji: "🦓" }
  ],
  ipa: {
    vowels: [
      { sound: "/iː/", word: "see", wordIpa: "/siː/", translation: "nhìn", emoji: "👀" },
      { sound: "/ɪ/", word: "sit", wordIpa: "/sɪt/", translation: "ngồi", emoji: "🪑" },
      { sound: "/e/", word: "pen", wordIpa: "/pen/", translation: "cái bút", emoji: "🖊️" },
      { sound: "/æ/", word: "cat", wordIpa: "/kæt/", translation: "con mèo", emoji: "🐱" },
      { sound: "/ɑː/", word: "car", wordIpa: "/kɑː(r)/", translation: "ô tô", emoji: "🚗" },
      { sound: "/ɒ/", word: "hot", wordIpa: "/hɒt/", translation: "nóng", emoji: "🔥" },
      { sound: "/ɔː/", word: "door", wordIpa: "/dɔː(r)/", translation: "cửa", emoji: "🚪" },
      { sound: "/ʊ/", word: "book", wordIpa: "/bʊk/", translation: "quyển sách", emoji: "📚" },
      { sound: "/uː/", word: "shoe", wordIpa: "/ʃuː/", translation: "chiếc giày", emoji: "👞" },
      { sound: "/ʌ/", word: "cup", wordIpa: "/kʌp/", translation: "cái cốc", emoji: "☕" },
      { sound: "/ɜː/", word: "bird", wordIpa: "/bɜːd/", translation: "con chim", emoji: "🐦" },
      { sound: "/ə/", word: "teacher", wordIpa: "/ˈtiːtʃə(r)/", translation: "giáo viên", emoji: "👩‍🏫" }
    ],
    diphthongs: [
      { sound: "/eɪ/", word: "say", wordIpa: "/seɪ/", translation: "nói", emoji: "🗣️" },
      { sound: "/aɪ/", word: "my", wordIpa: "/maɪ/", translation: "của tôi", emoji: "🙋" },
      { sound: "/ɔɪ/", word: "boy", wordIpa: "/bɔɪ/", translation: "cậu bé", emoji: "👦" },
      { sound: "/aʊ/", word: "cow", wordIpa: "/kaʊ/", translation: "con bò", emoji: "🐄" },
      { sound: "/əʊ/", word: "go", wordIpa: "/ɡəʊ/", translation: "đi", emoji: "🚶" },
      { sound: "/ɪə/", word: "ear", wordIpa: "/ɪə(r)/", translation: "cái tai", emoji: "👂" },
      { sound: "/eə/", word: "hair", wordIpa: "/heə(r)/", translation: "mái tóc", emoji: "💇" },
      { sound: "/ʊə/", word: "tour", wordIpa: "/tʊə(r)/", translation: "chuyến du lịch", emoji: "🧳" }
    ],
    consonants: [
      { sound: "/p/", word: "pig", wordIpa: "/pɪɡ/", translation: "con lợn", emoji: "🐷" },
      { sound: "/b/", word: "bed", wordIpa: "/bed/", translation: "cái giường", emoji: "🛏️" },
      { sound: "/t/", word: "tea", wordIpa: "/tiː/", translation: "trà", emoji: "🍵" },
      { sound: "/d/", word: "dog", wordIpa: "/dɒɡ/", translation: "con chó", emoji: "🐶" },
      { sound: "/k/", word: "cat", wordIpa: "/kæt/", translation: "con mèo", emoji: "🐱" },
      { sound: "/ɡ/", word: "go", wordIpa: "/ɡəʊ/", translation: "đi", emoji: "🚶" },
      { sound: "/f/", word: "fish", wordIpa: "/fɪʃ/", translation: "con cá", emoji: "🐟" },
      { sound: "/v/", word: "van", wordIpa: "/væn/", translation: "xe tải", emoji: "🚐" },
      { sound: "/θ/", word: "think", wordIpa: "/θɪŋk/", translation: "suy nghĩ", emoji: "🤔" },
      { sound: "/ð/", word: "this", wordIpa: "/ðɪs/", translation: "cái này", emoji: "👉" },
      { sound: "/s/", word: "sun", wordIpa: "/sʌn/", translation: "mặt trời", emoji: "☀️" },
      { sound: "/z/", word: "zoo", wordIpa: "/zuː/", translation: "sở thú", emoji: "🦁" },
      { sound: "/ʃ/", word: "shoe", wordIpa: "/ʃuː/", translation: "chiếc giày", emoji: "👞" },
      { sound: "/ʒ/", word: "television", wordIpa: "/ˈtelɪvɪʒn/", translation: "ti-vi", emoji: "📺" },
      { sound: "/h/", word: "hat", wordIpa: "/hæt/", translation: "cái mũ", emoji: "👒" },
      { sound: "/m/", word: "mouse", wordIpa: "/maʊs/", translation: "con chuột", emoji: "🐭" },
      { sound: "/n/", word: "no", wordIpa: "/nəʊ/", translation: "không", emoji: "❌" },
      { sound: "/ŋ/", word: "sing", wordIpa: "/sɪŋ/", translation: "hát", emoji: "🎤" },
      { sound: "/l/", word: "leg", wordIpa: "/leɡ/", translation: "cái chân", emoji: "🦵" },
      { sound: "/r/", word: "red", wordIpa: "/red/", translation: "màu đỏ", emoji: "🔴" },
      { sound: "/j/", word: "yes", wordIpa: "/jes/", translation: "có", emoji: "✅" },
      { sound: "/w/", word: "water", wordIpa: "/ˈwɔːtə(r)/", translation: "nước", emoji: "💧" },
      { sound: "/tʃ/", word: "cheese", wordIpa: "/tʃiːz/", translation: "phô mai", emoji: "🧀" },
      { sound: "/dʒ/", word: "juice", wordIpa: "/dʒuːs/", translation: "nước ép", emoji: "🧃" }
    ]
  },
  phonics: [
    { rule: "A - /æ/", word: "cat", wordIpa: "/kæt/", example: "C - A - T = Cat", emoji: "🐱" },
    { rule: "E - /e/", word: "bed", wordIpa: "/bed/", example: "B - E - D = Bed", emoji: "🛏️" },
    { rule: "I - /ɪ/", word: "pig", wordIpa: "/pɪɡ/", example: "P - I - G = Pig", emoji: "🐷" },
    { rule: "O - /ɒ/", word: "dog", wordIpa: "/dɒɡ/", example: "D - O - G = Dog", emoji: "🐶" },
    { rule: "U - /ʌ/", word: "sun", wordIpa: "/sʌn/", example: "S - U - N = Sun", emoji: "☀️" },
    { rule: "EE - /iː/", word: "bee", wordIpa: "/biː/", example: "B - EE = Bee", emoji: "🐝" },
    { rule: "OO - /uː/", word: "moon", wordIpa: "/muːn/", example: "M - OO - N = Moon", emoji: "🌙" },
    { rule: "AI - /eɪ/", word: "rain", wordIpa: "/reɪn/", example: "R - AI - N = Rain", emoji: "🌧️" },
    { rule: "SH - /ʃ/", word: "ship", wordIpa: "/ʃɪp/", example: "SH - I - P = Ship", emoji: "🚢" },
    { rule: "CH - /tʃ/", word: "cheese", wordIpa: "/tʃiːz/", example: "CH - EE - SE = Cheese", emoji: "🧀" },
    { rule: "TH - /θ/", word: "three", wordIpa: "/θriː/", example: "TH - R - EE = Three", emoji: "3️⃣" },
    { rule: "Vần -AT", word: "hat", wordIpa: "/hæt/", example: "C-AT, H-AT, B-AT", emoji: "🧢" },
    { rule: "Vần -AN", word: "man", wordIpa: "/mæn/", example: "M-AN, P-AN, V-AN", emoji: "👨" },
    { rule: "Vần -IG", word: "big", wordIpa: "/bɪɡ/", example: "B-IG, D-IG, P-IG", emoji: "🐷" },
    { rule: "Vần -OG", word: "frog", wordIpa: "/frɒɡ/", example: "D-OG, L-OG, FR-OG", emoji: "🐸" },
    { rule: "Vần -UG", word: "bug", wordIpa: "/bʌɡ/", example: "B-UG, H-UG, M-UG", emoji: "🐛" }
  ],
  numbers: [
    { num: 1, word: "one", ipa: "/wʌn/", translation: "một" },
    { num: 2, word: "two", ipa: "/tuː/", translation: "hai" },
    { num: 3, word: "three", ipa: "/θriː/", translation: "ba" },
    { num: 4, word: "four", ipa: "/fɔː(r)/", translation: "bốn" },
    { num: 5, word: "five", ipa: "/faɪv/", translation: "năm" },
    { num: 6, word: "six", ipa: "/sɪks/", translation: "sáu" },
    { num: 7, word: "seven", ipa: "/ˈsevn/", translation: "bảy" },
    { num: 8, word: "eight", ipa: "/eɪt/", translation: "tám" },
    { num: 9, word: "nine", ipa: "/naɪn/", translation: "chín" },
    { num: 10, word: "ten", ipa: "/ten/", translation: "mười" },
    { num: 11, word: "eleven", ipa: "/ɪˈlevn/", translation: "mười một" },
    { num: 12, word: "twelve", ipa: "/twelv/", translation: "mười hai" },
    { num: 13, word: "thirteen", ipa: "/ˌθɜːˈtiːn/", translation: "mười ba" },
    { num: 14, word: "fourteen", ipa: "/ˌfɔːˈtiːn/", translation: "mười bốn" },
    { num: 15, word: "fifteen", ipa: "/ˌfɪfˈtiːn/", translation: "mười lăm" },
    { num: 16, word: "sixteen", ipa: "/ˌsɪksˈtiːn/", translation: "mười sáu" },
    { num: 17, word: "seventeen", ipa: "/ˌsevnˈtiːn/", translation: "mười bảy" },
    { num: 18, word: "eighteen", ipa: "/ˌeɪˈtiːn/", translation: "mười tám" },
    { num: 19, word: "nineteen", ipa: "/ˌnaɪnˈtiːn/", translation: "mười chín" },
    { num: 20, word: "twenty", ipa: "/ˈtwenti/", translation: "hai mươi" },
    { num: 21, word: "twenty-one", ipa: "/ˌtwenti ˈwʌn/", translation: "hai mươi mốt" },
    { num: 22, word: "twenty-two", ipa: "/ˌtwenti ˈtuː/", translation: "hai mươi hai" },
    { num: 23, word: "twenty-three", ipa: "/ˌtwenti ˈθriː/", translation: "hai mươi ba" },
    { num: 24, word: "twenty-four", ipa: "/ˌtwenti ˈfɔː/", translation: "hai mươi bốn" },
    { num: 25, word: "twenty-five", ipa: "/ˌtwenti ˈfaɪv/", translation: "hai mươi lăm" },
    { num: 26, word: "twenty-six", ipa: "/ˌtwenti ˈsɪks/", translation: "hai mươi sáu" },
    { num: 27, word: "twenty-seven", ipa: "/ˌtwenti ˈsevn/", translation: "hai mươi bảy" },
    { num: 28, word: "twenty-eight", ipa: "/ˌtwenti ˈeɪt/", translation: "hai mươi tám" },
    { num: 29, word: "twenty-nine", ipa: "/ˌtwenti ˈnaɪn/", translation: "hai mươi chín" },
    { num: 30, word: "thirty", ipa: "/ˈθɜːti/", translation: "ba mươi" },
    { num: 31, word: "thirty-one", ipa: "/ˌθɜːti ˈwʌn/", translation: "ba mươi mốt" },
    { num: 32, word: "thirty-two", ipa: "/ˌθɜːti ˈtuː/", translation: "ba mươi hai" },
    { num: 33, word: "thirty-three", ipa: "/ˌθɜːti ˈθriː/", translation: "ba mươi ba" },
    { num: 34, word: "thirty-four", ipa: "/ˌθɜːti ˈfɔː/", translation: "ba mươi bốn" },
    { num: 35, word: "thirty-five", ipa: "/ˌθɜːti ˈfaɪv/", translation: "ba mươi lăm" },
    { num: 36, word: "thirty-six", ipa: "/ˌθɜːti ˈsɪks/", translation: "ba mươi sáu" },
    { num: 37, word: "thirty-seven", ipa: "/ˌθɜːti ˈsevn/", translation: "ba mươi bảy" },
    { num: 38, word: "thirty-eight", ipa: "/ˌθɜːti ˈeɪt/", translation: "ba mươi tám" },
    { num: 39, word: "thirty-nine", ipa: "/ˌθɜːti ˈnaɪn/", translation: "ba mươi chín" },
    { num: 40, word: "forty", ipa: "/ˈfɔːti/", translation: "bốn mươi" },
    { num: 41, word: "forty-one", ipa: "/ˌfɔːti ˈwʌn/", translation: "bốn mươi mốt" },
    { num: 42, word: "forty-two", ipa: "/ˌfɔːti ˈtuː/", translation: "bốn mươi hai" },
    { num: 43, word: "forty-three", ipa: "/ˌfɔːti ˈθriː/", translation: "bốn mươi ba" },
    { num: 44, word: "forty-four", ipa: "/ˌfɔːti ˈfɔː/", translation: "bốn mươi bốn" },
    { num: 45, word: "forty-five", ipa: "/ˌfɔːti ˈfaɪv/", translation: "bốn mươi lăm" },
    { num: 46, word: "forty-six", ipa: "/ˌfɔːti ˈsɪks/", translation: "bốn mươi sáu" },
    { num: 47, word: "forty-seven", ipa: "/ˌfɔːti ˈsevn/", translation: "bốn mươi bảy" },
    { num: 48, word: "forty-eight", ipa: "/ˌfɔːti ˈeɪt/", translation: "bốn mươi tám" },
    { num: 49, word: "forty-nine", ipa: "/ˌfɔːti ˈnaɪn/", translation: "bốn mươi chín" },
    { num: 50, word: "fifty", ipa: "/ˈfɪfti/", translation: "năm mươi" }
  ],
  starter: [
    { word: "Hello", ipa: "/həˈləʊ/", translation: "Xin chào", emoji: "👋" },
    { word: "Hi", ipa: "/haɪ/", translation: "Chào", emoji: "🙋" },
    { word: "Good morning", ipa: "/ɡʊd ˈmɔːnɪŋ/", translation: "Chào buổi sáng", emoji: "🌅" },
    { word: "Good night", ipa: "/ɡʊd naɪt/", translation: "Chúc ngủ ngon", emoji: "🌙" },
    { word: "Thank you", ipa: "/ˈθæŋk juː/", translation: "Cảm ơn", emoji: "🙏" },
    { word: "Sorry", ipa: "/ˈsɒri/", translation: "Xin lỗi", emoji: "🥺" },
    { word: "Yes", ipa: "/jes/", translation: "Đúng / Có", emoji: "✅" },
    { word: "No", ipa: "/nəʊ/", translation: "Sai / Không", emoji: "❌" },
    { word: "Red", ipa: "/red/", translation: "Màu đỏ", emoji: "🔴" },
    { word: "Blue", ipa: "/bluː/", translation: "Màu xanh dương", emoji: "🔵" },
    { word: "One", ipa: "/wʌn/", translation: "Số 1", emoji: "1️⃣" },
    { word: "Two", ipa: "/tuː/", translation: "Số 2", emoji: "2️⃣" },
    { word: "Three", ipa: "/θriː/", translation: "Số 3", emoji: "3️⃣" },
    { word: "Cat", ipa: "/kæt/", translation: "Con mèo", emoji: "🐱" },
    { word: "Dog", ipa: "/dɒɡ/", translation: "Con chó", emoji: "🐶" },
    { word: "Four", ipa: "/fɔːr/", translation: "Số 4", emoji: "4️⃣" },
    { word: "Five", ipa: "/faɪv/", translation: "Số 5", emoji: "5️⃣" },
    { word: "Six", ipa: "/sɪks/", translation: "Số 6", emoji: "6️⃣" },
    { word: "Seven", ipa: "/ˈsev.ən/", translation: "Số 7", emoji: "7️⃣" },
    { word: "Eight", ipa: "/eɪt/", translation: "Số 8", emoji: "8️⃣" },
    { word: "Nine", ipa: "/naɪn/", translation: "Số 9", emoji: "9️⃣" },
    { word: "Ten", ipa: "/ten/", translation: "Số 10", emoji: "🔟" },
    { word: "Green", ipa: "/ɡriːn/", translation: "Màu xanh lá", emoji: "🟢" },
    { word: "Yellow", ipa: "/ˈjel.əʊ/", translation: "Màu vàng", emoji: "🟡" },
    { word: "Orange", ipa: "/ˈɒr.ɪndʒ/", translation: "Màu cam", emoji: "🟠" },
    { word: "Purple", ipa: "/ˈpɜː.pəl/", translation: "Màu tím", emoji: "🟣" },
    { word: "Pink", ipa: "/pɪŋk/", translation: "Màu hồng", emoji: "🌸" },
    { word: "Black", ipa: "/blæk/", translation: "Màu đen", emoji: "⚫" },
    { word: "White", ipa: "/waɪt/", translation: "Màu trắng", emoji: "⚪" },
    { word: "Brown", ipa: "/braʊn/", translation: "Màu nâu", emoji: "🟤" },
    { word: "Bird", ipa: "/bɜːd/", translation: "Con chim", emoji: "🐦" },
    { word: "Fish", ipa: "/fɪʃ/", translation: "Con cá", emoji: "🐟" },
    { word: "Mouse", ipa: "/maʊs/", translation: "Con chuột", emoji: "🐭" },
    { word: "Horse", ipa: "/hɔːs/", translation: "Con ngựa", emoji: "🐴" },
    { word: "Cow", ipa: "/kaʊ/", translation: "Con bò", emoji: "🐄" },
    { word: "Pig", ipa: "/pɪɡ/", translation: "Con lợn", emoji: "🐷" },
    { word: "Sheep", ipa: "/ʃiːp/", translation: "Con cừu", emoji: "🐑" },
    { word: "Duck", ipa: "/dʌk/", translation: "Con vịt", emoji: "🦆" },
    { word: "Lion", ipa: "/ˈlaɪ.ən/", translation: "Con sư tử", emoji: "🦁" },
    { word: "Tiger", ipa: "/ˈtaɪ.ɡər/", translation: "Con hổ", emoji: "🐯" },
    { word: "Elephant", ipa: "/ˈel.ɪ.fənt/", translation: "Con voi", emoji: "🐘" },
    { word: "Monkey", ipa: "/ˈmʌŋ.ki/", translation: "Con khỉ", emoji: "🐒" },
    { word: "Bear", ipa: "/beər/", translation: "Con gấu", emoji: "🐻" },
    { word: "Rabbit", ipa: "/ˈræb.ɪt/", translation: "Con thỏ", emoji: "🐰" },
    { word: "Turtle", ipa: "/ˈtɜː.təl/", translation: "Con rùa", emoji: "🐢" },
    { word: "Snake", ipa: "/sneɪk/", translation: "Con rắn", emoji: "🐍" },
    { word: "Father", ipa: "/ˈfɑː.ðər/", translation: "Bố", emoji: "👨" },
    { word: "Mother", ipa: "/ˈmʌð.ər/", translation: "Mẹ", emoji: "👩" },
    { word: "Brother", ipa: "/ˈbrʌð.ər/", translation: "Anh/Em trai", emoji: "👦" },
    { word: "Sister", ipa: "/ˈsɪs.tər/", translation: "Chị/Em gái", emoji: "👧" },
    { word: "Baby", ipa: "/ˈbeɪ.bi/", translation: "Em bé", emoji: "👶" },
    { word: "Grandfather", ipa: "/ˈɡræn.fɑː.ðər/", translation: "Ông", emoji: "👴" },
    { word: "Grandmother", ipa: "/ˈɡræn.mʌð.ər/", translation: "Bà", emoji: "👵" },
    { word: "Head", ipa: "/hed/", translation: "Cái đầu", emoji: "👤" },
    { word: "Hair", ipa: "/heər/", translation: "Tóc", emoji: "💇" },
    { word: "Eye", ipa: "/aɪ/", translation: "Con mắt", emoji: "👁️" },
    { word: "Ear", ipa: "/ɪər/", translation: "Cái tai", emoji: "👂" },
    { word: "Nose", ipa: "/nəʊz/", translation: "Cái mũi", emoji: "👃" },
    { word: "Mouth", ipa: "/maʊθ/", translation: "Cái miệng", emoji: "👄" },
    { word: "Hand", ipa: "/hænd/", translation: "Bàn tay", emoji: "🖐️" },
    { word: "Arm", ipa: "/ɑːm/", translation: "Cánh tay", emoji: "💪" },
    { word: "Leg", ipa: "/leɡ/", translation: "Cái chân", emoji: "🦵" },
    { word: "Foot", ipa: "/fʊt/", translation: "Bàn chân", emoji: "🦶" },
    { word: "Water", ipa: "/ˈwɔː.tər/", translation: "Nước", emoji: "💧" },
    { word: "Milk", ipa: "/mɪlk/", translation: "Sữa", emoji: "🥛" },
    { word: "Juice", ipa: "/dʒuːs/", translation: "Nước ép", emoji: "🧃" },
    { word: "Bread", ipa: "/bred/", translation: "Bánh mì", emoji: "🍞" },
    { word: "Rice", ipa: "/raɪs/", translation: "Cơm", emoji: "🍚" },
    { word: "Meat", ipa: "/miːt/", translation: "Thịt", emoji: "🥩" },
    { word: "Egg", ipa: "/eɡ/", translation: "Quả trứng", emoji: "🥚" },
    { word: "Apple", ipa: "/ˈæp.əl/", translation: "Quả táo", emoji: "🍎" },
    { word: "Banana", ipa: "/bəˈnɑː.nə/", translation: "Quả chuối", emoji: "🍌" },
    { word: "Grapes", ipa: "/ɡreɪps/", translation: "Quả nho", emoji: "🍇" },
    { word: "Shirt", ipa: "/ʃɜːt/", translation: "Áo sơ mi", emoji: "👕" },
    { word: "Pants", ipa: "/pænts/", translation: "Quần dài", emoji: "👖" },
    { word: "Dress", ipa: "/dres/", translation: "Cái váy", emoji: "👗" },
    { word: "Skirt", ipa: "/skɜːt/", translation: "Chân váy", emoji: "🥻" },
    { word: "Shoe", ipa: "/ʃuː/", translation: "Chiếc giày", emoji: "👞" },
    { word: "Hat", ipa: "/hæt/", translation: "Cái mũ", emoji: "🧢" },
    { word: "Sun", ipa: "/sʌn/", translation: "Mặt trời", emoji: "☀️" },
    { word: "Moon", ipa: "/muːn/", translation: "Mặt trăng", emoji: "🌙" },
    { word: "Star", ipa: "/stɑːr/", translation: "Ngôi sao", emoji: "⭐" },
    { word: "Sky", ipa: "/skaɪ/", translation: "Bầu trời", emoji: "🌌" },
    { word: "Cloud", ipa: "/klaʊd/", translation: "Đám mây", emoji: "☁️" },
    { word: "Rain", ipa: "/reɪn/", translation: "Cơn mưa", emoji: "🌧️" },
    { word: "Tree", ipa: "/triː/", translation: "Cái cây", emoji: "🌳" },
    { word: "Flower", ipa: "/ˈflaʊ.ər/", translation: "Bông hoa", emoji: "🌸" },
    { word: "Grass", ipa: "/ɡrɑːs/", translation: "Bãi cỏ", emoji: "🌿" },
    { word: "Book", ipa: "/bʊk/", translation: "Quyển sách", emoji: "📚" },
    { word: "Pen", ipa: "/pen/", translation: "Cái bút", emoji: "🖊️" },
    { word: "Pencil", ipa: "/ˈpen.səl/", translation: "Bút chì", emoji: "✏️" },
    { word: "Eraser", ipa: "/ɪˈreɪ.zər/", translation: "Cục tẩy", emoji: "🧽" },
    { word: "Ruler", ipa: "/ˈruː.lər/", translation: "Cái thước", emoji: "📏" },
    { word: "Bag", ipa: "/bæɡ/", translation: "Cái túi", emoji: "🎒" },
    { word: "Desk", ipa: "/desk/", translation: "Cái bàn", emoji: "🪑" },
    { word: "Chair", ipa: "/tʃeər/", translation: "Cái ghế", emoji: "🪑" },
    { word: "Car", ipa: "/kɑːr/", translation: "Ô tô", emoji: "🚗" },
    { word: "Bus", ipa: "/bʌs/", translation: "Xe buýt", emoji: "🚌" },
    { word: "Train", ipa: "/treɪn/", translation: "Tàu hỏa", emoji: "🚆" },
    { word: "Plane", ipa: "/pleɪn/", translation: "Máy bay", emoji: "✈️" }
  ]
};
// ==================== LỘ TRÌNH HỌC TẬP (LEARNING ROADMAP) ====================
// 4 Giai đoạn: Vỡ lòng → Khám phá → Xây dựng → Chinh phục
// Mỗi bài có: id, title, type, icon, description, wordPool (nếu là quiz)

const LEARNING_ROADMAP = [
  // ===== GIAI ĐOẠN 0: VỠ LÒNG (Mẫu giáo - Lớp 1) =====
  {
    id: 'stage_0',
    title: '🌱 Vỡ Lòng',
    subtitle: 'Bảng chữ cái & Phát âm cơ bản',
    color: '#56ab2f',
    lessons: [
      { id: '0.1', title: 'Bảng chữ cái A-Z', type: 'basic', basicType: 'alphabet', icon: '🔤', desc: '26 chữ cái tiếng Anh' },
      { id: '0.2', title: 'Nguyên âm A E I O U', type: 'basic', basicType: 'ipa', icon: '🗣️', desc: '5 nguyên âm cơ bản' },
      { id: '0.3', title: 'Ghép vần Phonics', type: 'basic', basicType: 'phonics', icon: '🧩', desc: 'Quy tắc ghép vần' },
      { id: '0.4', title: 'Số đếm 1-50', type: 'basic', basicType: 'numbers', icon: '🔢', desc: 'Đếm từ 1 đến 50' },
      { id: '0.5', title: 'Từ vỡ lòng', type: 'basic', basicType: 'starter', icon: '🌱', desc: 'Những từ đầu tiên' },
      { id: '0.6', title: '⭐ Quiz Vỡ Lòng', type: 'stage_quiz', icon: '🏆', desc: 'Kiểm tra giai đoạn',
        wordPool: [
          { word: 'one', translation: 'số một', emoji: '1️⃣' },
          { word: 'two', translation: 'số hai', emoji: '2️⃣' },
          { word: 'three', translation: 'số ba', emoji: '3️⃣' },
          { word: 'cat', translation: 'con mèo', emoji: '🐱' },
          { word: 'dog', translation: 'con chó', emoji: '🐶' },
          { word: 'apple', translation: 'quả táo', emoji: '🍎' },
          { word: 'red', translation: 'màu đỏ', emoji: '🔴' },
          { word: 'sun', translation: 'mặt trời', emoji: '☀️' }
        ]
      }
    ]
  },

  // ===== GIAI ĐOẠN 1: KHÁM PHÁ (Lớp 1-2) =====
  {
    id: 'stage_1',
    title: '🌿 Khám Phá',
    subtitle: 'Từ vựng đơn giản theo chủ đề',
    color: '#ff9800',
    lessons: [
      { id: '1.1a', title: 'Học: Con vật', type: 'basic', basicType: 'vocab', vocabKey: 'animals', icon: '🐱', desc: '30 con vật với phiên âm' },
      { id: '1.1b', title: 'Test: Con vật', type: 'vocab_quiz', vocabKey: 'animals', quizCount: 5, icon: '✅', desc: 'Kiểm tra 5 từ ngẫu nhiên' },
      { id: '1.2a', title: 'Học: Trái cây', type: 'basic', basicType: 'vocab', vocabKey: 'fruits', icon: '🍎', desc: '20 loại trái cây' },
      { id: '1.2b', title: 'Test: Trái cây', type: 'vocab_quiz', vocabKey: 'fruits', quizCount: 5, icon: '✅', desc: 'Kiểm tra 5 từ ngẫu nhiên' },
      { id: '1.3a', title: 'Học: Sắc màu', type: 'basic', basicType: 'vocab', vocabKey: 'colors', icon: '🌈', desc: '14 màu sắc' },
      { id: '1.3b', title: 'Test: Sắc màu', type: 'vocab_quiz', vocabKey: 'colors', quizCount: 5, icon: '✅', desc: 'Kiểm tra 5 từ ngẫu nhiên' },
      { id: '1.4a', title: 'Học: Gia đình', type: 'basic', basicType: 'vocab', vocabKey: 'family', icon: '👨‍👩‍👧‍👦', desc: '20 từ về gia đình' },
      { id: '1.4b', title: 'Test: Gia đình', type: 'vocab_quiz', vocabKey: 'family', quizCount: 5, icon: '✅', desc: 'Kiểm tra 5 từ ngẫu nhiên' },
      { id: '1.5a', title: 'Học: Cơ thể', type: 'basic', basicType: 'vocab', vocabKey: 'body', icon: '🧒', desc: '20 bộ phận cơ thể' },
      { id: '1.5b', title: 'Test: Cơ thể', type: 'vocab_quiz', vocabKey: 'body', quizCount: 5, icon: '✅', desc: 'Kiểm tra 5 từ ngẫu nhiên' },
      { id: '1.6a', title: 'Học: Đồ ăn', type: 'basic', basicType: 'vocab', vocabKey: 'food', icon: '🍚', desc: '20 từ đồ ăn thức uống' },
      { id: '1.6b', title: 'Test: Đồ ăn', type: 'vocab_quiz', vocabKey: 'food', quizCount: 5, icon: '✅', desc: 'Kiểm tra 5 từ ngẫu nhiên' },
      { id: '1.7a', title: 'Học: Đồ dùng học tập', type: 'basic', basicType: 'vocab', vocabKey: 'school', icon: '📚', desc: '20 đồ dùng trường học' },
      { id: '1.7b', title: 'Test: Đồ dùng học tập', type: 'vocab_quiz', vocabKey: 'school', quizCount: 5, icon: '✅', desc: 'Kiểm tra 5 từ ngẫu nhiên' },
      { id: '1.8', title: '⭐ Quiz Khám Phá', type: 'stage_quiz_dynamic', stageVocabKeys: ['animals','fruits','colors','family','body','food','school'], quizCount: 10, icon: '🏆', desc: 'Kiểm tra tổng hợp giai đoạn 1' }
    ]
  },

  // ===== GIAI ĐOẠN 2: XÂY DỰNG (Lớp 2-3) =====
  {
    id: 'stage_2',
    title: '🌳 Xây Dựng',
    subtitle: 'Mở rộng từ vựng & câu đơn giản',
    color: '#e91e63',
    lessons: [
      { id: '2.1a', title: 'Học: ĐV hoang dã', type: 'basic', basicType: 'vocab', vocabKey: 'wild_animals', icon: '🦁', desc: '25 động vật hoang dã' },
      { id: '2.1b', title: 'Test: ĐV hoang dã', type: 'vocab_quiz', vocabKey: 'wild_animals', quizCount: 5, icon: '✅', desc: 'Kiểm tra 5 từ ngẫu nhiên' },
      { id: '2.2a', title: 'Học: Quần áo', type: 'basic', basicType: 'vocab', vocabKey: 'clothes', icon: '👕', desc: '20 từ quần áo' },
      { id: '2.2b', title: 'Test: Quần áo', type: 'vocab_quiz', vocabKey: 'clothes', quizCount: 5, icon: '✅', desc: 'Kiểm tra 5 từ ngẫu nhiên' },
      { id: '2.3a', title: 'Học: Phương tiện', type: 'basic', basicType: 'vocab', vocabKey: 'transport', icon: '🚗', desc: '20 phương tiện giao thông' },
      { id: '2.3b', title: 'Test: Phương tiện', type: 'vocab_quiz', vocabKey: 'transport', quizCount: 5, icon: '✅', desc: 'Kiểm tra 5 từ ngẫu nhiên' },
      { id: '2.4a', title: 'Học: Thiên nhiên', type: 'basic', basicType: 'vocab', vocabKey: 'nature', icon: '🌳', desc: '20 từ thiên nhiên' },
      { id: '2.4b', title: 'Test: Thiên nhiên', type: 'vocab_quiz', vocabKey: 'nature', quizCount: 5, icon: '✅', desc: 'Kiểm tra 5 từ ngẫu nhiên' },
      { id: '2.5a', title: 'Học: Nhà cửa', type: 'basic', basicType: 'vocab', vocabKey: 'house', icon: '🏠', desc: '20 từ về nhà cửa' },
      { id: '2.5b', title: 'Test: Nhà cửa', type: 'vocab_quiz', vocabKey: 'house', quizCount: 5, icon: '✅', desc: 'Kiểm tra 5 từ ngẫu nhiên' },
      { id: '2.6', title: '⭐ Quiz Xây Dựng', type: 'stage_quiz_dynamic', stageVocabKeys: ['wild_animals','clothes','transport','nature','house'], quizCount: 10, icon: '🏆', desc: 'Kiểm tra tổng hợp giai đoạn 2' }
    ]
  },

  // ===== GIAI ĐOẠN 3: CHINH PHỤC (Lớp 3-4 SGK) =====
  {
    id: 'stage_3',
    title: '🏆 Chinh Phục',
    subtitle: 'Nội dung Sách Giáo Khoa Lớp 4',
    color: '#9c27b0',
    lessons: [
      { id: '3.1', title: 'Unit 1: My friends', type: 'unit', unitId: 1, icon: '🌍', desc: 'Bạn bè và các quốc gia' },
      { id: '3.2', title: 'Unit 2: Time & routines', type: 'unit', unitId: 2, icon: '⏰', desc: 'Thời gian hàng ngày' },
      { id: '3.3', title: 'Unit 3: My week', type: 'unit', unitId: 3, icon: '📅', desc: 'Các thứ trong tuần' },
      { id: '3.4', title: 'Unit 4: Birthday party', type: 'unit', unitId: 4, icon: '🎂', desc: 'Sinh nhật và các tháng' },
      { id: '3.5', title: 'Unit 5: Things we can do', type: 'unit', unitId: 5, icon: '💪', desc: 'Khả năng' },
      { id: '3.6', title: 'Unit 6: School facilities', type: 'unit', unitId: 6, icon: '🏫', desc: 'Trường học' },
      { id: '3.7', title: 'Unit 7: Timetables', type: 'unit', unitId: 7, icon: '📋', desc: 'Thời khóa biểu' },
      { id: '3.8', title: 'Unit 8: Favourite subjects', type: 'unit', unitId: 8, icon: '📐', desc: 'Môn học yêu thích' },
      { id: '3.9', title: 'Unit 9: Sports day', type: 'unit', unitId: 9, icon: '⚽', desc: 'Thể thao' },
      { id: '3.10', title: 'Unit 10: Summer holidays', type: 'unit', unitId: 10, icon: '🏖️', desc: 'Kỳ nghỉ hè' },
      { id: '3.11', title: 'Unit 11: My home', type: 'unit', unitId: 11, icon: '🏠', desc: 'Nơi ở' },
      { id: '3.12', title: 'Unit 12: Jobs', type: 'unit', unitId: 12, icon: '👩‍⚕️', desc: 'Nghề nghiệp' },
      { id: '3.13', title: 'Unit 13: Appearance', type: 'unit', unitId: 13, icon: '🧒', desc: 'Ngoại hình' },
      { id: '3.14', title: 'Unit 14: Daily activities', type: 'unit', unitId: 14, icon: '🏃', desc: 'Hoạt động hàng ngày' },
      { id: '3.15', title: 'Unit 15: Weekends', type: 'unit', unitId: 15, icon: '🎬', desc: 'Cuối tuần gia đình' },
      { id: '3.16', title: 'Unit 16: Weather', type: 'unit', unitId: 16, icon: '⛅', desc: 'Thời tiết' },
      { id: '3.17', title: 'Unit 17: In the city', type: 'unit', unitId: 17, icon: '🗺️', desc: 'Chỉ đường' },
      { id: '3.18', title: 'Unit 18: Shopping', type: 'unit', unitId: 18, icon: '🛍️', desc: 'Mua sắm' },
      { id: '3.19', title: 'Unit 19: Animal world', type: 'unit', unitId: 19, icon: '🦒', desc: 'Thế giới động vật' },
      { id: '3.20', title: 'Unit 20: Summer camp', type: 'unit', unitId: 20, icon: '🏕️', desc: 'Trại hè' }
    ]
  }
];

// ==================== DỮ LIỆU MINI GAME THEO CẤP ĐỘ ====================
// Từ vựng được chọn lọc theo độ khó, ưu tiên từ cụ thể, trực quan, có emoji
// Dùng cho trẻ mất gốc tiếng Anh cần học từ đầu

const MINI_GAME_POOLS = {
  // Level 1: Từ đơn giản nhất - Động vật quen thuộc & Trái cây phổ biến (chỉ 2 lựa chọn)
  level_1: [
    // Động vật gần gũi
    { word: "cat", translation: "con mèo", emoji: "🐱", theme: "animal" },
    { word: "dog", translation: "con chó", emoji: "🐶", theme: "animal" },
    { word: "fish", translation: "con cá", emoji: "🐟", theme: "animal" },
    { word: "bird", translation: "con chim", emoji: "🐦", theme: "animal" },
    { word: "pig", translation: "con heo", emoji: "🐷", theme: "animal" },
    { word: "cow", translation: "con bò", emoji: "🐮", theme: "animal" },
    { word: "duck", translation: "con vịt", emoji: "🦆", theme: "animal" },
    { word: "hen", translation: "con gà mái", emoji: "🐔", theme: "animal" },
    { word: "bee", translation: "con ong", emoji: "🐝", theme: "animal" },
    { word: "ant", translation: "con kiến", emoji: "🐜", theme: "animal" },
    { word: "frog", translation: "con ếch", emoji: "🐸", theme: "animal" },
    { word: "mouse", translation: "con chuột", emoji: "🐭", theme: "animal" },
    // Trái cây quen thuộc
    { word: "apple", translation: "quả táo", emoji: "🍎", theme: "fruit" },
    { word: "banana", translation: "quả chuối", emoji: "🍌", theme: "fruit" },
    { word: "orange", translation: "quả cam", emoji: "🍊", theme: "fruit" },
    { word: "grape", translation: "quả nho", emoji: "🍇", theme: "fruit" },
    { word: "mango", translation: "quả xoài", emoji: "🥭", theme: "fruit" },
    { word: "lemon", translation: "quả chanh", emoji: "🍋", theme: "fruit" },
    // Số đếm đơn giản
    { word: "one", translation: "số một", emoji: "1️⃣", theme: "number" },
    { word: "two", translation: "số hai", emoji: "2️⃣", theme: "number" },
    { word: "three", translation: "số ba", emoji: "3️⃣", theme: "number" },
    { word: "four", translation: "số bốn", emoji: "4️⃣", theme: "number" },
    { word: "five", translation: "số năm", emoji: "5️⃣", theme: "number" },
  ],

  // Level 2: Mở rộng thêm - Màu sắc, Đồ ăn, Cơ thể, Gia đình (3 lựa chọn)
  level_2: [
    // Kế thừa tất cả level 1
    // Động vật mở rộng
    { word: "rabbit", translation: "con thỏ", emoji: "🐰", theme: "animal" },
    { word: "bear", translation: "con gấu", emoji: "🐻", theme: "animal" },
    { word: "horse", translation: "con ngựa", emoji: "🐴", theme: "animal" },
    { word: "sheep", translation: "con cừu", emoji: "🐑", theme: "animal" },
    { word: "monkey", translation: "con khỉ", emoji: "🐒", theme: "animal" },
    { word: "lion", translation: "con sư tử", emoji: "🦁", theme: "animal" },
    { word: "tiger", translation: "con hổ", emoji: "🐯", theme: "animal" },
    { word: "snake", translation: "con rắn", emoji: "🐍", theme: "animal" },
    { word: "turtle", translation: "con rùa", emoji: "🐢", theme: "animal" },
    { word: "panda", translation: "gấu trúc", emoji: "🐼", theme: "animal" },
    // Màu sắc
    { word: "red", translation: "màu đỏ", emoji: "🔴", theme: "color" },
    { word: "blue", translation: "màu xanh dương", emoji: "🔵", theme: "color" },
    { word: "green", translation: "màu xanh lá", emoji: "🟢", theme: "color" },
    { word: "yellow", translation: "màu vàng", emoji: "🟡", theme: "color" },
    { word: "white", translation: "màu trắng", emoji: "⚪", theme: "color" },
    { word: "black", translation: "màu đen", emoji: "⚫", theme: "color" },
    { word: "pink", translation: "màu hồng", emoji: "🩷", theme: "color" },
    { word: "brown", translation: "màu nâu", emoji: "🟤", theme: "color" },
    // Gia đình
    { word: "mom", translation: "mẹ", emoji: "👩", theme: "family" },
    { word: "dad", translation: "bố", emoji: "👨", theme: "family" },
    { word: "baby", translation: "em bé", emoji: "👶", theme: "family" },
    { word: "boy", translation: "bé trai", emoji: "👦", theme: "family" },
    { word: "girl", translation: "bé gái", emoji: "👧", theme: "family" },
    // Cơ thể
    { word: "eye", translation: "con mắt", emoji: "👁️", theme: "body" },
    { word: "ear", translation: "cái tai", emoji: "👂", theme: "body" },
    { word: "nose", translation: "cái mũi", emoji: "👃", theme: "body" },
    { word: "mouth", translation: "cái miệng", emoji: "👄", theme: "body" },
    { word: "hand", translation: "bàn tay", emoji: "✋", theme: "body" },
    { word: "foot", translation: "bàn chân", emoji: "🦶", theme: "body" },
    // Đồ ăn uống
    { word: "water", translation: "nước", emoji: "💧", theme: "food" },
    { word: "milk", translation: "sữa", emoji: "🥛", theme: "food" },
    { word: "bread", translation: "bánh mì", emoji: "🍞", theme: "food" },
    { word: "rice", translation: "cơm", emoji: "🍚", theme: "food" },
    { word: "egg", translation: "quả trứng", emoji: "🥚", theme: "food" },
    { word: "cake", translation: "bánh kem", emoji: "🎂", theme: "food" },
    // Trái cây mở rộng
    { word: "watermelon", translation: "dưa hấu", emoji: "🍉", theme: "fruit" },
    { word: "strawberry", translation: "dâu tây", emoji: "🍓", theme: "fruit" },
    { word: "coconut", translation: "quả dừa", emoji: "🥥", theme: "fruit" },
    { word: "peach", translation: "quả đào", emoji: "🍑", theme: "fruit" },
  ],

  // Level 3: Tất cả chủ đề - Đồ dùng, Phương tiện, Thời tiết, Quần áo (4 lựa chọn)
  level_3: [
    // Kế thừa tất cả level 2
    // Đồ dùng học tập
    { word: "book", translation: "quyển sách", emoji: "📚", theme: "school" },
    { word: "pen", translation: "cái bút", emoji: "🖊️", theme: "school" },
    { word: "pencil", translation: "bút chì", emoji: "✏️", theme: "school" },
    { word: "eraser", translation: "cục tẩy", emoji: "🧽", theme: "school" },
    { word: "ruler", translation: "cái thước", emoji: "📏", theme: "school" },
    { word: "bag", translation: "cái cặp", emoji: "🎒", theme: "school" },
    // Phương tiện
    { word: "car", translation: "ô tô", emoji: "🚗", theme: "vehicle" },
    { word: "bus", translation: "xe buýt", emoji: "🚌", theme: "vehicle" },
    { word: "bike", translation: "xe đạp", emoji: "🚲", theme: "vehicle" },
    { word: "train", translation: "tàu hỏa", emoji: "🚆", theme: "vehicle" },
    { word: "plane", translation: "máy bay", emoji: "✈️", theme: "vehicle" },
    { word: "boat", translation: "con thuyền", emoji: "⛵", theme: "vehicle" },
    // Quần áo
    { word: "shirt", translation: "áo sơ mi", emoji: "👕", theme: "clothes" },
    { word: "dress", translation: "cái váy", emoji: "👗", theme: "clothes" },
    { word: "hat", translation: "cái mũ", emoji: "🧢", theme: "clothes" },
    { word: "shoe", translation: "đôi giày", emoji: "👞", theme: "clothes" },
    { word: "sock", translation: "đôi tất", emoji: "🧦", theme: "clothes" },
    { word: "pants", translation: "quần dài", emoji: "👖", theme: "clothes" },
    // Thiên nhiên & Thời tiết
    { word: "sun", translation: "mặt trời", emoji: "☀️", theme: "nature" },
    { word: "moon", translation: "mặt trăng", emoji: "🌙", theme: "nature" },
    { word: "star", translation: "ngôi sao", emoji: "⭐", theme: "nature" },
    { word: "rain", translation: "cơn mưa", emoji: "🌧️", theme: "nature" },
    { word: "cloud", translation: "đám mây", emoji: "☁️", theme: "nature" },
    { word: "tree", translation: "cái cây", emoji: "🌳", theme: "nature" },
    { word: "flower", translation: "bông hoa", emoji: "🌸", theme: "nature" },
    // Nhà cửa & Đồ vật
    { word: "house", translation: "ngôi nhà", emoji: "🏠", theme: "home" },
    { word: "door", translation: "cánh cửa", emoji: "🚪", theme: "home" },
    { word: "bed", translation: "cái giường", emoji: "🛏️", theme: "home" },
    { word: "table", translation: "cái bàn", emoji: "🪑", theme: "home" },
    { word: "chair", translation: "cái ghế", emoji: "💺", theme: "home" },
    { word: "cup", translation: "cái cốc", emoji: "🥤", theme: "home" },
    // Động vật đặc biệt
    { word: "elephant", translation: "con voi", emoji: "🐘", theme: "animal" },
    { word: "giraffe", translation: "hươu cao cổ", emoji: "🦒", theme: "animal" },
    { word: "dolphin", translation: "cá heo", emoji: "🐬", theme: "animal" },
    { word: "penguin", translation: "chim cánh cụt", emoji: "🐧", theme: "animal" },
    { word: "fox", translation: "con cáo", emoji: "🦊", theme: "animal" },
    { word: "wolf", translation: "con sói", emoji: "🐺", theme: "animal" },
    // Số đếm mở rộng
    { word: "six", translation: "số sáu", emoji: "6️⃣", theme: "number" },
    { word: "seven", translation: "số bảy", emoji: "7️⃣", theme: "number" },
    { word: "eight", translation: "số tám", emoji: "8️⃣", theme: "number" },
    { word: "nine", translation: "số chín", emoji: "9️⃣", theme: "number" },
    { word: "ten", translation: "số mười", emoji: "🔟", theme: "number" },
  ]
};

// Hàm helper: Lấy pool từ vựng đầy đủ cho một level (bao gồm kế thừa từ level thấp hơn)
function getMiniGamePool(level) {
  if (level === 1) return [...MINI_GAME_POOLS.level_1];
  if (level === 2) return [...MINI_GAME_POOLS.level_1, ...MINI_GAME_POOLS.level_2];
  return [...MINI_GAME_POOLS.level_1, ...MINI_GAME_POOLS.level_2, ...MINI_GAME_POOLS.level_3];
}

// Xuất dữ liệu để sử dụng ở các môi trường khác nhau
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ACADEMIC_DATA, DICTIONARY_DATA, BASIC_LESSONS_DATA, MINI_GAME_POOLS };
}
