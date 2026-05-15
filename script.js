let userProfile = JSON.parse(localStorage.getItem('eatcheck_profile')) || {
    gender: 'female', age: 25, height: 160, weight: 55, activity: 1.2, goal: 'maintain'
};

let historyData = JSON.parse(localStorage.getItem('eatcheck_history')) || {}; 
function saveHistoryToLocal() { localStorage.setItem('eatcheck_history', JSON.stringify(historyData)); }
function saveProfileToLocal() { localStorage.setItem('eatcheck_profile', JSON.stringify(userProfile)); }

const globalExerciseDB = {
    "chaybo": { name: "Chạy bộ", calPerHour: 600, icon: "fa-running" },
    "dapxe": { name: "Đạp xe", calPerHour: 500, icon: "fa-biking" },
    "gym": { name: "Tập Gym", calPerHour: 450, icon: "fa-dumbbell" },
    "yoga": { name: "Yoga", calPerHour: 250, icon: "fa-pray" },
    "boiloi": { name: "Bơi lội", calPerHour: 550, icon: "fa-swimmer" },
    "nhayday": { name: "Nhảy dây", calPerHour: 700, icon: "fa-skating" },
    "dibo": { name: "Đi bộ nhanh", calPerHour: 300, icon: "fa-walking" },
    "caulong": { name: "Đánh cầu lông", calPerHour: 400, icon: "fa-table-tennis" }
};

const globalFoodDB = {
    "default": { 
        "canonical_name": "Không xác định", "aliases": ["default", "không xác định"], "icon": "🍽️", "category": "other", "tags": ["quocte"],
        "cal": 500, "fact": "Món ăn chưa có trong cơ sở dữ liệu.", "tip": "Hãy duy trì thói quen ăn chậm nhai kỹ.", "toppings": {} 
    },
    
    "comtrang": { 
        "canonical_name": "Cơm trắng", "aliases": ["cơm trắng", "cơm", "com trang", "cơm tẻ"], "icon": "🍚", "category": "rice", "tags": ["lunch", "dinner", "all"],
        "cal": 130, "fact": "Nguồn tinh bột chính yếu với chỉ số GI cao, hấp thụ rất nhanh.", "tip": "Nên kết hợp với thực phẩm giàu chất xơ để ổn định đường huyết.", "toppings": {} 
    },
    "gaolut": { 
        "canonical_name": "Gạo lứt", "aliases": ["gạo lứt", "cơm lứt", "gao lut"], "icon": "🍛", "category": "rice", "tags": ["lunch", "dinner", "all"],
        "cal": 112, "fact": "Giữ lại nhiều lớp cám dồi dào Vitamin B và khoáng chất.", "tip": "Lựa chọn tinh bột chậm tuyệt vời, hỗ trợ giảm cân hiệu quả.", "toppings": {} 
    },
    "comtam": {
        "canonical_name": "Cơm tấm", "aliases": ["cơm tấm", "com tam", "cơm sườn", "cơm tấm sườn bì chả"], "icon": "🍛", "category": "rice", "tags": ["lunch", "dinner", "breakfast", "miennam"],
        "cal": 300, "fact": "Gạo tấm giữ lại nhiều phôi mầm tốt cho sức khỏe hơn gạo giã kỹ.", "tip": "Mỡ hành và đồ chua nêm đường là bẫy calo ẩn. Nếu giảm cân, hãy gọi cơm không mỡ hành.",
        "toppings": { "suon": { "cal": 280, "name": "Sườn nướng" }, "bi": { "cal": 80, "name": "Bì heo" }, "cha": { "cal": 160, "name": "Chả trứng" }, "opla": { "cal": 100, "name": "Trứng ốp la" } }
    },
    "comchienduongchau": { 
        "canonical_name": "Cơm chiên Dương Châu", "aliases": ["cơm chiên dương châu", "cơm rang", "com chien"], "icon": "🍛", "category": "rice", "tags": ["lunch", "dinner", "quocte"],
        "cal": 550, "fact": "Sự kết hợp đa dạng của rau củ, lạp xưởng và trứng gà.", "tip": "Cơm chiên ngậm dầu rất nhiều, nên tránh ăn vào buổi tối muộn.", 
        "toppings": { "trungopla": { "cal": 100, "name": "Trứng ốp la" } } 
    },
    "comgaxoimo": { 
        "canonical_name": "Cơm gà xối mỡ", "aliases": ["cơm gà xối mỡ", "cơm đùi gà", "cơm gà"], "icon": "🍗", "category": "rice", "tags": ["lunch", "dinner", "miennam"],
        "cal": 750, "fact": "Thịt gà được tắm trong dầu sôi sùng sục để lớp da giòn rụm.", "tip": "Cực kỳ nhiều chất béo bão hòa. Hãy lột bỏ lớp da gà khi ăn để bảo vệ mạch máu.", 
        "toppings": { "canh": { "cal": 20, "name": "Canh súp" }, "salad": { "cal": 15, "name": "Thêm xà lách" } } 
    },
    "chaoech": { 
        "canonical_name": "Cháo ếch Singapore", "aliases": ["cháo ếch", "cháo ếch singapore", "chao ech"], "icon": "🍲", "category": "rice", "tags": ["rice", "dinner", "quocte"],
        "cal": 400, "fact": "Thố đất nung chứa ếch xào sa tế sền sệt bốc khói cùng thố cháo trắng thoang thoảng lá dứa.", "tip": "Phần nước sốt đen sệt được cô đặc từ nhiều gia vị, đừng múc hết chan vào bát cháo thanh đạm.",
        "toppings": { "ech": { "cal": 150, "name": "Thêm 1 con ếch" } }
    },
    "chaosươn": { 
        "canonical_name": "Cháo sườn", "aliases": ["cháo sườn", "chao suon", "cháo sườn sụn"], "icon": "🍲", "category": "rice", "tags": ["rice", "breakfast", "snack", "bacbo"],
        "cal": 350, "fact": "Khác với gạo tẻ nguyên hạt, nồi cháo được khuấy nhuyễn mịn màng như dải lụa mỏng thơm lừng.", "tip": "Thả vài chiếc quẩy cắt nhỏ ngập trong bát cháo hôi hổi làm chiếc bụng đói reo lên thích thú.",
        "toppings": { "quay": { "cal": 80, "name": "Quẩy chiên" }, "trungcut": { "cal": 45, "name": "Trứng cút" } }
    },
    "chaohau": { 
        "canonical_name": "Cháo hàu", "aliases": ["cháo hàu", "chao hau"], "icon": "🍲", "category": "rice", "tags": ["rice", "breakfast", "dinner", "mientrung"],
        "cal": 320, "fact": "Món cháo bổ dưỡng, phục hồi sinh lực mạnh mẽ nhờ lượng kẽm khổng lồ.", "tip": "Thêm nhiều hành ngò và tiêu sọ để giải cảm rất tốt.",
        "toppings": {}
    },
    "phobo": {
        "canonical_name": "Phở bò", "aliases": ["phở bò", "phở", "pho bo", "phở tái", "phở nạm"], "icon": "🍜", "category": "noodle", "tags": ["breakfast", "lunch", "dinner", "bacbo"],
        "cal": 380, "fact": "Nước dùng phở chuẩn vị được ninh từ xương bò trong nhiều giờ với quế, hồi, thảo quả.", "tip": "Hạn chế húp cạn phần nước lèo để tránh dung nạp dư thừa lượng muối Natri.",
        "toppings": { "tai": { "cal": 70, "name": "Bò tái" }, "nam": { "cal": 120, "name": "Bò nạm" }, "gau": { "cal": 150, "name": "Bò gầu" }, "gan": { "cal": 80, "name": "Gân bò" }, "bovien": { "cal": 100, "name": "Bò viên" }, "quay": { "cal": 80, "name": "Quẩy chiên" }, "trungchan": { "cal": 70, "name": "Trứng chần" } }
    },
    "phoga": { 
        "canonical_name": "Phở gà", "aliases": ["phở gà", "pho ga"], "icon": "🍜", "category": "noodle", "tags": ["breakfast", "lunch", "bacbo"],
        "cal": 350, "fact": "Thịt gà trắng dễ tiêu hóa hơn thịt bò và cung cấp lượng đạm nạc tuyệt vời.", "tip": "Nên dặn người bán không lấy da gà để cắt giảm tối đa chất béo bão hòa.",
        "toppings": { "thitga": { "cal": 110, "name": "Thịt gà xé" }, "quay": { "cal": 80, "name": "Quẩy chiên" }, "trungchan": { "cal": 70, "name": "Trứng chần" } }
    },
    "bunbohue": {
        "canonical_name": "Bún bò Huế", "aliases": ["bún bò huế", "bún bò", "bun bo", "bun bo hue"], "icon": "🍜", "category": "noodle", "tags": ["breakfast", "lunch", "mientrung"],
        "cal": 450, "fact": "Mắm ruốc và sả tạo nên linh hồn của món nước lèo đặc biệt này.", "tip": "Vớt bỏ lớp váng sa tế mỡ trên bề mặt sẽ giúp giảm được gần một trăm Kcal bão hòa.",
        "toppings": { "bapbo": { "cal": 80, "name": "Bắp bò" }, "gioheo": { "cal": 220, "name": "Giò heo" }, "chalua": { "cal": 100, "name": "Chả lụa" }, "chacua": { "cal": 120, "name": "Chả cua" } }
    },
    "bunrieu": {
        "canonical_name": "Bún riêu cua", "aliases": ["bún riêu", "bun rieu", "bún riêu cua", "bún riêu ốc"], "icon": "🍜", "category": "noodle", "tags": ["breakfast", "lunch", "bacbo"],
        "cal": 380, "fact": "Gạch cua đồng cung cấp lượng Canxi tự nhiên dồi dào cho xương khớp.", "tip": "Nước dùng có độ chua thanh, ít béo hơn phở bò nhưng lại có phần mắm tôm chứa nhiều muối.",
        "toppings": { "ocbươu": { "cal": 45, "name": "Ốc bươu nhồi" }, "giotai": { "cal": 180, "name": "Giò tai heo" }, "dauhu": { "cal": 60, "name": "Đậu hũ chiên" }, "chacua": { "cal": 120, "name": "Chả cua" } }
    },
    "hutieu": {
        "canonical_name": "Hủ tiếu Nam Vang", "aliases": ["hủ tiếu", "hủ tíu", "hu tieu", "hu tiu", "hủ tiếu nam vang", "hủ tiếu gõ"], "icon": "🍜", "category": "noodle", "tags": ["breakfast", "dinner", "miennam"],
        "cal": 350, "fact": "Món ăn giao thoa giữa nền văn hóa ẩm thực Campuchia và người Hoa.", "tip": "Hủ tiếu khô thường chứa nhiều calo hơn hủ tiếu nước do sự pha trộn của hắc xì dầu và mỡ tỏi.",
        "toppings": { "tom": { "cal": 50, "name": "Tôm luộc" }, "trungcut": { "cal": 45, "name": "Trứng cút" }, "gantim": { "cal": 80, "name": "Gan, Tim heo" }, "suon": { "cal": 200, "name": "Sườn non" }, "topmo": { "cal": 150, "name": "Tóp mỡ tỏi phi" } }
    },
    "banhcanh": { 
        "canonical_name": "Bánh canh cua", "aliases": ["bánh canh", "bánh canh cua", "banh canh"], "icon": "🍜", "category": "noodle", "tags": ["lunch", "dinner", "miennam"],
        "cal": 350, "fact": "Nước dùng sệt đặc trưng tạo ra từ bột năng dẻo dai.", "tip": "Sợi bánh canh chứa lượng carb rất cao, hãy chú ý khẩu phần và ăn kèm nhiều thức ăn.",
        "toppings": { "cua": { "cal": 80, "name": "Thịt cua" }, "chacua": { "cal": 120, "name": "Chả cua" }, "huyet": { "cal": 40, "name": "Huyết" }, "tom": { "cal": 50, "name": "Tôm luộc" }, "quay": { "cal": 80, "name": "Quẩy chiên" } }
    },
    "buncha": { 
        "canonical_name": "Bún chả Hà Nội", "aliases": ["bún chả", "bún chả hà nội", "bun cha"], "icon": "🍜", "category": "noodle", "tags": ["lunch", "bacbo"],
        "cal": 550, "fact": "Món ăn kết hợp hài hòa giữa thịt nướng than và nước mắm chua ngọt thanh vắt đu đủ.", "tip": "Thịt ba chỉ nướng rất nhiều mỡ, hãy ăn kèm thật nhiều rau sống để cân bằng.",
        "toppings": { "nemcua": { "cal": 250, "name": "Nem cua bể" }, "chabam": { "cal": 150, "name": "Chả băm" } }
    },
    "bundau": { 
        "canonical_name": "Bún đậu mắm tôm", "aliases": ["bún đậu mắm tôm", "bún đậu", "bun dau"], "icon": "🍜", "category": "noodle", "tags": ["lunch", "dinner", "bacbo"],
        "cal": 650, "fact": "Mắm tôm chứa nhiều enzyme tiêu hóa tốt nhưng lại cực kỳ mặn.", "tip": "Đậu hũ chiên ngập dầu và chả cốm ngậm rất nhiều mỡ, món này lượng calo siêu khủng.",
        "toppings": { "thitluoc": { "cal": 150, "name": "Thịt luộc" }, "chacom": { "cal": 180, "name": "Chả cốm" }, "nemran": { "cal": 200, "name": "Nem rán" } }
    },
    "bunthitnuong": { 
        "canonical_name": "Bún thịt nướng", "aliases": ["bún thịt nướng", "bun thit nuong"], "icon": "🍜", "category": "noodle", "tags": ["lunch", "dinner", "breakfast", "miennam"],
        "cal": 450, "fact": "Phiên bản miền Nam trộn chung mọi nguyên liệu vào một tô lớn.", "tip": "Mỡ hành và đậu phộng rang đóng góp lượng calo đáng kể, hãy giảm bớt nước mắm.",
        "toppings": { "chagio": { "cal": 150, "name": "Chả giò" }, "nemnuong": { "cal": 120, "name": "Nem nướng" } }
    },
    "mienga": { 
        "canonical_name": "Miến gà", "aliases": ["miến gà", "mien ga", "miến dong"], "icon": "🍜", "category": "noodle", "tags": ["breakfast", "lunch", "dinner", "bacbo"],
        "cal": 300, "fact": "Sợi miến dong trong suốt có chỉ số GI thấp hơn bún phở.", "tip": "Sự lựa chọn tuyệt vời cho quá trình giảm cân nếu bạn bỏ đi lớp da gà.",
        "toppings": { "mang": { "cal": 20, "name": "Măng khô" }, "me": { "cal": 50, "name": "Mề gà" } }
    },
    "mitron": { 
        "canonical_name": "Mì trộn tóp mỡ", "aliases": ["mì trộn", "mi tron", "mì khô", "mì trộn tóp mỡ"], "icon": "🍜", "category": "noodle", "tags": ["lunch", "dinner", "snack", "miennam"],
        "cal": 350, "fact": "Sự pha trộn tự do nhiều thể loại thành phần trên xe mì đẩy đường phố.", "tip": "Chén nước sốt dùng để rưới lên mì chứa hỗn hợp đường và dầu béo cần được cảnh giác.",
        "toppings": { "opla": { "cal": 100, "name": "Trứng ốp la" }, "xucxich": { "cal": 150, "name": "Xúc xích" }, "cavien": { "cal": 100, "name": "Cá viên" }, "topmo": { "cal": 150, "name": "Tóp mỡ" } }
    },
    "miquang": { 
        "canonical_name": "Mì Quảng", "aliases": ["mì quảng", "mi quang"], "icon": "🍜", "category": "noodle", "tags": ["lunch", "dinner", "mientrung"],
        "cal": 450, "fact": "Hòa quyện với nước lèo tẩm ướp củ nghệ vàng ươm tỏa hương quyến rũ trên bàn ăn.", "tip": "Nhớ bẻ vụn chiếc bánh tráng nướng vàng ươm giòn rụm và ngắt thật nhiều rau xanh rắc lên trên.",
        "toppings": { "tomthit": { "cal": 150, "name": "Tôm thịt" }, "gata": { "cal": 180, "name": "Gà ta" }, "trungcut": { "cal": 45, "name": "Trứng cút" } }
    },
    "bunsua": { 
        "canonical_name": "Bún sứa", "aliases": ["bún sứa", "bun sua"], "icon": "🍜", "category": "noodle", "tags": ["breakfast", "lunch", "mientrung"],
        "cal": 320, "fact": "Gói ghém hương vị đại dương bao la của thành phố biển Nha Trang nắng gió.", "tip": "Một lựa chọn thanh nhạt dịu mát cực kỳ tốt nếu bạn đang tuân thủ chế độ ăn kiêng hà khắc.",
        "toppings": { "chaca": { "cal": 120, "name": "Chả cá" } }
    },
    "bunthai": { 
        "canonical_name": "Bún thái", "aliases": ["bún thái", "bun thai", "bún tomyum"], "icon": "🍜", "category": "noodle", "tags": ["lunch", "dinner", "quocte"],
        "cal": 400, "fact": "Cuốn hút bởi màu đỏ âu của nồi nước lèo mang âm hưởng Tomyum Thái chua cay mãnh liệt.", "tip": "Lớp váng mỡ loang lổ và dòng nước cốt dừa lẩn khuất dưới đáy tô sẽ khiến cân nặng bạn đi lên.",
        "toppings": { "haisan": { "cal": 100, "name": "Hải sản (Tôm, Mực)" }, "thitbo": { "cal": 120, "name": "Thịt bò tái" } }
    },
    "micay": { 
        "canonical_name": "Mì cay Hàn Quốc", "aliases": ["mì cay", "mì cay 7 cấp độ", "mi cay"], "icon": "🍜", "category": "noodle", "tags": ["dinner", "quocte"],
        "cal": 550, "fact": "Thố đất nung sùng sục sôi kéo theo phong trào thử thách giới hạn chịu đựng cay xé nồng nàn.", "tip": "Sợi mì khô đóng gói mang theo vô vàn lượng muối natri tàn phá thành dạ dày nhạy cảm của bạn.",
        "toppings": { "haisan": { "cal": 100, "name": "Hải sản" }, "thitbo": { "cal": 120, "name": "Thịt bò" }, "xucxich": { "cal": 150, "name": "Xúc xích" } }
    },
    "bunmam": { 
        "canonical_name": "Bún mắm", "aliases": ["bún mắm", "bun mam"], "icon": "🍜", "category": "noodle", "tags": ["lunch", "dinner", "miennam"],
        "cal": 500, "fact": "Tinh hoa vùng nước nổi hội tụ trong hương mắm sặc nồng nàn lan tỏa dọc miền đất đồng bằng.", "tip": "Thấm đẫm sự mặn mà cùng lớp heo quay dòn béo ngậy khiến con số calo bật nhảy lên mức cực độ.",
        "toppings": { "heoquay": { "cal": 250, "name": "Heo quay" }, "tommuc": { "cal": 100, "name": "Tôm mực" }, "chaca": { "cal": 120, "name": "Chả cá" } }
    },
    "banhmi": {
        "canonical_name": "Bánh mì Việt Nam", "aliases": ["bánh mì", "banh mi", "bánh mỳ", "banh my", "ổ bánh mì"], "icon": "🥖", "category": "streetfood", "tags": ["breakfast", "snack", "all"],
        "cal": 240, "fact": "Bánh mì Việt Nam có vỏ mỏng giòn và ruột xốp đặc trưng.", "tip": "Pate và bơ béo là nguyên nhân chính gây tăng cân. Bánh mì ốp la không bơ là sự thay thế tốt.",
        "toppings": { "heoquay": { "cal": 250, "name": "Heo quay" }, "thitnuong": { "cal": 200, "name": "Thịt nướng" }, "chalua": { "cal": 120, "name": "Chả lụa" }, "opla": { "cal": 90, "name": "Trứng ốp la" }, "pate": { "cal": 100, "name": "Pate gan" } }
    },
    "banhgio": {
        "canonical_name": "Bánh giò", "aliases": ["bánh giò", "banh gio", "bánh chưng con", "bánh giò nóng"], "icon": "🥟", "category": "streetfood", "tags": ["snack", "breakfast", "bacbo"],
        "cal": 400, "fact": "Vỏ bánh làm từ bột gạo tẻ nấu chín kỹ, gói trọn vẹn trong lá chuối xanh.", "tip": "Nhân thịt băm xào mộc nhĩ chứa lượng chất béo khá lớn, không nên ăn quá thường xuyên.",
        "toppings": { "chalua": { "cal": 65, "name": "Chả lụa" }, "chaca": { "cal": 80, "name": "Chả cá" } }
    },
    "banhxeo": { 
        "canonical_name": "Bánh xèo", "aliases": ["bánh xèo", "banh xeo"], "icon": "🌮", "category": "streetfood", "tags": ["lunch", "dinner", "miennam", "mientrung"],
        "cal": 450, "fact": "Vỏ bánh giòn rụm thơm mùi nước cốt dừa và nghệ.", "tip": "Bánh chiên ngập dầu nên bắt buộc phải cuốn nhiều rau xanh để giảm ngấy.", 
        "toppings": { "tomthit": { "cal": 100, "name": "Thêm tôm thịt" } } 
    },
    "banhtrangnuong": { 
        "canonical_name": "Bánh tráng nướng", "aliases": ["bánh tráng nướng", "banh trang nuong"], "icon": "🍕", "category": "streetfood", "tags": ["snack", "taynguyen", "miennam"],
        "cal": 320, "fact": "Được mệnh danh là Pizza của Việt Nam, nướng giòn trên than hồng.", "tip": "Bơ phết, phô mai và tương ớt làm tăng đáng kể lượng calo.", 
        "toppings": { "phomai": { "cal": 70, "name": "Phô mai" }, "xucxich": { "cal": 120, "name": "Xúc xích" } } 
    },
    "banhtrangtron": { 
        "canonical_name": "Bánh tráng trộn", "aliases": ["bánh tráng trộn", "banh trang tron"], "icon": "🥗", "category": "streetfood", "tags": ["snack", "miennam"],
        "cal": 300, "fact": "Hòa quyện vị chua cay mặn ngọt đặc sắc với khô bò, xoài, rau răm.", "tip": "Chứa nhiều muối sấy và dầu sa tế dễ gây nổi mụn và nóng trong người.", 
        "toppings": { "trungcut": { "cal": 45, "name": "Trứng cút" }, "khobo": { "cal": 60, "name": "Khô bò" }, "xoai": { "cal": 20, "name": "Xoài bào" }, "daophong": { "cal": 50, "name": "Đậu phộng" } } 
    },
    "goicuon": { 
        "canonical_name": "Gỏi cuốn", "aliases": ["gỏi cuốn", "goi cuon", "nem cuốn"], "icon": "🌯", "category": "streetfood", "tags": ["snack", "veggie", "healthy", "miennam"],
        "cal": 65, "fact": "Món ăn thanh đạm nổi tiếng thế giới của Việt Nam với tôm thịt và rau sống.", "tip": "Rất tốt cho giảm cân, nhưng hãy cẩn thận lượng đường trong tương đen chấm kèm.", 
        "toppings": { "tuongden": { "cal": 40, "name": "Tương đen đậu phộng" } } 
    },
    "botchien": { 
        "canonical_name": "Bột chiên", "aliases": ["bột chiên", "bot chien"], "icon": "🥘", "category": "streetfood", "tags": ["snack", "dinner", "miennam"],
        "cal": 480, "fact": "Món ăn gốc Hoa được chế biến trên chiếc chảo gang đáy phẳng khổng lồ.", "tip": "Khối bột ngâm đẫm trong mỡ heo/dầu ăn. Chắc chắn không dành cho người đang ăn kiêng.", 
        "toppings": { "trung": { "cal": 70, "name": "Thêm 1 trứng" } } 
    },
    "hotvitlon": { 
        "canonical_name": "Hột vịt lộn", "aliases": ["hột vịt lộn", "trứng vịt lộn", "hot vit lon"], "icon": "🥚", "category": "streetfood", "tags": ["snack", "breakfast", "all"],
        "cal": 180, "fact": "Cung cấp lượng đạm và canxi cực kỳ cao.", "tip": "Do lượng cholesterol lớn, người lớn chỉ nên ăn tối đa 2 quả mỗi tuần.", 
        "toppings": {} 
    },
    "ganuongmuoiot": {
        "canonical_name": "Gà nướng muối ớt", "aliases": ["gà nướng muối ớt", "ga nuong muoi ot", "gà nướng cay"], "icon": "🍗", "category": "streetfood", "tags": ["dinner", "miennam", "taynguyen"],
        "cal": 550, "fact": "Thịt gà ta chắc ngọt kết hợp với lớp da nướng giòn tẩm ớt cực kỳ lôi cuốn.", "tip": "Lượng muối từ lớp ướp bên ngoài rất cao. Hãy lột bỏ phần da gà nếu bạn đang cần siết mỡ.",
        "toppings": { "xoinuong": { "cal": 150, "name": "Xôi chiên phồng" } }
    },
    "pizzamargherita": {
        "canonical_name": "Pizza", "aliases": ["pizza phô mai", "pizza margherita", "pizza ý", "pizza", "piza"], "icon": "🍕", "category": "streetfood", "tags": ["lunch", "dinner", "fastfood", "quocte"],
        "cal": 380, "fact": "Món nướng lò kinh điển của Ý, đế bột mì phủ phô mai béo ngậy.", "tip": "Đế bánh mỏng luôn là lựa chọn thông minh để cắt giảm lượng tinh bột tinh chế dư thừa.",
        "toppings": { "pepperoni": { "cal": 130, "name": "Xúc xích Pepperoni" }, "seafood": { "cal": 90, "name": "Hải sản" }, "extracbeese": { "cal": 110, "name": "Thêm Phô mai" } }
    },
    "banhbao": {
        "canonical_name": "Bánh bao", "aliases": ["bánh bao", "banh bao"], "icon": "🥟", "category": "streetfood", "tags": ["streetfood", "breakfast", "all"],
        "cal": 300, "fact": "Mái vòm bột mì căng phồng xốp nhẹ nhờ được ủ men lên đúng độ.", "tip": "Thợ làm bánh luôn thêm mỡ heo vào cục nhân thịt băm nhuyễn để giữ cho nhân không bị khô xát.",
        "toppings": { "trungmuoi": { "cal": 60, "name": "Trứng muối" }, "trungcut": { "cal": 45, "name": "Trứng cút" } }
    },
    "bobittet": {
        "canonical_name": "Bò bít tết", "aliases": ["bò bít tết", "steak", "bit tet"], "icon": "🥩", "category": "streetfood", "tags": ["dinner", "meat", "quocte"],
        "cal": 450, "fact": "Mang theo lượng protein nạc hùng hậu tham gia vào công cuộc tái tạo hệ cơ.", "tip": "Thành phần thịt bò rất tốt, điều đáng nói là sốt bơ trút lên chảo và miếng khoai tây đẫm dầu.",
        "toppings": { "khoai": { "cal": 250, "name": "Khoai tây chiên" }, "opla": { "cal": 100, "name": "Trứng ốp la" }, "pate": { "cal": 100, "name": "Pate" } }
    },
    "banhflan": {
        "canonical_name": "Bánh flan", "aliases": ["bánh flan", "caramel", "banh flan"], "icon": "🍮", "category": "streetfood", "tags": ["snack", "streetfood", "all"],
        "cal": 150, "fact": "Khối tráng miệng màu vàng óng mượt mà đúc kết từ trứng tươi và sữa bò nguyên kem.", "tip": "Lớp sốt màu nâu thẫm dưới đáy khuôn chính là đường chưng cất caramel nồng nặc vị ngọt.",
        "toppings": { "cafe": { "cal": 10, "name": "Cà phê đen" }, "suadac": { "cal": 80, "name": "Thêm sữa đặc" } }
    },
    "supcua": {
        "canonical_name": "Súp cua", "aliases": ["súp cua", "sup cua", "súp óc heo"], "icon": "🍲", "category": "streetfood", "tags": ["snack", "breakfast", "miennam"],
        "cal": 150, "fact": "Được đun nồi lửa nhỏ ninh nhừ cùng nấm tuyết trong vắt và thịt cua đồng xé sợi.", "tip": "Việc thêm bộ óc heo trắng ngần sẽ phá vỡ hạn mức mỡ máu an toàn của cơ thể bạn nhanh chóng.",
        "toppings": { "ocheo": { "cal": 150, "name": "Óc heo" }, "trungbacthao": { "cal": 90, "name": "Trứng bắc thảo" }, "trungcut": { "cal": 45, "name": "Trứng cút" } }
    },
    "takoyaki": {
        "canonical_name": "Takoyaki", "aliases": ["takoyaki", "bánh bạch tuộc", "banh bach tuoc"], "icon": "🍘", "category": "streetfood", "tags": ["streetfood", "snack", "quocte"],
        "cal": 350, "fact": "Nắm vắt tinh hoa quà vặt từ các lễ hội tưng bừng pháo hoa của đất nước mặt trời mọc.", "tip": "Từng viên bột tròn xoe ngụp lặn dưới biển sốt mayonnaise dạt dào làm độ béo tăng phi mã.",
        "toppings": {}
    },
    "tacos": {
        "canonical_name": "Tacos", "aliases": ["tacos", "bánh taco", "taco"], "icon": "🌮", "category": "streetfood", "tags": ["streetfood", "snack", "quocte"],
        "cal": 250, "fact": "Tiếng pháo hoa ẩm thực từ vùng đất Mexico khắc nghiệt dội vào nền văn hóa hiện đại nhanh nhạy.", "tip": "Lớp sốt cà chua nghiền salsa rất tươi mát, tuy vậy chiếc vỏ bắp gấp nếp giòn tan lại tẩm ngập dầu.",
        "toppings": { "beef": { "cal": 120, "name": "Thịt bò băm" }, "cheese": { "cal": 80, "name": "Phô mai" } }
    },
    "phalau": {
        "canonical_name": "Phá lấu", "aliases": ["phá lấu", "pha lau", "phá lấu bò"], "icon": "🍲", "category": "streetfood", "tags": ["streetfood", "snack", "miennam"],
        "cal": 450, "fact": "Các bộ phận nội tạng phức tạp chìm sâu trong nồi nước dừa sóng sánh ánh vàng kích thích tột độ.", "tip": "Mạch máu của bạn sẽ phải làm việc mệt mài để dọn dẹp lượng cholesterol xấu sau khi ăn dĩa này.",
        "toppings": { "banhmi": { "cal": 240, "name": "Bánh mì" }, "mitom": { "cal": 350, "name": "Mì gói" } }
    },
    "donerkebab": {
        "canonical_name": "Bánh mì Thổ Nhĩ Kỳ", "aliases": ["bánh mì thổ nhĩ kỳ", "doner kebab", "kebab"], "icon": "🥙", "category": "streetfood", "tags": ["streetfood", "breakfast", "quocte"],
        "cal": 450, "fact": "Chiếc bánh mì hình tam giác mở nắp nhét đầy những lát thịt nướng cắt xéo bốc khói xèo xèo.", "tip": "Khối nước sốt trắng đục tưới lên cùng bắp sú tím chứa đựng hàng tá chất béo hòa tan nguy hiểm.",
        "toppings": { "extrameat": { "cal": 150, "name": "Thêm thịt nướng" } }
    },
    "cavienchien": {
        "canonical_name": "Xe cá viên chiên", "aliases": ["cá viên chiên", "bò viên chiên", "xiên bẩn", "ca vien chien", "đồ chiên"], "icon": "🍢", "category": "streetfood", "tags": ["streetfood", "snack", "all"],
        "cal": 150, "fact": "Mùi dầu mỡ chiên phồng len lỏi trước ngõ trường trung học vẫy gọi đám học sinh ríu rít tan tầm.", "tip": "Dầu chiên tái sử dụng qua nhiều vòng lửa liên tục không mang lại bất cứ lợi ích tim mạch nào.",
        "toppings": { "cavien": { "cal": 100, "name": "Cá viên (1 xiên)" }, "bovien": { "cal": 120, "name": "Bò viên (1 xiên)" }, "xucxich": { "cal": 150, "name": "Xúc xích" }, "holo": { "cal": 180, "name": "Hồ lô" }, "trungcutchien": { "cal": 150, "name": "Trứng cút chiên" } }
    },
    "banhcuon": {
        "canonical_name": "Bánh cuốn", "aliases": ["bánh cuốn", "banh cuon", "bánh ướt", "bánh mướt"], "icon": "🌯", "category": "streetfood", "tags": ["streetfood", "breakfast", "bacbo"],
        "cal": 250, "fact": "Mẻ bột gạo lắng trong được trải mỏng mượt mà phơi trên luồng hơi nước mỏng manh vờn quanh lò.", "tip": "Nếu gắp bỏ bớt vài khoanh chả lụa và miếng bánh tôm đi kèm, đây là đĩa thức ăn sáng cực thanh đạm.",
        "toppings": { "chalua": { "cal": 120, "name": "Chả lụa" }, "chaque": { "cal": 150, "name": "Chả quế" }, "banhtom": { "cal": 180, "name": "Bánh tôm" } }
    },
    "tokbokki": {
        "canonical_name": "Tokbokki", "aliases": ["tokbokki", "bánh gạo cay", "teokbokki"], "icon": "🥘", "category": "streetfood", "tags": ["streetfood", "snack", "quocte"],
        "cal": 400, "fact": "Những đoạn bánh trắng nõn nằm co cụm trong biển tương ớt Gochujang đỏ rực đặc quánh xứ Hàn.", "tip": "Hầu như toàn bộ đĩa thức ăn chỉ gồm loại tinh bột tinh chế có khả năng kích vọt đường huyết tức thì.",
        "toppings": { "phomai": { "cal": 100, "name": "Phủ phô mai" }, "chaca": { "cal": 120, "name": "Chả cá Hàn Quốc" }, "trungluoc": { "cal": 70, "name": "Trứng luộc" } }
    },
    "changa": {
        "canonical_name": "Chân gà", "aliases": ["chân gà", "chan ga", "chân gà sả tắc"], "icon": "🍗", "category": "streetfood", "tags": ["snack", "streetfood", "all"],
        "cal": 215, "fact": "Cung cấp màng lưới collagen phong phú có lợi cho độ đàn hồi của làn da.", "tip": "Chân gà ngâm sả tắc chua cay hay xào sa tế cay xé lưỡi luôn là món mồi nhậu không thể thiếu.",
        "toppings": { "haphanh": { "cal": 30, "name": "Hấp hành" }, "xaosate": { "cal": 130, "name": "Xào sa tế" }, "xaosaot": { "cal": 120, "name": "Xào sả ớt" } }
    },
    "bholeonui": {
        "canonical_name": "Bò leo núi", "aliases": ["bò leo núi", "bo leo nui"], "icon": "🥩", "category": "streetfood", "tags": ["dinner", "miennam", "meat"],
        "cal": 350, "fact": "Đặc sản trứ danh vùng Châu Đốc An Giang, nướng trên vỉ gang phồng lên như quả núi.", "tip": "Bò được ướp với trứng gà tươi và bơ mang lại độ ngậy cực kỳ mạnh mẽ.",
        "toppings": { "bo": { "cal": 150, "name": "Thêm bò" } }
    },
    "banhkhot": {
        "canonical_name": "Bánh khọt", "aliases": ["bánh khọt", "banh khot"], "icon": "🥞", "category": "streetfood", "tags": ["snack", "lunch", "miennam"],
        "cal": 400, "fact": "Vỏ bánh giòn tan đúc trong những chiếc khuôn tròn nhỏ nhắn, mang đậm hương vị biển Vũng Tàu.", "tip": "Lớp đáy bánh ngậm vô vàn dầu chiên. Hãy cân bằng lại bằng cách cuốn trọn cùng xà lách và cải bẹ xanh.",
        "toppings": { "tom": { "cal": 50, "name": "Tôm tươi" }, "muc": { "cal": 40, "name": "Mực" } }
    },
    "lauca": {
        "canonical_name": "Lẩu cá đuối", "aliases": ["lẩu cá đuối", "lau ca duoi"], "icon": "🍲", "category": "seafood", "tags": ["dinner", "miennam"],
        "cal": 450, "fact": "Thịt cá đuối sụn giòn sần sật nhúng trong nồi lẩu măng chua thơm lừng váng mỡ.", "tip": "Nước lẩu chứa lượng lớn đường và muối nêm nếm. Hạn chế húp nước để giảm tải cho thận.",
        "toppings": { "buntuoi": { "cal": 150, "name": "Bún tươi" }, "cathit": { "cal": 120, "name": "Thêm cá" } }
    },
    "laugalae": {
        "canonical_name": "Lẩu gà lá é", "aliases": ["lẩu gà lá é", "lau ga la e"], "icon": "🍲", "category": "streetfood", "tags": ["dinner", "taynguyen"],
        "cal": 450, "fact": "Sự kết hợp hoàn hảo giữa vị thanh ngọt của thịt gà ta và hương thơm cay nồng của lá é vùng cao.", "tip": "Lá é có tính ấm giúp giải cảm tuyệt vời trong những ngày sương lạnh Đà Lạt.",
        "toppings": { "gata": { "cal": 150, "name": "Thêm thịt gà" }, "nam": { "cal": 30, "name": "Nấm các loại" } }
    },
    "banhphia": {
        "canonical_name": "Bánh giò mật pía", "aliases": ["bánh giò mật pía", "bánh ngõa", "mat pia"], "icon": "🥮", "category": "streetfood", "tags": ["snack", "taybac"],
        "cal": 250, "fact": "Một biến thể bánh ngọt đặc sản hiếm có của vùng núi Tây Bắc.", "tip": "Lượng mật và bột nếp tạo ra chỉ số đường huyết tăng vọt, chỉ nên nhâm nhi cùng trà mạn.",
        "toppings": {}
    },
    "banhbo": {
        "canonical_name": "Bánh bò", "aliases": ["bánh bò", "banh bo", "bánh bò thốt nốt"], "icon": "🥞", "category": "streetfood", "tags": ["snack", "miennam"],
        "cal": 220, "fact": "Cấu trúc rễ tre xốp mềm đan xen cùng vị ngọt thanh của đường thốt nốt miền Tây.", "tip": "Bánh chứa lượng tinh bột và đường cô đặc, không phải là món ăn vặt lý tưởng cho người tiểu đường.",
        "toppings": { "cotdua": { "cal": 120, "name": "Nước cốt dừa" } }
    },
    "nembui": {
        "canonical_name": "Nem bùi", "aliases": ["nem bùi", "nem bui"], "icon": "🥓", "category": "streetfood", "tags": ["snack", "bacbo"],
        "cal": 300, "fact": "Đặc sản Bắc Ninh với thịt heo thái sợi trộn đều cùng thính gạo rang thơm phức.", "tip": "Được cuộn cùng lá đinh lăng giúp giảm độ ngấy và mang lại dược tính bồi bổ sức khỏe.",
        "toppings": {}
    },
    "banhphuthe": {
        "canonical_name": "Bánh phu thê", "aliases": ["bánh phu thê", "bánh xu xê", "banh phu the"], "icon": "🥮", "category": "streetfood", "tags": ["snack", "bacbo"],
        "cal": 180, "fact": "Chiếc bánh phu thê trong suốt dẻo thơm tượng trưng cho sự gắn kết son sắt của lứa đôi.", "tip": "Nhân đậu xanh xào đường và dừa nạo bên trong cung cấp một lượng calo ngọt ngào không hề nhỏ.",
        "toppings": {}
    },
    "banhtet": {
        "canonical_name": "Bánh tét", "aliases": ["bánh tét", "banh tet"], "icon": "🫔", "category": "rice", "tags": ["breakfast", "miennam", "all"],
        "cal": 450, "fact": "Đòn bánh tét hình trụ dài gói ghém linh hồn mâm cỗ Tết của người dân phương Nam.", "tip": "Nhân mỡ heo và đậu xanh tạo nên hàm lượng năng lượng khổng lồ. Một khoanh bánh tét có thể thay thế cả một bữa chính.",
        "toppings": { "thitmo": { "cal": 150, "name": "Nhiều mỡ" }, "chuoi": { "cal": 80, "name": "Nhân chuối" } }
    },
    "banhchung": {
        "canonical_name": "Bánh chưng", "aliases": ["bánh chưng", "banh chung"], "icon": "🫔", "category": "rice", "tags": ["breakfast", "bacbo", "all"],
        "cal": 500, "fact": "Chiếc bánh hình vuông xanh mướt gắn liền với sự tích Lang Liêu và triết lý trời đất.", "tip": "Nếu bạn mang đi chiên giòn, lượng calo sẽ đội lên gấp rưỡi do nếp hút dầu cực kỳ mạnh.",
        "toppings": { "chien": { "cal": 150, "name": "Chiên giòn" } }
    },
    "keodua": {
        "canonical_name": "Kẹo dừa", "aliases": ["kẹo dừa", "keo dua"], "icon": "🍬", "category": "streetfood", "tags": ["snack", "miennam"],
        "cal": 60, "fact": "Thức quà vặt lừng danh của xứ dừa Bến Tre nức tiếng.", "tip": "Lượng đường mạch nha kết hợp cùng cốt dừa là thủ phạm hàng đầu gây sâu răng nếu không súc miệng kỹ.",
        "toppings": {}
    },
    "bunchaca": {
        "canonical_name": "Bún chả cá Quy Nhơn", "aliases": ["bún chả cá quy nhơn", "bún chả cá", "bun cha ca"], "icon": "🍜", "category": "noodle", "tags": ["lunch", "breakfast", "mientrung"],
        "cal": 380, "fact": "Nước lèo trong vắt ngọt thanh nhờ được ninh từ xương cá biển tươi rói.", "tip": "Những lát chả cá chiên vàng rộm mang lại hương vị tuyệt hảo nhưng cũng đóng góp lượng dầu mỡ đáng kể.",
        "toppings": { "chacachien": { "cal": 120, "name": "Chả cá chiên" }, "chacahap": { "cal": 80, "name": "Chả cá hấp" } }
    },
    "gaquayxoiphong": {
        "canonical_name": "Gà quay xôi phồng", "aliases": ["gà quay xôi phồng", "ga quay xoi phong"], "icon": "🍗", "category": "rice", "tags": ["dinner", "miennam"],
        "cal": 650, "fact": "Quả bóng xôi chiên khổng lồ giòn rụm bên ngoài, dẻo mềm bên trong ăn kèm thịt gà quay đậm đà.", "tip": "Việc chiên ngập dầu nguyên một khối xôi nếp tạo ra hàm lượng chất béo trans-fat khổng lồ.",
        "toppings": {}
    },
    "hatdieu": {
        "canonical_name": "Hạt điều rang muối", "aliases": ["hạt điều", "hat dieu"], "icon": "🥜", "category": "streetfood", "tags": ["snack", "miennam", "taynguyen"],
        "cal": 553, "fact": "Nguồn chất béo thực vật và khoáng chất đồng tuyệt vời bảo vệ sức khỏe tim mạch.", "tip": "Dù là chất béo tốt nhưng lượng calo của hạt điều rất đậm đặc. Một nắm nhỏ mỗi ngày là đủ.",
        "toppings": {}
    },
    "lautha": {
        "canonical_name": "Lẩu thả Phan Thiết", "aliases": ["lẩu thả", "lau tha"], "icon": "🍲", "category": "seafood", "tags": ["dinner", "mientrung"],
        "cal": 400, "fact": "Tác phẩm nghệ thuật ẩm thực bày trí các nguyên liệu rực rỡ trong bắp hoa chuối đỏ rực.", "tip": "Thịt cá mai tươi sống nhúng qua lớp nước lèo thanh ngọt mang lại nguồn protein vô cùng thuần khiết.",
        "toppings": { "camai": { "cal": 100, "name": "Cá mai tươi" } }
    },
    "cua": {
        "canonical_name": "Cua Năm Căn", "aliases": ["cua năm căn", "cua biển", "cua", "cua gạch"], "icon": "🦀", "category": "seafood", "tags": ["dinner", "seafood", "miennam"],
        "cal": 130, "fact": "Thương hiệu cua lừng danh vùng ngập mặn Cà Mau với khối thịt chắc nịch và gạch béo ngậy.", "tip": "Phần gạch cua chứa nhiều cholesterol, người có tiền sử tim mạch nên ưu tiên ăn phần thịt càng trắng ngần.",
        "toppings": { "hapbia": { "cal": 20, "name": "Hấp bia sả" }, "rangme": { "cal": 120, "name": "Rang me" } }
    },
    "xoitram": {
        "canonical_name": "Xôi trám", "aliases": ["xôi trám", "xoi tram"], "icon": "🍚", "category": "rice", "tags": ["breakfast", "taybac"],
        "cal": 380, "fact": "Hương vị nếp nương dẻo thơm quyện lẫn vị bùi bùi béo ngậy của quả trám đen miền núi.", "tip": "Màu sắc tự nhiên từ quả trám chứa nhiều chất chống oxy hóa, nhưng bản chất gạo nếp vẫn rất giàu năng lượng.",
        "toppings": {}
    },
    "vitnauchao": {
        "canonical_name": "Vịt nấu chao", "aliases": ["vịt nấu chao", "vit nau chao"], "icon": "🍲", "category": "meat", "tags": ["dinner", "miennam"],
        "cal": 520, "fact": "Miếng thịt vịt mềm rục thấm đẫm hương vị lên men đặc trưng của viên chao đỏ hòa quyện cùng khoai môn bở tơi.", "tip": "Khoai môn và nước cốt chao mang lại hàm lượng carbohydrate và chất béo vượt trội so với các món lẩu thông thường.",
        "toppings": { "bun": { "cal": 150, "name": "Bún tươi" }, "khoaimon": { "cal": 120, "name": "Thêm khoai môn" } }
    },
    "banhtrangcuonthitheo": {
        "canonical_name": "Bánh tráng cuốn thịt heo", "aliases": ["bánh tráng cuốn thịt heo", "banh trang cuon thit heo"], "icon": "🌯", "category": "streetfood", "tags": ["lunch", "dinner", "mientrung"],
        "cal": 450, "fact": "Lát thịt heo hai đầu da trứ danh của Đà Nẵng cuốn chặt trong bánh tráng phơi sương cùng vô vàn rau sống xanh mướt.", "tip": "Mắm nêm đánh tỏi ớt là linh hồn của món ăn nhưng cũng cung cấp lượng đường và muối đáng kể.",
        "toppings": { "thitluoc": { "cal": 150, "name": "Thêm thịt luộc" } }
    },
    "espresso": {
        "canonical_name": "Espresso", "aliases": ["espresso", "cà phê espresso"], "icon": "☕", "category": "drink", "tags": ["drink", "breakfast", "quocte"],
        "cal": 5, "fact": "Hương vị nguyên bản được chiết xuất dưới áp suất cao mang lại lớp crema vàng ươm mỏng manh.", "tip": "Hoàn toàn không chứa calo và là công cụ kích hoạt sự tỉnh táo ngay lập tức.",
        "toppings": {}
    },
    "cappuccino": {
        "canonical_name": "Cappuccino", "aliases": ["cappuccino", "capuchino"], "icon": "☕", "category": "drink", "tags": ["drink", "breakfast", "quocte"],
        "cal": 120, "fact": "Sự cân bằng hoàn hảo giữa một shot espresso, sữa nóng và lớp bọt sữa bồng bềnh nghệ thuật.", "tip": "Hãy sử dụng sữa tươi không đường để giữ cho thức uống này thân thiện với vóc dáng.",
        "toppings": { "suatuoi": { "cal": 60, "name": "Sữa nguyên kem" } }
    },
    "daxay": {
        "canonical_name": "Đá xay (Frappuccino)", "aliases": ["đá xay", "frappuccino", "các loại đá xay", "da xay"], "icon": "🥤", "category": "drink", "tags": ["drink", "snack", "quocte"],
        "cal": 380, "fact": "Lớp đá nhuyễn mịn màng pha trộn cùng syrup hương liệu và xịt đầy kem tươi béo ngậy bên trên.", "tip": "Đây là một quả bom calo khổng lồ từ đường lỏng và kem whipping, hãy cân nhắc thật kỹ.",
        "toppings": { "whippedcream": { "cal": 120, "name": "Kem tươi Whipping" }, "syrup": { "cal": 80, "name": "Thêm Syrup" } }
    },
    "trasuathai": {
        "canonical_name": "Trà sữa Thái Xanh / Thái Đỏ", "aliases": ["trà sữa thái", "thái xanh", "thái đỏ", "tra sua thai"], "icon": "🧋", "category": "drink", "tags": ["drink", "snack", "quocte"],
        "cal": 280, "fact": "Hương thơm thảo mộc đặc trưng của lá trà Thái Lan hòa lẫn với độ béo ngậy của sữa đặc.", "tip": "Màu sắc rực rỡ và độ ngọt sắc bén đồng nghĩa với việc nạp vào lượng đường công nghiệp khổng lồ.",
        "toppings": { "thach": { "cal": 60, "name": "Thạch xanh" }, "tranchau": { "cal": 150, "name": "Trân châu" } }
    },
    "trasuaoolong": {
        "canonical_name": "Trà sữa Oolong", "aliases": ["trà sữa oolong", "oolong", "ô long", "trà sữa ô long"], "icon": "🧋", "category": "drink", "tags": ["drink", "snack", "quocte"],
        "cal": 220, "fact": "Vị chát nhẹ thanh tao của lá trà Oolong bán lên men làm nền cho lớp sữa bột mịn màng.", "tip": "Lựa chọn mức đường 30% sẽ giúp bạn thưởng thức trọn vẹn hương trà mà không bị ngấy.",
        "toppings": { "tranchau": { "cal": 150, "name": "Trân châu đen" }, "pudding": { "cal": 120, "name": "Pudding" } }
    },
    "canhthut": {
        "canonical_name": "Canh thụt", "aliases": ["canh thụt", "canh thut"], "icon": "🍲", "category": "veggie", "tags": ["dinner", "taynguyen"],
        "cal": 180, "fact": "Đặc sản lâu đời của người M'Nông được nấu chín trực tiếp bên trong ống lồ ô tươi rói trên bếp lửa.", "tip": "Sự pha trộn của lá nhíp, đọt mây và cá suối mang lại nguồn khoáng chất núi rừng thuần khiết.",
        "toppings": {}
    },
    "thittraugacbep": {
        "canonical_name": "Thịt trâu gác bếp", "aliases": ["thịt trâu gác bếp", "thit trau gac bep", "trâu sấy"], "icon": "🥩", "category": "meat", "tags": ["snack", "taybac"],
        "cal": 300, "fact": "Khối thịt trâu tẩm ướp hạt mắc khén cay nồng được hun khói ròng rã suốt nhiều tháng ròng trên gác bếp.", "tip": "Một nguồn protein cực kỳ cô đặc và dai ngon, nhưng hàm lượng muối để bảo quản cũng rất đáng lưu tâm.",
        "toppings": { "tuongot": { "cal": 20, "name": "Chẩm chéo / Tương ớt" } }
    },
    "goibuoi": {
        "canonical_name": "Gỏi bưởi", "aliases": ["gỏi bưởi", "goi buoi"], "icon": "🥗", "category": "veggie", "tags": ["snack", "lunch", "miennam"],
        "cal": 150, "fact": "Tép bưởi chua ngọt mọng nước đánh thức vị giác hoàn hảo khi trộn cùng tôm thịt và tỏi phi.", "tip": "Món khai vị xuất sắc cho vòng eo thon gọn nhờ hàm lượng calo siêu thấp và enzyme đốt mỡ.",
        "toppings": { "tomthit": { "cal": 100, "name": "Tôm thịt luộc" }, "banhphong": { "cal": 80, "name": "Bánh phồng tôm" } }
    },
    "phokho": {
        "canonical_name": "Phở khô Gia Lai", "aliases": ["phở khô", "pho kho", "phở hai tô"], "icon": "🍜", "category": "noodle", "tags": ["breakfast", "lunch", "taynguyen"],
        "cal": 400, "fact": "Thường được mệnh danh là món phở hai tô với phần bánh phở trụng trộn tương đen và tô nước dùng ngọt lịm để riêng.", "tip": "Sợi phở khô dai giòn không bị nhão, tuy nhiên sốt tương đen trộn vào chứa rất nhiều đường và muối.",
        "toppings": { "nuocbeo": { "cal": 100, "name": "Nước béo" }, "thitbam": { "cal": 80, "name": "Thịt băm tỏi phi" } }
    },
    "chaoautau": {
        "canonical_name": "Cháo ấu tẩu", "aliases": ["cháo ấu tẩu", "chao au tau"], "icon": "🍲", "category": "rice", "tags": ["dinner", "taybac"],
        "cal": 350, "fact": "Củ ấu tẩu chứa độc tố mạnh được đồng bào vùng cao xử lý tài tình thành bài thuốc quý giải cảm và an thần.", "tip": "Vị đắng nghét đặc trưng ban đầu sẽ tan biến để lại hậu vị ngọt ngào thấm đẫm nơi cuống họng.",
        "toppings": { "trung": { "cal": 70, "name": "Trứng gà" } }
    },
    "cakhovudai": {
        "canonical_name": "Cá kho làng Vũ Đại", "aliases": ["cá kho làng vũ đại", "cá kho vũ đại", "ca kho"], "icon": "🍲", "category": "meat", "tags": ["lunch", "dinner", "bacbo"],
        "cal": 320, "fact": "Niêu cá trắm đen được vùi trong tro trấu ròng rã mười sáu tiếng đồng hồ để phần xương mềm rục như vôi.", "tip": "Gia vị riềng sả ngấm sâu vào từng thớ thịt mang lại vị mặn mòi, cần ăn kèm nhiều cơm trắng và rau luộc.",
        "toppings": { "thitba": { "cal": 150, "name": "Thịt ba chỉ kho cùng" } }
    },
    "keocudo": {
        "canonical_name": "Kẹo cu đơ", "aliases": ["kẹo cu đơ", "cu đơ", "keo cu do"], "icon": "🍘", "category": "streetfood", "tags": ["snack", "mientrung"],
        "cal": 420, "fact": "Hai lớp bánh tráng giòn kẹp chặt khối mật mía đặc quánh dính đầy những hạt đậu phộng bùi béo.", "tip": "Tổ hợp của đường và tinh bột nướng khiến món kẹo này sở hữu năng lượng rất khủng khiếp.",
        "toppings": {}
    },
    "banhdauxanh": {
        "canonical_name": "Bánh đậu xanh", "aliases": ["bánh đậu xanh", "banh dau xanh"], "icon": "🥮", "category": "streetfood", "tags": ["snack", "bacbo"],
        "cal": 450, "fact": "Khối đậu xanh nghiền mịn màng tan ngay trên đầu lưỡi, niềm tự hào của quê hương Hải Dương.", "tip": "Lượng đường và dầu ăn trộn lẫn trong bột đậu cực kỳ cao, bắt buộc phải nhâm nhi từ từ cùng trà xanh chát.",
        "toppings": {}
    },
    "banhdacua": {
        "canonical_name": "Bánh đa cua", "aliases": ["bánh đa cua", "banh da cua"], "icon": "🍜", "category": "noodle", "tags": ["lunch", "breakfast", "bacbo"],
        "cal": 400, "fact": "Sợi bánh đa đỏ dai sần sật nhuộm màu bã mía ngụp lặn trong nước dùng gạch cua đồng đậm đà.", "tip": "Món nước lèo thanh ngọt và ít béo này sẽ hoàn hảo hơn nếu bạn dặn bớt đi phần hành phi nổi trên mặt.",
        "toppings": { "chala": { "cal": 120, "name": "Chả lá lốt" }, "tom": { "cal": 50, "name": "Tôm lột" }, "moc": { "cal": 90, "name": "Mọc viên" } }
    },
    "chacathaclac": {
        "canonical_name": "Chả cá thác lác", "aliases": ["chả cá thác lác", "cha ca thac lac"], "icon": "🐟", "category": "meat", "tags": ["lunch", "dinner", "miennam"],
        "cal": 220, "fact": "Phần thịt cá được quết đều tay liên tục cho đến khi đạt độ dai giòn đàn hồi không loại cá nào sánh kịp.", "tip": "Chiên vàng trong chảo dầu sẽ đẩy calo lên cao, phương pháp nấu canh khổ qua hoặc nấu lẩu sẽ tốt hơn cho vóc dáng.",
        "toppings": { "chien": { "cal": 150, "name": "Chiên ngập dầu" } }
    },
    "thittraulalom": {
        "canonical_name": "Thịt trâu lá lồm", "aliases": ["thịt trâu lá lồm", "thit trau la lom"], "icon": "🍲", "category": "meat", "tags": ["lunch", "dinner", "taybac"],
        "cal": 280, "fact": "Vị chua thanh mộc mạc của lá lồm rừng làm mềm cấu trúc sợi cơ dai cứng của thịt trâu nguyên bản.", "tip": "Một nguồn cung cấp chất sắt dồi dào và hàm lượng mỡ rất thấp, cực kỳ phù hợp cho người tập luyện thể thao.",
        "toppings": {}
    },
    "gadongtao": {
        "canonical_name": "Gà Đông Tảo", "aliases": ["gà đông tảo", "ga dong tao"], "icon": "🍗", "category": "meat", "tags": ["dinner", "bacbo"],
        "cal": 300, "fact": "Giống gà tiến vua với cặp chân vảy rồng khổng lồ ẩn chứa lớp sụn giòn tan và phần da dày béo ngậy.", "tip": "Lớp da và sụn chân chứa lượng lớn collagen tự nhiên nhưng cũng mang theo không ít chất béo bão hòa.",
        "toppings": { "hamthuocbac": { "cal": 80, "name": "Hầm thuốc bắc" } }
    },
    "nemnuongninhhoa": {
        "canonical_name": "Nem nướng Ninh Hòa", "aliases": ["nem nướng ninh hòa", "nem nướng nha trang", "nem nuong"], "icon": "🌯", "category": "streetfood", "tags": ["lunch", "dinner", "mientrung"],
        "cal": 450, "fact": "Thanh thịt lụi nướng xèo xèo trên than hồng cuốn cùng bánh tráng giòn và các loại rau sống thanh mát.", "tip": "Chén nước chấm màu cam sền sệt rắc đậu phộng rang là linh hồn của món ăn nhưng cũng ngập tràn năng lượng.",
        "toppings": { "banhtrangchien": { "cal": 120, "name": "Bánh tráng chiên giòn" } }
    },
    "goicatrich": {
        "canonical_name": "Gỏi cá trích", "aliases": ["gỏi cá trích", "goi ca trich"], "icon": "🥗", "category": "seafood", "tags": ["lunch", "dinner", "miennam"],
        "cal": 250, "fact": "Từng lát cá trích Phú Quốc tươi rói tẩm ướp chanh ớt và phủ đầy dừa nạo nhai sần sật bùi béo.", "tip": "Món ăn cung cấp lượng omega-3 nguyên bản chưa qua chế biến nhiệt, nhưng cần cẩn thận nếu dạ dày bạn yếu.",
        "toppings": { "duanao": { "cal": 80, "name": "Dừa nạo" } }
    },
    "loncapnach": {
        "canonical_name": "Lợn cắp nách", "aliases": ["lợn cắp nách", "heo cắp nách", "heo bản"], "icon": "🥩", "category": "meat", "tags": ["dinner", "taybac"],
        "cal": 380, "fact": "Giống lợn lai thả rông trên sườn đồi với trọng lượng nhỏ bé nhưng phần thịt cực kỳ săn chắc và ngọt.", "tip": "Lớp da nướng giòn nhai rôm rốp mang lại cảm giác thích thú nhưng đi kèm lượng chất béo không hề nhỏ.",
        "toppings": { "quay": { "cal": 120, "name": "Quay nguyên con" } }
    },
    "traatiso": {
        "canonical_name": "Trà Atiso", "aliases": ["trà atiso", "tra atiso", "bông atiso"], "icon": "🍵", "category": "drink", "tags": ["drink", "healthy", "taynguyen"],
        "cal": 15, "fact": "Nước cốt hầm từ bông hoa Atiso Đà Lạt thanh mát có tác dụng thanh lọc gan và hỗ trợ giấc ngủ sâu.", "tip": "Thức uống cực kỳ lành mạnh và không chứa calo, trừ khi bạn nêm nếm thêm đường phèn để tạo ngọt.",
        "toppings": { "duongphen": { "cal": 40, "name": "Thêm đường phèn" } }
    },
    "vitquaylamocmat": {
        "canonical_name": "Vịt quay lá móc mật", "aliases": ["vịt quay lá móc mật", "vịt quay", "vit quay lạng sơn"], "icon": "🍗", "category": "meat", "tags": ["dinner", "taybac"],
        "cal": 450, "fact": "Lớp da vịt quay bóng nhẫy màu cánh gián bọc lấy phần thịt đẫm hương vị lá móc mật rừng cay the.", "tip": "Mỡ vịt chảy ra trong quá trình quay làm cho món ăn này trở nên vô cùng đậm đà nhưng cũng vượt rào calo.",
        "toppings": { "nuoccham": { "cal": 50, "name": "Nước tương pha mỡ vịt" } }
    },
    "thangco": {
        "canonical_name": "Thắng cố", "aliases": ["thắng cố", "thang co"], "icon": "🍲", "category": "meat", "tags": ["dinner", "taybac"],
        "cal": 500, "fact": "Món canh nội tạng ngựa nổi danh của chợ phiên Sa Pa được ninh cùng thảo quả và quế hồi nồng đậm.", "tip": "Phần nước dùng phủ đầy váng mỡ chứa đựng hàm lượng cholesterol ngất ngưởng, không dành cho người tim mạch yếu.",
        "toppings": {}
    },
    "supluon": {
        "canonical_name": "Súp lươn", "aliases": ["súp lươn", "sup luon", "súp lươn nghệ an"], "icon": "🍲", "category": "meat", "tags": ["breakfast", "lunch", "mientrung"],
        "cal": 250, "fact": "Thịt lươn xào lăn thấm đẫm sắc vàng của nghệ tươi ngụp lặn trong thứ nước dùng cay xé đặc trưng xứ Nghệ.", "tip": "Ăn kèm bánh mì hoặc bánh mướt sẽ tạo thành một bữa ăn sáng dồi dào năng lượng và cực kỳ ấm bụng.",
        "toppings": { "banhmi": { "cal": 240, "name": "Bánh mì ăn kèm" } }
    },
    "denui": {
        "canonical_name": "Thịt dê núi", "aliases": ["dê núi", "de nui", "dê ninh bình"], "icon": "🥩", "category": "meat", "tags": ["dinner", "bacbo"],
        "cal": 220, "fact": "Loài dê chăn thả leo trèo trên núi đá vôi cho ra lớp thịt nạc mỏng dính, săn chắc và lớp da giòn sần sật.", "tip": "Thịt dê có hàm lượng mỡ thấp hơn thịt bò và heo. Dê tái chanh là lựa chọn thưởng thức thanh đạm nhất.",
        "toppings": { "tuongban": { "cal": 30, "name": "Tương bần" } }
    },
    "comchay": {
        "canonical_name": "Cơm cháy", "aliases": ["cơm cháy", "com chay", "cơm cháy chà bông"], "icon": "🍘", "category": "streetfood", "tags": ["snack", "bacbo", "miennam"],
        "cal": 400, "fact": "Mảng cơm phơi khô chiên giòn tan phủ ngập lớp chà bông mằn mặn và mỡ hành thơm nức mũi.", "tip": "Cơm sấy chiên ngập dầu hút mỡ cực mạnh, làm vọt chỉ số năng lượng lên mức ngang ngửa một bữa ăn chính.",
        "toppings": { "chabong": { "cal": 50, "name": "Chà bông" }, "mohanh": { "cal": 80, "name": "Mỡ hành" } }
    },
    "banhcan": {
        "canonical_name": "Bánh căn", "aliases": ["bánh căn", "banh can"], "icon": "🥞", "category": "streetfood", "tags": ["breakfast", "snack", "mientrung"],
        "cal": 300, "fact": "Những chiếc khuôn đất nung đúc ra mẻ bánh bột gạo nhỏ nhắn cháy xém không hề sử dụng đến một giọt dầu.", "tip": "Do không chiên dầu nên bánh căn rất nhẹ bụng, nhưng chén mắm nêm xíu mại đi kèm lại nạp vào kha khá calo.",
        "toppings": { "xiumai": { "cal": 150, "name": "Viên xíu mại" }, "trungcut": { "cal": 45, "name": "Trứng cút" } }
    },
    "comnam": {
        "canonical_name": "Cơm nắm", "aliases": ["cơm nắm", "com nam", "cơm nắm muối vừng"], "icon": "🍙", "category": "rice", "tags": ["snack", "breakfast", "bacbo"],
        "cal": 200, "fact": "Khối cơm nén chặt dẻo thơm mang theo hành trang của người nông dân ra đồng mộc mạc và no lâu.", "tip": "Muối vừng đậu phộng cung cấp lượng chất béo thực vật hoàn hảo bổ sung cho khối tinh bột đặc này.",
        "toppings": { "muoivung": { "cal": 50, "name": "Muối vừng" } }
    },
    "kimbap": {
        "canonical_name": "Cơm cuộn Hàn Quốc", "aliases": ["cơm cuộn", "kimbap", "gimbap"], "icon": "🍙", "category": "rice", "tags": ["lunch", "snack", "quocte"],
        "cal": 350, "fact": "Rong biển cuộn chặt lớp cơm trộn dầu mè cùng với xúc xích, trứng chiên và củ cải muối giòn tan.", "tip": "Một thanh kimbap hoàn chỉnh mang lại tỷ lệ dinh dưỡng rất cân bằng, tiện lợi mang theo cho những chuyến đi.",
        "toppings": { "mayonnaise": { "cal": 100, "name": "Sốt Mayonnaise" } }
    },
    "sushi": {
        "canonical_name": "Sushi", "aliases": ["sushi", "susi", "cơm cuộn cá hồi"], "icon": "🍣", "category": "rice", "tags": ["lunch", "dinner", "quocte"],
        "cal": 300, "fact": "Lát hải sản tươi sống phủ lên nắm cơm nhỏ nhắn tẩm ướp giấm chua thanh tao của nghệ nhân Nhật Bản.", "tip": "Lựa chọn sushi cá hồi hoặc cá ngừ sẽ cung cấp lượng omega-3 dồi dào, hãy cẩn thận với loại sushi chiên giòn.",
        "toppings": { "wasabi": { "cal": 10, "name": "Mù tạt Wasabi" }, "soysauce": { "cal": 15, "name": "Nước tương Nhật" } }
    },
    "cangudaiDuong": {
        "canonical_name": "Cá ngừ đại dương", "aliases": ["cá ngừ đại dương", "ca ngu dai duong", "mắt cá ngừ"], "icon": "🐟", "category": "seafood", "tags": ["dinner", "mientrung"],
        "cal": 180, "fact": "Thớ thịt cá đỏ âu như thịt bò chứa đựng nguồn vi chất vô cùng phong phú từ đại dương sâu thẳm Phú Yên.", "tip": "Mắt cá ngừ chưng thố đất là đặc sản trứ danh nhưng phần mỡ quanh mắt chứa hàm lượng lipid rất lớn.",
        "toppings": { "mustard": { "cal": 10, "name": "Mù tạt" } }
    },
    "laucakhoai": {
        "canonical_name": "Lẩu cá khoai", "aliases": ["lẩu cá khoai", "lau ca khoai"], "icon": "🍲", "category": "seafood", "tags": ["dinner", "mientrung"],
        "cal": 350, "fact": "Thân cá mềm nhũn trong suốt tan ngay trên đầu lưỡi khi vừa thả vào nồi nước lẩu cà chua thanh mát.", "tip": "Loại cá này gần như không có chất béo, làm cho nồi lẩu trở thành một lựa chọn giữ dáng vô cùng tuyệt vời.",
        "toppings": { "bun": { "cal": 150, "name": "Bún tươi" } }
    },
    "chamuc": {
        "canonical_name": "Chả mực Hạ Long", "aliases": ["chả mực", "cha muc", "chả mực hạ long"], "icon": "🦑", "category": "seafood", "tags": ["lunch", "dinner", "bacbo"],
        "cal": 280, "fact": "Từng miếng mực tươi được giã tay nhuyễn mịn tạo nên độ giòn sật đặc trưng không bị bở nát.", "tip": "Lớp vỏ chiên vàng ươm ngậm khá nhiều dầu, bạn nên ăn kèm với xôi trắng hoặc bánh cuốn để cân bằng.",
        "toppings": { "xoi": { "cal": 200, "name": "Xôi nếp" } }
    },
    "bunhen": {
        "canonical_name": "Bún hến", "aliases": ["bún hến", "cơm hến", "bun hen"], "icon": "🍜", "category": "noodle", "tags": ["lunch", "breakfast", "mientrung"],
        "cal": 320, "fact": "Nhóm nguyên liệu phức tạp hòa quyện từ hến xào cay, tóp mỡ, đậu phộng, ruốc và thân chuối non.", "tip": "Tô bún có kích thước nhỏ nhắn thanh cảnh nhưng chén nước hến đi kèm lại sở hữu hương vị mặn mà đậm đà.",
        "toppings": { "topmo": { "cal": 100, "name": "Tóp mỡ giòn" }, "daophong": { "cal": 50, "name": "Đậu phộng rang" } }
    },
    "xoingusac": {
        "canonical_name": "Xôi ngũ sắc", "aliases": ["xôi ngũ sắc", "xoi ngu sac"], "icon": "🍚", "category": "rice", "tags": ["breakfast", "taybac"],
        "cal": 400, "fact": "Năm dải màu rực rỡ được nhuộm hoàn toàn bằng các loại lá rừng tự nhiên an toàn tuyệt đối.", "tip": "Hạt nếp nương dẻo quánh mang lại nguồn năng lượng lâu dài, thích hợp cho một ngày lao động tiêu hao thể lực.",
        "toppings": {}
    },
    "tancuong": {
        "canonical_name": "Trà Tân Cương", "aliases": ["trà tân cương", "trà thái nguyên", "tra xanh"], "icon": "🍵", "category": "drink", "tags": ["drink", "bacbo"],
        "cal": 2, "fact": "Lá trà móc câu mang lại làn nước xanh trong trẻo với vị chát nhè nhẹ nhường chỗ cho hậu ngọt sâu thẳm.", "tip": "Một phương thuốc thanh lọc tâm hồn không chứa calo, dồi dào chất chống lão hóa tự nhiên bảo vệ tế bào.",
        "toppings": {}
    },
    "nemchua": {
        "canonical_name": "Nem chua", "aliases": ["nem chua", "nem chua thanh hóa"], "icon": "🥓", "category": "streetfood", "tags": ["snack", "mientrung"],
        "cal": 130, "fact": "Thịt heo lên men tự nhiên gói trong lá chuối mang vị chua thanh, giòn sần sật của những sợi bì heo tước mỏng.", "tip": "Lượng vi khuẩn có lợi rất tốt cho đường ruột, tuy nhiên việc dùng thịt sống đòi hỏi nguồn gốc nguyên liệu cực kỳ an toàn.",
        "toppings": { "tuongot": { "cal": 15, "name": "Tương ớt" } }
    },
    "banhtrungkien": {
        "canonical_name": "Bánh trứng kiến", "aliases": ["bánh trứng kiến", "banh trung kien"], "icon": "🥮", "category": "streetfood", "tags": ["snack", "taybac"],
        "cal": 280, "fact": "Trứng kiến đen rừng béo ngậy được xào thơm nức mũi làm nhân cho chiếc bánh nếp gói lá vả độc đáo.", "tip": "Nguồn đạm từ côn trùng vô cùng quý giá và ít mỡ bão hòa, nhưng những ai có cơ địa dị ứng nên thận trọng.",
        "toppings": {}
    },
    "cathinh": {
        "canonical_name": "Cá thính", "aliases": ["cá thính", "ca thinh", "cá thính lập thạch"], "icon": "🐟", "category": "meat", "tags": ["dinner", "bacbo"],
        "cal": 250, "fact": "Thịt cá được ướp muối và bột ngô rang thơm ủ men lâu ngày tạo ra thứ hương vị chua mặn đưa cơm kinh điển.", "tip": "Hàm lượng muối để bảo quản cá là rất lớn, không nên tiêu thụ lượng nhiều trong một bữa ăn để bảo vệ thận.",
        "toppings": {}
    },
    "xoineptule": {
        "canonical_name": "Xôi nếp Tú Lệ", "aliases": ["xôi nếp tú lệ", "xôi tú lệ", "xoi nep"], "icon": "🍚", "category": "rice", "tags": ["breakfast", "taybac"],
        "cal": 380, "fact": "Hạt nếp nổi danh vùng Tây Bắc căng mẩy, bóng bẩy và tỏa mùi thơm ngào ngạt ngay cả khi chưa nấu.", "tip": "Xôi đồ lên không cần nêm nếm hay thêm mỡ hành cũng đã đủ độ dẻo ngọt làm say đắm lòng người.",
        "toppings": { "thitnuong": { "cal": 180, "name": "Thịt nướng xiên" } }
    },
    "calinhkhomia": {
        "canonical_name": "Cá linh kho mía", "aliases": ["cá linh kho mía", "ca linh"], "icon": "🍲", "category": "meat", "tags": ["lunch", "dinner", "miennam"],
        "cal": 280, "fact": "Từng con cá bé xíu mềm rục từ thịt tới xương hòa quyện cùng vị ngọt dịu dàng của những khẩu mía chẻ.", "tip": "Thịt cá linh đầu mùa nước nổi mang theo lớp mỡ bụng béo ngậy chứa nhiều omega-3 hoàn toàn tự nhiên.",
        "toppings": {}
    },
    "chuotdongnuonglu": {
        "canonical_name": "Chuột đồng nướng lu", "aliases": ["chuột đồng nướng lu", "chuột đồng", "chuot dong"], "icon": "🥩", "category": "meat", "tags": ["dinner", "miennam"],
        "cal": 350, "fact": "Khối thịt dai ngon, săn chắc từ loài gặm nhấm chỉ ăn lúa mạch được nướng xém vàng rực rỡ trong lu sành.", "tip": "Món ăn đồng quê cung cấp lượng đạm cao và lớp da giòn rụm béo ngậy khó cưỡng đối với dân sành nhậu.",
        "toppings": {}
    },
    "laumam": {
        "canonical_name": "Lẩu mắm", "aliases": ["lẩu mắm", "lau mam"], "icon": "🍲", "category": "noodle", "tags": ["dinner", "miennam"],
        "cal": 550, "fact": "Nồi lẩu quy tụ hàng chục loại rau đồng cỏ nội bao quanh thứ nước lèo nấu từ mắm cá sặc đậm đặc quyến rũ.", "tip": "Sự pha trộn của thịt quay, tôm mực và cá bông lau làm cho nồi lẩu trở thành một tổ hợp dinh dưỡng đồ sộ.",
        "toppings": { "heoquay": { "cal": 250, "name": "Heo quay" }, "haisan": { "cal": 100, "name": "Hải sản" } }
    },
    "dotchoaixaotoi": {
        "canonical_name": "Đọt choại xào tỏi", "aliases": ["đọt choại", "rau choại", "dot choai"], "icon": "🥗", "category": "veggie", "tags": ["lunch", "dinner", "miennam"],
        "cal": 90, "fact": "Mầm dương xỉ cuộn tròn giòn sần sật mọc hoang dại nơi bưng biền được xào thơm nức mũi cùng tỏi đập dập.", "tip": "Món rau thanh khiết chứa nhiều vi chất tự nhiên, bạn hãy giảm lượng dầu xào để giữ độ lành mạnh tuyệt đối.",
        "toppings": {}
    },
    "carokhoto": {
        "canonical_name": "Cá rô kho tộ", "aliases": ["cá rô kho tộ", "ca ro kho to"], "icon": "🍲", "category": "meat", "tags": ["lunch", "dinner", "miennam"],
        "cal": 250, "fact": "Thịt cá rô đồng săn chắc thấm đẫm lớp nước màu keo đặc sánh kẹo lại dưới sức nóng của chiếc tộ đất.", "tip": "Nước kho cá tuy đậm đà đưa cơm nhưng lại là bẫy muối và đường, hãy tém tay khi chan vào bát cơm trắng.",
        "toppings": { "topmo": { "cal": 100, "name": "Tóp mỡ" } }
    },
    "canhtaptang": {
        "canonical_name": "Canh tập tàng", "aliases": ["canh tập tàng", "canh tap tang"], "icon": "🥗", "category": "veggie", "tags": ["lunch", "dinner", "miennam", "mientrung"],
        "cal": 70, "fact": "Bát canh dân dã nhặt nhạnh từ dăm ba loại rau dại mọc lộn xộn quanh rào tơi ngọt lịm nước luộc tôm khô.", "tip": "Phương thuốc làm dịu hệ tiêu hóa xuất sắc cung cấp một mạng lưới chất xơ đa dạng không gì sánh bằng.",
        "toppings": {}
    },
    "thitlonsuoichua": {
        "canonical_name": "Thịt lợn muối chua", "aliases": ["thịt lợn muối chua", "thịt muối chua", "thit lon muoi"], "icon": "🥩", "category": "meat", "tags": ["dinner", "taybac"],
        "cal": 350, "fact": "Thịt heo thái mỏng vùi lấp trong lớp thính ngô ủ lên men tự nhiên mang vị chua mặn kích thích tột độ.", "tip": "Quá trình lên men tạo ra nhiều lợi khuẩn, song phần thịt ba chỉ béo ngậy vẫn chứa đựng rất nhiều lipid.",
        "toppings": {}
    },
    "ganuongcomlam": {
        "canonical_name": "Gà nướng cơm lam", "aliases": ["gà nướng cơm lam", "ga nuong com lam"], "icon": "🍗", "category": "rice", "tags": ["dinner", "taynguyen"],
        "cal": 650, "fact": "Thịt gà bản nướng xém cạnh ăn cùng ống cơm lam dẻo quánh thấm đẫm hương vị tinh khiết của ống tre rừng.", "tip": "Gạo nếp nén chặt trong ống tre mang lại độ đậm đặc carbohydrate rất lớn, dễ làm bạn no cứng bụng nhanh chóng.",
        "toppings": { "muoivung": { "cal": 50, "name": "Muối vừng đậu phộng" } }
    },
    "cadang": {
        "canonical_name": "Cà đắng", "aliases": ["cà đắng", "ca dang"], "icon": "🥗", "category": "veggie", "tags": ["lunch", "dinner", "taynguyen"],
        "cal": 60, "fact": "Quả cà nhỏ mang vị đắng gắt lúc đầu nhưng nhai kỹ lại tiết ra vị ngọt lạ lùng đặc trưng của núi rừng.", "tip": "Thường được um cùng cá khô hay thịt ba rọi, hãy cẩn trọng lượng mỡ tiết ra từ phần thịt nấu kèm.",
        "toppings": { "thitba": { "cal": 150, "name": "Thịt ba rọi" } }
    },
    "canhkhoqua": {
        "canonical_name": "Canh khổ qua nhồi thịt", "aliases": ["canh khổ qua", "khổ qua nhồi thịt", "canh kho qua"], "icon": "🍲", "category": "veggie", "tags": ["lunch", "dinner", "miennam"],
        "cal": 150, "fact": "Món canh ngày tết mang ý nghĩa đẩy lùi cái khổ, sở hữu dược tính làm mát cơ thể và ổn định đường huyết.", "tip": "Phần nhân thịt băm mộc nhĩ cung cấp lượng protein vừa vặn để hoàn thiện một bữa ăn cân bằng dưỡng chất.",
        "toppings": {}
    },
    "cari": {
        "canonical_name": "Cà ri gà", "aliases": ["cà ri", "ca ri", "cà ri gà"], "icon": "🍲", "category": "meat", "tags": ["lunch", "dinner", "miennam", "quocte"],
        "cal": 450, "fact": "Thịt gà và khoai lang ngụp lặn trong biển nước lèo vàng ươm tỏa mùi hương đặc trưng của gia vị Ấn Độ.", "tip": "Chén nước cốt dừa dội vào cuối quy trình nấu là nguyên nhân đẩy lượng calo bão hòa của bát cà ri lên đỉnh điểm.",
        "toppings": { "banhmi": { "cal": 240, "name": "Bánh mì" }, "bun": { "cal": 150, "name": "Bún tươi" } }
    },
    "luoivit": {
        "canonical_name": "Lưỡi vịt", "aliases": ["lưỡi vịt", "luoi vit", "lưỡi vịt sapo"], "icon": "🍗", "category": "streetfood", "tags": ["snack", "dinner"],
        "cal": 280, "fact": "Phần sụn ở giữa chiếc lưỡi mềm mang lại độ giòn sần sật cực kỳ đưa miệng trên bàn nhậu.", "tip": "Lưỡi vịt rang muối hay khìa nước dừa đều sử dụng rất nhiều gia vị mặn ngọt khiến bạn khó lòng dừng đũa.",
        "toppings": {}
    },
    "changarutxuong": {
        "canonical_name": "Chân gà rút xương", "aliases": ["chân gà rút xương", "chan ga rut xuong"], "icon": "🍗", "category": "streetfood", "tags": ["snack"],
        "cal": 200, "fact": "Được lọc bỏ phần xương vướng víu chỉ giữ lại lớp gân và da sần sật bóp trộn cùng cóc non chua ngọt.", "tip": "Đây là khối collagen dồi dào nhưng bản chất lớp da gà cũng tích trữ một mạng lưới chất béo tương đối dày.",
        "toppings": {}
    },
    "cakeonuong": {
        "canonical_name": "Cá kèo nướng muối ớt", "aliases": ["cá kèo nướng", "cá kèo", "ca keo"], "icon": "🐟", "category": "meat", "tags": ["dinner", "miennam"],
        "cal": 180, "fact": "Từng con cá bằng ngón tay nướng xém rực rỡ, thịt mềm ngọt và phần ruột đắng nhẹ quyến rũ kỳ lạ.", "tip": "Lượng calo rất lý tưởng cho một buổi tối nhẹ nhàng, chỉ cần đừng chấm quá nhiều mắm me đường.",
        "toppings": { "mamme": { "cal": 40, "name": "Mắm me" } }
    },
    
    // ======== CÁC MÓN SOUP & ĐẬU HŨ & RAU (SOUPS, TOFU, VEGGIES) ========
    "canhbido": {
        "canonical_name": "Canh bí đỏ", "aliases": ["canh bí đỏ", "canh bi do", "bí đỏ thịt băm"], "icon": "🍲", "category": "veggie", "tags": ["lunch", "dinner"],
        "cal": 110, "fact": "Màu vàng cam rực rỡ của bí đỏ báo hiệu lượng beta-carotene dồi dào rất tốt cho đôi mắt và não bộ.", "tip": "Khối bí nấu nhừ tơi mềm mang lại độ ngọt tự nhiên mà không cần đến muỗng bột ngọt nào.",
        "toppings": {}
    },
    "canhrongbien": {
        "canonical_name": "Canh rong biển", "aliases": ["canh rong biển", "canh rong bien", "soup miso"], "icon": "🍲", "category": "veggie", "tags": ["lunch", "dinner", "quocte"],
        "cal": 65, "fact": "Vài lá rong biển bung nở mang theo kho tàng i-ốt quan trọng phục vụ cho hoạt động của tuyến giáp.", "tip": "Nồi canh giải nhiệt xuất sắc, siêu ít calo, cực kỳ hoàn hảo để khép lại một bữa ăn nhẹ nhàng.",
        "toppings": { "dauhu": { "cal": 40, "name": "Đậu hũ non" } }
    },
    "canhmongtoi": {
        "canonical_name": "Canh mồng tơi", "aliases": ["canh mồng tơi", "canh mong toi", "canh cua mồng tơi"], "icon": "🍲", "category": "veggie", "tags": ["lunch", "dinner", "bacbo"],
        "cal": 80, "fact": "Lớp nhớt tự nhiên của mồng tơi hoạt động như một loại dầu xoa bóp trơn tru cho hệ thống đường ruột.", "tip": "Nấu cùng gạch cua đồng giã nát sẽ cung cấp cho bạn một luồng canxi vô cùng mạnh mẽ.",
        "toppings": { "cua": { "cal": 60, "name": "Gạch cua đồng" } }
    },
    "canhrauday": {
        "canonical_name": "Canh rau đay", "aliases": ["canh rau đay", "canh rau day"], "icon": "🍲", "category": "veggie", "tags": ["lunch", "dinner", "bacbo"],
        "cal": 70, "fact": "Sở hữu hương vị ngai ngái đặc trưng giải nhiệt thần tốc xua tan cơn oi bức của mùa hè phương Bắc.", "tip": "Rau đay kết hợp với quả mướp hương cắt lát là bộ đôi không thể tách rời trong mâm cơm truyền thống.",
        "toppings": {}
    },
    "canhrauden": {
        "canonical_name": "Canh rau dền", "aliases": ["canh rau dền", "canh rau den"], "icon": "🍲", "category": "veggie", "tags": ["lunch", "dinner"],
        "cal": 60, "fact": "Nồi nước canh màu đỏ tía đẹp mắt giải phóng ra nguồn chất sắt thực vật phong phú hiếm thấy.", "tip": "Luộc vừa chín tới sẽ giữ lại cấu trúc vitamin nguyên vẹn, đừng để nồi canh sôi sùng sục quá lâu.",
        "toppings": {}
    },
    "canhcaiboxoi": {
        "canonical_name": "Canh cải bó xôi", "aliases": ["canh cải bó xôi", "canh cai bo xoi", "rau bina"], "icon": "🍲", "category": "veggie", "tags": ["lunch", "dinner"],
        "cal": 50, "fact": "Vua của các loài rau ăn lá với hàm lượng magie, sắt và axit folic bảo vệ hệ thống thần kinh.", "tip": "Ăn kèm một món chứa vitamin C như cà chua sẽ giúp cơ thể bòn rút triệt để lượng sắt từ lá cải.",
        "toppings": {}
    },
    "canhbongcai": {
        "canonical_name": "Canh bông cải xanh", "aliases": ["canh bông cải", "canh súp lơ", "canh bong cai"], "icon": "🍲", "category": "veggie", "tags": ["lunch", "dinner"],
        "cal": 55, "fact": "Những khối súp lơ giòn sật chứa hợp chất sulforaphane tiêu diệt các tế bào viêm nhiễm mầm mống.", "tip": "Món canh này nấu cùng sườn non hoặc tôm bóc vỏ sẽ cho ra hương vị nước lèo vô cùng thanh khiết.",
        "toppings": { "tom": { "cal": 50, "name": "Tôm băm" } }
    },
    "trunghap": {
        "canonical_name": "Trứng hấp", "aliases": ["trứng hấp", "trung hap"], "icon": "🥚", "category": "meat", "tags": ["lunch", "dinner", "breakfast"],
        "cal": 120, "fact": "Bát trứng đánh bông mịn màng rung rinh núng nính tan ngay vào cuống họng nhẹ tựa như mây.", "tip": "Phương pháp hấp cách thủy bảo toàn trọn vẹn mạch protein hoàn chỉnh mà không vướng phải một giọt dầu.",
        "toppings": { "thitbam": { "cal": 80, "name": "Thịt băm" } }
    },
    "dauhu": {
        "canonical_name": "Đậu hũ luộc/non", "aliases": ["đậu hũ", "đậu phụ", "đậu hũ non", "tofu"], "icon": "🧊", "category": "veggie", "tags": ["lunch", "dinner", "veggie"],
        "cal": 76, "fact": "Khối đạm thực vật nguyên bản thuần khiết chiết xuất từ tinh chất hạt đậu nành nghiền.", "tip": "Thay thế thịt đỏ bằng khối đậu hũ trong vài bữa ăn sẽ giúp tim mạch của bạn thở phào nhẹ nhõm.",
        "toppings": {}
    },
    "dauhukho": {
        "canonical_name": "Đậu hũ kho nấm", "aliases": ["đậu hũ kho", "dau hu kho", "đậu hũ kho tộ"], "icon": "🥘", "category": "veggie", "tags": ["lunch", "dinner", "veggie"],
        "cal": 160, "fact": "Những viên đậu hũ xốp thấm đẫm nước tương đen óng ả sóng sánh cùng nấm đông cô dai giòn.", "tip": "Một món mặn xuất sắc cho người ăn chay nhưng hãy cẩn thận lượng muối nêm nếm trong nước kho tộ.",
        "toppings": { "nam": { "cal": 30, "name": "Nấm rơm/đông cô" } }
    },
    "dauhusotca": {
        "canonical_name": "Đậu hũ sốt cà chua", "aliases": ["đậu hũ sốt cà", "dau hu sot ca"], "icon": "🥘", "category": "veggie", "tags": ["lunch", "dinner", "veggie"],
        "cal": 200, "fact": "Màu đỏ rực rỡ của cà chua xào nhuyễn bao bọc lấy từng miếng đậu hũ chiên vàng ươm các mặt.", "tip": "Lượng calo tăng vọt chủ yếu nằm ở khâu chiên ngập dầu viên đậu hũ trước khi bỏ vào nồi sốt cà.",
        "toppings": { "thitbam": { "cal": 80, "name": "Thịt heo băm" } }
    },
    "raumuong": {
        "canonical_name": "Rau muống xào tỏi", "aliases": ["rau muống xào tỏi", "rau muống", "rau muong xao"], "icon": "🥗", "category": "veggie", "tags": ["lunch", "dinner"],
        "cal": 120, "fact": "Món rau quốc dân xanh mướt giòn rụm bóng bẩy lớp dầu bóng loáng dậy mùi tỏi đập dập thơm lừng.", "tip": "Lượng dầu hào và dầu ăn tưới lên chảo khá hào phóng, nếu khắt khe hãy chọn phiên bản luộc chấm tương.",
        "toppings": {}
    }
};

// =======================================================
// THUẬT TOÁN TÌM KIẾM MỜ (FUZZY SEARCH ĐỈNH CAO)
// Tối ưu hóa ghép chữ: Tìm độ dài khớp lớn nhất (Longest Token Matching)
// =======================================================
function removeAccents(str) { 
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().trim(); 
}

function capitalize(s) { 
    return s && s[0].toUpperCase() + s.slice(1); 
}

function parseFoodInput(rawInput) {
    if (!rawInput || rawInput.trim() === "") return null;
    let normInput = removeAccents(rawInput);
    
    let bestMatchKey = null;
    let maxScore = 0;

    for (let key in globalFoodDB) {
        if(key === "default") continue;
        let aliases = globalFoodDB[key].aliases;
        
        for (let alias of aliases) {
            let nAlias = removeAccents(alias);
            let regex = new RegExp("(^|\\s)" + nAlias + "(\\s|$)");
            if (regex.test(normInput)) {
                if (nAlias.length > maxScore) {
                    maxScore = nAlias.length;
                    bestMatchKey = key;
                }
            }
        }
    }
    
    if (!bestMatchKey) return null;
    
    let foodData = globalFoodDB[bestMatchKey];
    let totalCal = foodData.cal;
    let detectedToppings = [];

    if (foodData.toppings) {
        for (let topKey in foodData.toppings) {
            let topNameNorm = removeAccents(foodData.toppings[topKey].name);
            if (normInput.includes(topNameNorm) || normInput.includes(removeAccents(topKey))) {
                totalCal += foodData.toppings[topKey].cal;
                detectedToppings.push(foodData.toppings[topKey].name);
            }
        }
    }

    let displayName = foodData.canonical_name;
    if (detectedToppings.length > 0) displayName += " (+ " + detectedToppings.join(", ") + ")";

    return { 
        key: bestMatchKey, 
        baseName: displayName, 
        baseCal: foodData.cal, 
        fact: foodData.fact, 
        tip: foodData.tip, 
        toppings: foodData.toppings,
        icon: foodData.icon || "🍽️",
        category: foodData.category,
        tags: foodData.tags
    };
}

// =======================================================
// GIAO DIỆN BỘ LỌC KÉP (CATEGORY + REGION FILTER)
// =======================================================
let currentCategoryFilter = 'all';
let currentRegionFilter = 'all';

function openCategoryFilter() {
    document.getElementById('category-filter-modal').classList.add('active');
    applyFilters();
}

function closeCategoryFilter() {
    document.getElementById('category-filter-modal').classList.remove('active');
}

function filterCategory(category) {
    currentCategoryFilter = category;
    let pills = document.querySelectorAll('.cat-pill');
    pills.forEach(p => p.classList.remove('active'));
    event.currentTarget.classList.add('active');
    applyFilters();
}

function filterRegion(region) {
    currentRegionFilter = region;
    let pills = document.querySelectorAll('.reg-pill');
    pills.forEach(p => p.classList.remove('active'));
    event.currentTarget.classList.add('active');
    applyFilters();
}

function applyFilters() {
    let listEl = document.getElementById('filtered-food-list');
    listEl.innerHTML = '';

    let sortedKeys = Object.keys(globalFoodDB).filter(k => k !== "default").sort((a, b) => globalFoodDB[a].canonical_name.localeCompare(globalFoodDB[b].canonical_name));

    let html = "";
    for (let key of sortedKeys) {
        let item = globalFoodDB[key];
        
        // 1. Check Category
        let matchCat = false;
        if (currentCategoryFilter === 'all') matchCat = true;
        else if (currentCategoryFilter === 'seafood' && item.category === 'seafood') matchCat = true;
        else if (currentCategoryFilter === 'noodle' && item.category === 'noodle') matchCat = true;
        else if (currentCategoryFilter === 'rice' && item.category === 'rice') matchCat = true;
        else if (currentCategoryFilter === 'streetfood' && item.category === 'streetfood') matchCat = true;
        else if (currentCategoryFilter === 'drink' && item.category === 'drink') matchCat = true;
        else if (currentCategoryFilter === 'veggie' && item.category === 'veggie') matchCat = true;
        else if (currentCategoryFilter === 'meat' && item.category === 'meat') matchCat = true;

        // 2. Check Region
        let matchReg = false;
        if (currentRegionFilter === 'all') matchReg = true;
        else if (item.tags.includes(currentRegionFilter)) matchReg = true;

        if (matchCat && matchReg) {
            html += `
            <div class="meal-card" style="margin-bottom: 8px; cursor: pointer; border: 1px solid #E2E5EA;" onclick="selectFoodFromFilter('${item.aliases[0]}')">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <div style="font-size: 30px;">${item.icon || "🍽️"}</div>
                    <div>
                        <span class="meal-name" style="font-size: 16px;">${item.canonical_name}</span>
                        <div style="font-size: 13px; color: #888; margin-top: 3px;">~${item.cal} Kcal</div>
                    </div>
                </div>
                <i class="fas fa-plus-circle" style="color: var(--primary); font-size: 20px;"></i>
            </div>
            `;
        }
    }
    
    if(html === "") {
        html = `<div style="text-align:center; padding: 20px; color:#888; font-style:italic;">Không tìm thấy món ăn phù hợp với bộ lọc.</div>`;
    }
    
    listEl.innerHTML = html;
}

function selectFoodFromFilter(foodName) {
    closeCategoryFilter();
    document.getElementById('meal-input').value = capitalize(foodName);
    analyzeMeal();
}

// =======================================================
// HỆ THỐNG ĐIỀU HƯỚNG BẢO TOÀN NGĂN XẾP
// =======================================================
let navHistory = [];

function goto(id) {
    let activeScreen = document.querySelector('.screen.active');
    let targetIndex = navHistory.indexOf(id);
    if (targetIndex !== -1) {
        navHistory = navHistory.slice(0, targetIndex);
    } else if (activeScreen && activeScreen.id !== id) {
        navHistory.push(activeScreen.id); 
    }
    document.querySelectorAll('.screen').forEach(e => e.classList.remove('active'));
    document.getElementById(id).classList.add('active');
    
    if(id === 'screen-history') renderRealCalendar();
    if(id === 'screen-user') renderProfileUI();
    if(id === 'screen-info-edit') loadProfileToEditForm();
    if(id === 'screen-plan') initPlanScreen();
}

function goBack() {
    if (navHistory.length > 0) {
        let prevScreen = navHistory.pop(); 
        document.querySelectorAll('.screen').forEach(e => e.classList.remove('active'));
        document.getElementById(prevScreen).classList.add('active');
    }
}

// Chức năng vuốt lùi màn hình
let touchstartX = 0; let touchstartY = 0; let touchendX = 0; let touchendY = 0;
const appContainer = document.getElementById('app-container');
appContainer.addEventListener('touchstart', function(event) { touchstartX = event.changedTouches[0].screenX; touchstartY = event.changedTouches[0].screenY; }, false);
appContainer.addEventListener('touchend', function(event) {
    touchendX = event.changedTouches[0].screenX; touchendY = event.changedTouches[0].screenY;
    let swipeDistX = touchendX - touchstartX; let swipeDistY = Math.abs(touchendY - touchstartY);
    if (swipeDistX > 60 && swipeDistX > swipeDistY) { goBack(); }
}, false);

// =======================================================
// XỬ LÝ PROFILE, BMI, TDEE VÀ TARGET KCAL
// =======================================================
function getBMIData(height, weight) {
    let h_m = height / 100;
    let bmi = (weight / (h_m * h_m)).toFixed(1);
    let status = "";
    if (bmi < 18.5) status = "Thiếu cân";
    else if (bmi < 23) status = "Bình thường";
    else if (bmi < 25) status = "Thừa cân";
    else status = "Béo phì";
    return { bmi: bmi, status: status };
}

function getTargetKcal() {
    let bmr = 0;
    if (userProfile.gender === 'male') {
        bmr = (10 * userProfile.weight) + (6.25 * userProfile.height) - (5 * userProfile.age) + 5;
    } else {
        bmr = (10 * userProfile.weight) + (6.25 * userProfile.height) - (5 * userProfile.age) - 161;
    }
    let tdee = bmr * userProfile.activity;
    if (userProfile.goal === 'lose') return Math.round(tdee - 500);
    if (userProfile.goal === 'gain') return Math.round(tdee + 500);
    return Math.round(tdee);
}

function getGoalText() {
    if (userProfile.goal === 'lose') return "Giảm cân";
    if (userProfile.goal === 'gain') return "Tăng cân";
    return "Giữ cân";
}

function loadProfileToEditForm() {
    document.getElementById('edit-gender').value = userProfile.gender;
    document.getElementById('edit-age').value = userProfile.age;
    document.getElementById('edit-height-input').value = userProfile.height;
    document.getElementById('edit-weight-input').value = userProfile.weight;
    document.getElementById('edit-activity').value = userProfile.activity;
    document.getElementById('edit-goal').value = userProfile.goal;
}

function saveProfileData() {
    userProfile.gender = document.getElementById('edit-gender').value;
    userProfile.age = parseInt(document.getElementById('edit-age').value);
    userProfile.height = parseInt(document.getElementById('edit-height-input').value);
    userProfile.weight = parseInt(document.getElementById('edit-weight-input').value);
    userProfile.activity = parseFloat(document.getElementById('edit-activity').value);
    userProfile.goal = document.getElementById('edit-goal').value;
    saveProfileToLocal();
    goto('screen-user');
}

function renderProfileUI() {
    document.getElementById('u-height').innerText = userProfile.height + "cm";
    document.getElementById('u-weight').innerText = userProfile.weight + "kg";
    let bmiData = getBMIData(userProfile.height, userProfile.weight);
    document.getElementById('u-bmi').innerText = bmiData.bmi;
    document.getElementById('u-bmi-status').innerText = bmiData.status;
    document.getElementById('u-goal-text').innerText = "Mục tiêu: " + getGoalText();
    
    if (bmiData.bmi >= 23) { document.getElementById('u-bmi').style.color = "#FF8F00"; document.getElementById('u-bmi-status').style.color = "#FF8F00"; }
    else if (bmiData.bmi < 18.5) { document.getElementById('u-bmi').style.color = "#FF5252"; document.getElementById('u-bmi-status').style.color = "#FF5252"; }
    else { document.getElementById('u-bmi').style.color = "var(--primary)"; document.getElementById('u-bmi-status').style.color = "var(--primary)"; }
}

// =======================================================
// LỊCH SỬ CHỈ ĐỌC + LỜI NHẮN AI DỰA TRÊN BMI
// =======================================================
let currentMonth = new Date().getMonth(); 
let currentYear = new Date().getFullYear();
let selectedHistoryDateKey = ""; 

function changeMonth(step) {
    currentMonth += step;
    if (currentMonth < 0) {
        currentMonth = 11; currentYear--;
    } else if (currentMonth > 11) {
        currentMonth = 0; currentYear++;
    }
    renderRealCalendar();
}

function calculateDayTotals(dateKey) {
    let data = historyData[dateKey];
    if (!data) return { intake: 0, burn: 0, net: 0 };
    
    let intake = 0; let burn = 0;
    if (data.meals) data.meals.forEach(m => intake += m.cal);
    if (data.exercises) data.exercises.forEach(e => burn += e.cal);
    
    return { intake: intake, burn: burn, net: intake - burn };
}

function renderRealCalendar() {
    document.getElementById('cal-month-year').innerText = `Tháng ${currentMonth + 1} / ${currentYear}`;
    let firstDay = new Date(currentYear, currentMonth, 1).getDay(); 
    firstDay = firstDay === 0 ? 6 : firstDay - 1; 
    let daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    let c = document.getElementById('calendar'); c.innerHTML = '';
    for(let i = 0; i < firstDay; i++) c.innerHTML += `<div class="cal-day empty"></div>`;

    let totalNetMonth = 0; let goodDays = 0; let recordedDays = 0;
    let target = getTargetKcal();

    for(let i = 1; i <= daysInMonth; i++) {
        let dateKey = `${currentYear}-${currentMonth+1}-${i}`;
        let statusClass = ""; 
        
        let dayTotals = calculateDayTotals(dateKey);
        
        if (dayTotals.intake > 0 || dayTotals.burn > 0) {
            let tNet = dayTotals.net;
            totalNetMonth += tNet; recordedDays++;
            
            let diff = Math.abs(tNet - target);
            if (diff <= 200) { statusClass = "status-good"; goodDays++; }
            else if (tNet > target + 200) { statusClass = "status-bad"; }
            else { statusClass = "status-warning"; }
        }

        let d = document.createElement('div');
        d.className = 'cal-day ' + statusClass;
        d.innerText = i;
        if (dayTotals.intake > 0 || dayTotals.burn > 0) {
            d.onclick = () => openHistoryDetailReadOnly(dateKey, i);
        }
        c.appendChild(d);
    }

    let avg = recordedDays > 0 ? Math.round(totalNetMonth / recordedDays) : 0;
    document.getElementById('month-avg-cal').innerText = `${avg} Kcal`;
    document.getElementById('month-good-days').innerText = `${goodDays} ngày`;
}

function openHistoryDetailReadOnly(dateKey, dayNumber) {
    selectedHistoryDateKey = dateKey;
    document.getElementById('history-date-title').innerText = `Ngày ${dayNumber}/${currentMonth+1}`;
    
    let data = historyData[dateKey];
    let totals = calculateDayTotals(dateKey);
    
    document.getElementById('history-net-cal').innerText = totals.net;
    document.getElementById('history-intake-cal').innerText = totals.intake;
    document.getElementById('history-burn-cal').innerText = totals.burn;
    
    let listHTML = '';
    let allItems = [];
    if(data.meals) data.meals.forEach(m => allItems.push({type: 'meal', time: m.time, name: m.name, cal: m.cal, icon: m.icon || "🍽️"}));
    if(data.exercises) data.exercises.forEach(e => allItems.push({type: 'exercise', time: e.time, name: e.name, cal: e.cal, icon: e.icon || "fa-running"}));
    
    allItems.sort((a, b) => a.time.localeCompare(b.time));

    allItems.forEach((item) => {
        if (item.type === 'meal') {
            listHTML += `
            <div class="meal-card">
                <div style="font-size: 28px; margin-right: 15px;">${item.icon}</div>
                <div style="flex: 1;">
                    <span style="font-size:12px; color:#888; display:block; margin-bottom:3px;"><i class="fas fa-utensils"></i> ${item.time}</span>
                    <span class="meal-name">${item.name}</span>
                </div>
                <div class="meal-cal">+${item.cal} Kcal</div>
            </div>`;
        } else {
            listHTML += `
            <div class="exercise-card">
                <div class="exercise-name">
                    <i class="fas ${item.icon}"></i> 
                    <div>
                        <span style="font-size:12px; color:#E65100; opacity: 0.8; display:block; font-weight: normal; margin-bottom:2px;">${item.time}</span>
                        ${item.name}
                    </div>
                </div>
                <div class="exercise-cal">-${item.cal} Kcal</div>
            </div>`;
        }
    });
    document.getElementById('history-meal-list').innerHTML = listHTML;

    let target = getTargetKcal();
    let bmiData = getBMIData(userProfile.height, userProfile.weight);
    let diff = totals.net - target;
    let feedback = "";

    if (Math.abs(diff) <= 150) {
        feedback = `Thực nhận <b>${totals.net} Kcal</b>, rất sát với mục tiêu <b>${target} Kcal</b>. Giữ vững phong độ này để ${getGoalText().toLowerCase()} thành công nhé!`;
    } else if (diff > 150) {
        if (userProfile.goal === 'lose') feedback = `Bạn đang muốn giảm cân nhưng nạp lố <b>${diff} Kcal</b> rồi. Nhớ vận động thêm để đốt cháy calo thừa nhé!`;
        else if (userProfile.goal === 'gain') feedback = `Bạn nạp dư <b>${diff} Kcal</b>, rất tốt cho quá trình tăng cân. Chú ý tập kháng lực để tăng cơ bắp.`;
        else feedback = `Bạn nạp nhiều hơn mức giữ cân <b>${diff} Kcal</b>. Chú ý điều chỉnh lại vào ngày mai nhé.`;
    } else {
        if (userProfile.goal === 'lose') feedback = `Bạn nạp ít hơn mục tiêu <b>${Math.abs(diff)} Kcal</b>. Tốt cho giảm cân, nhưng đừng để cơ thể kiệt sức nhé.`;
        else feedback = `Hôm nay bạn nạp hơi ít năng lượng (thiếu <b>${Math.abs(diff)} Kcal</b>). Với chỉ số BMI ${bmiData.bmi} (${bmiData.status}), bạn cần bổ sung thêm!`;
    }
    document.getElementById('history-feedback-text').innerHTML = feedback;

    goto('screen-history-detail');
}

// =======================================================
// QUẢN LÝ THỰC ĐƠN (CHỈNH SỬA) VÀ TÍNH TOÁN KHOA HỌC
// =======================================================
let planDateObj = new Date();
let planDateKey = "";
let currentInputTime = "12:00";

function formatDateDisplay(d) {
    let day = String(d.getDate()).padStart(2, '0');
    let month = String(d.getMonth() + 1).padStart(2, '0');
    let year = d.getFullYear();
    let today = new Date();
    if(d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear()) return `Hôm nay, ${day}/${month}`;
    return `${day}/${month}/${year}`;
}

function syncPlanDate(val) {
    if(val) { planDateObj = new Date(val); initPlanScreen(false); }
}

function changePlanDate(step) {
    planDateObj.setDate(planDateObj.getDate() + step);
    initPlanScreen(false);
}

function initPlanScreen(resetDate = true) {
    if(resetDate) planDateObj = new Date();
    planDateKey = `${planDateObj.getFullYear()}-${planDateObj.getMonth()+1}-${planDateObj.getDate()}`;
    
    document.getElementById('plan-date-text').innerText = formatDateDisplay(planDateObj);
    let strY = planDateObj.getFullYear();
    let strM = String(planDateObj.getMonth() + 1).padStart(2, '0');
    let strD = String(planDateObj.getDate()).padStart(2, '0');
    document.getElementById('hidden-date-input').value = `${strY}-${strM}-${strD}`;

    loadPlanForDate();
}

function loadPlanForDate() {
    let target = getTargetKcal();
    document.getElementById('plan-target-cal').innerText = target;

    if (!historyData[planDateKey]) historyData[planDateKey] = { meals: [], exercises: [], total: 0 };
    let data = historyData[planDateKey];
    if(!data.exercises) data.exercises = []; 
    
    let totals = calculateDayTotals(planDateKey);
    
    document.getElementById('plan-net-cal').innerText = totals.net;
    document.getElementById('plan-intake-cal').innerText = totals.intake;
    document.getElementById('plan-burn-cal').innerText = totals.burn;

    if(totals.net > target) document.getElementById('plan-net-cal').style.color = "#FFD700";
    else document.getElementById('plan-net-cal').style.color = "white";

    let listHTML = '';
    let allItems = [];
    data.meals.forEach((m, i) => allItems.push({type: 'meal', index: i, time: m.time, name: m.name, cal: m.cal, icon: m.icon || "🍽️"}));
    data.exercises.forEach((e, i) => allItems.push({type: 'exercise', index: i, time: e.time, name: e.name, cal: e.cal, icon: e.icon || "fa-running"}));
    
    allItems.sort((a, b) => a.time.localeCompare(b.time));

    if (allItems.length === 0) {
        listHTML = `<div style="text-align:center; padding: 20px; color:#aaa; font-style:italic;">Chưa có dữ liệu cho ngày này.</div>`;
    } else {
        allItems.forEach((item) => {
            if (item.type === 'meal') {
                listHTML += `
                <div class="meal-card">
                    <div style="font-size: 28px; margin-right: 15px;">${item.icon}</div>
                    <div style="flex: 1;">
                        <span style="font-size:12px; color:#888; display:block; margin-bottom:3px;"><i class="fas fa-utensils"></i> ${item.time}</span>
                        <span class="meal-name">${item.name}</span>
                        <div class="meal-cal" style="margin-top: 5px; display: inline-block;">+${item.cal} Kcal</div>
                    </div>
                    <button class="btn-delete-meal" onclick="deleteItemFromPlan('meal', ${item.index})"><i class="fas fa-trash-alt"></i></button>
                </div>`;
            } else {
                listHTML += `
                <div class="exercise-card">
                    <div class="exercise-name">
                        <i class="fas ${item.icon}"></i> 
                        <div>
                            <span style="font-size:12px; color:#E65100; opacity: 0.8; display:block; font-weight: normal; margin-bottom:2px;">${item.time}</span>
                            ${item.name}
                        </div>
                    </div>
                    <div style="display:flex; align-items:center; gap: 10px;">
                        <span class="exercise-cal">-${item.cal} Kcal</span>
                        <button class="btn-delete-meal" onclick="deleteItemFromPlan('exercise', ${item.index})"><i class="fas fa-trash-alt"></i></button>
                    </div>
                </div>`;
            }
        });
    }

    document.getElementById('plan-meal-list').innerHTML = listHTML;
}

function deleteItemFromPlan(type, index) {
    if (type === 'meal') {
        historyData[planDateKey].meals.splice(index, 1);
    } else {
        historyData[planDateKey].exercises.splice(index, 1);
    }
    
    let newTotals = calculateDayTotals(planDateKey);
    historyData[planDateKey].total = newTotals.net;
    
    saveHistoryToLocal();
    loadPlanForDate();
}

function suggestMenuByBMI() {
    let target = getTargetKcal();
    historyData[planDateKey] = { meals: [], exercises: [], total: 0 };
    
    let keys = Object.keys(globalFoodDB).filter(k => k !== "default");
    let veggies = keys.filter(k => globalFoodDB[k].category === "veggie");
    let fastfoods = keys.filter(k => globalFoodDB[k].category === "streetfood" || globalFoodDB[k].tags.includes("fastfood"));
    let normalMeals = keys.filter(k => !veggies.includes(k) && !fastfoods.includes(k));

    const buildMeal = (allowedKeys, targetCal) => {
        if (allowedKeys.length === 0) return { name: "", cal: 0, icon: "🍽️" };
        let bestKey = allowedKeys[Math.floor(Math.random() * allowedKeys.length)];
        let m = globalFoodDB[bestKey];
        let mealName = m.canonical_name || capitalize(m.aliases[0]);
        let mealCal = m.cal;
        let activeToppings = [];

        if (m.toppings) {
            let topKeys = Object.keys(m.toppings);
            topKeys.sort(() => Math.random() - 0.5); 
            for (let tk of topKeys) {
                if (mealCal + m.toppings[tk].cal <= targetCal + 50) {
                    mealCal += m.toppings[tk].cal;
                    activeToppings.push("1x " + m.toppings[tk].name);
                }
            }
        }
        if (activeToppings.length > 0) mealName += " (+ " + activeToppings.join(", ") + ")";
        return { name: mealName, cal: mealCal, icon: m.icon || "🍽️" };
    };

    let breakfast = buildMeal(normalMeals.filter(k => globalFoodDB[k].tags.includes("breakfast")), target * 0.25);
    if(breakfast.name) historyData[planDateKey].meals.push({ name: breakfast.name, cal: breakfast.cal, time: "07:00", icon: breakfast.icon });

    let lunch = buildMeal(normalMeals.filter(k => globalFoodDB[k].tags.includes("lunch")), target * 0.30);
    let veg = buildMeal(veggies, 50); 
    if(lunch.name) historyData[planDateKey].meals.push({ name: lunch.name, cal: lunch.cal, time: "12:00", icon: lunch.icon });
    if(veg.name) historyData[planDateKey].meals.push({ name: veg.name, cal: veg.cal, time: "12:05", icon: veg.icon });

    let dinner = buildMeal(normalMeals.filter(k => globalFoodDB[k].tags.includes("dinner")), target * 0.30);
    if(dinner.name) historyData[planDateKey].meals.push({ name: dinner.name, cal: dinner.cal, time: "19:00", icon: dinner.icon });

    let newTotals = calculateDayTotals(planDateKey);
    historyData[planDateKey].total = newTotals.net;
    
    saveHistoryToLocal();
    loadPlanForDate();
    
    document.getElementById('suggest-modal-cal').innerText = newTotals.intake;
    document.getElementById('suggest-menu-modal').classList.add('active');
}

function closeSuggestModal() {
    document.getElementById('suggest-menu-modal').classList.remove('active');
}

function openExerciseModal() {
    document.getElementById('exercise-modal').classList.add('active');
}
function closeExerciseModal() {
    document.getElementById('exercise-modal').classList.remove('active');
}

function confirmAddExercise() {
    let exKey = document.getElementById('exercise-select').value;
    let exData = globalExerciseDB[exKey];
    let timeStr = document.getElementById('exercise-time-input').value;
    let duration = parseInt(document.getElementById('exercise-duration').value);
    
    if(!duration || duration <= 0) { alert("Vui lòng nhập số phút hợp lệ!"); return; }

    let burnedCal = Math.round((exData.calPerHour / 60) * duration);
    let exName = `${exData.name} (${duration} phút)`;

    if (!historyData[planDateKey]) historyData[planDateKey] = { meals: [], exercises: [], total: 0 };
    if (!historyData[planDateKey].exercises) historyData[planDateKey].exercises = [];

    historyData[planDateKey].exercises.push({
        name: exName, cal: burnedCal, time: timeStr, icon: exData.icon
    });

    let newTotals = calculateDayTotals(planDateKey);
    historyData[planDateKey].total = newTotals.net;

    saveHistoryToLocal();
    loadPlanForDate();
    closeExerciseModal();
}

// =======================================================
// UI LOGIC: KIỂM TRA MÓN ĂN & TOPPING
// =======================================================
let isAddingToPlan = false; 
const chartColors = ['#FF9800', '#F44336', '#2196F3', '#9C27B0', '#00BCD4', '#E91E63'];

let currentBaseQty = 1;
let currentBaseName = "";
let currentToppingsQty = {}; 
let activeFoodData = null;

function openNormalSearch() {
    isAddingToPlan = false; 
    document.getElementById('search-title').innerText = "Kiểm tra bữa ăn";
    document.getElementById('btn-save-analysis').innerText = "XÁC NHẬN (KHÔNG LƯU)";
    document.getElementById('time-picker-section').style.display = 'none';
    goto('screen-input');
}

function openAddMealForPlan() {
    isAddingToPlan = true; 
    document.getElementById('search-title').innerText = "Thêm Món Ăn";
    document.getElementById('btn-save-analysis').innerText = "XÁC NHẬN";
    document.getElementById('time-picker-section').style.display = 'block';
    
    let now = new Date();
    document.getElementById('meal-time-input').value = `${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
    
    goto('screen-input');
}

function analyzeMeal() {
    let rawInput = document.getElementById('meal-input').value;
    if(!rawInput) { alert("Vui lòng nhập tên món!"); return; }
    
    let parsed = parseFoodInput(rawInput);
    currentBaseQty = 1; currentToppingsQty = {};

    if (!parsed) {
        currentBaseCal = 500;
        currentBaseName = capitalize(rawInput);
        activeFoodData = { toppings: null, icon: "🍽️" };
        document.getElementById('result-food-icon').innerText = "🍽️";
        document.getElementById('result-name').innerText = currentBaseName;
        document.getElementById('base-cal-display').innerText = `Chưa có dữ liệu nền`;
        document.getElementById('base-qty-display').innerText = "1";
        document.getElementById('result-fact').innerText = "💡 Món ăn chưa có trong hệ thống, ước tính khoảng 500 Kcal.";
        document.getElementById('topping-section').style.display = 'none';
        recalcTotal();
        goto('screen-result');
        return;
    }
    
    currentBaseCal = parsed.baseCal;
    currentBaseName = parsed.baseName;
    activeFoodData = parsed;
    
    document.getElementById('result-food-icon').innerText = parsed.icon;
    document.getElementById('result-name').innerText = currentBaseName; 
    document.getElementById('base-cal-display').innerText = `Calo nền: ${currentBaseCal} Kcal`;
    document.getElementById('base-qty-display').innerText = "1";
    document.getElementById('result-fact').innerText = "💡 " + parsed.fact;

    let toppingSec = document.getElementById('topping-section');
    let toppingList = document.getElementById('topping-list');
    let btnShowMore = document.getElementById('btn-show-more-toppings');
    
    toppingList.innerHTML = '';
    btnShowMore.style.display = 'none';

    if (parsed.toppings && Object.keys(parsed.toppings).length > 0) {
        toppingSec.style.display = 'block';
        let index = 0;
        for (let tKey in parsed.toppings) {
            let t = parsed.toppings[tKey];
            currentToppingsQty[tKey] = 0; 
            
            let hiddenClass = index >= 5 ? 'topping-hidden extra-topping' : '';
            toppingList.innerHTML += `
                <div class="topping-item ${hiddenClass}">
                    <div class="topping-left">
                        <span class="topping-name">${t.name}</span>
                        <span class="topping-cal">(+${t.cal} Kcal)</span>
                    </div>
                    <div class="qty-control">
                        <button onclick="changeToppingQty('${tKey}', -1)"><i class="fas fa-minus"></i></button>
                        <span id="qty-${tKey}">0</span>
                        <button onclick="changeToppingQty('${tKey}', 1)"><i class="fas fa-plus"></i></button>
                    </div>
                </div>
            `;
            index++;
        }
        if (index > 5) {
            btnShowMore.style.display = 'block';
            btnShowMore.innerHTML = `Xem thêm (${index - 5}) <i class="fas fa-chevron-down"></i>`;
            btnShowMore.dataset.expanded = "false";
        }
    } else { toppingSec.style.display = 'none'; }
    
    recalcTotal();
    goto('screen-result');
}

function changeBaseQty(delta) {
    currentBaseQty += delta;
    if (currentBaseQty < 1) currentBaseQty = 1; 
    document.getElementById('base-qty-display').innerText = currentBaseQty;
    recalcTotal();
}

function changeToppingQty(tKey, delta) {
    currentToppingsQty[tKey] += delta;
    if (currentToppingsQty[tKey] < 0) currentToppingsQty[tKey] = 0; 
    document.getElementById(`qty-${tKey}`).innerText = currentToppingsQty[tKey];
    recalcTotal();
}

function recalcTotal() {
    let total = currentBaseCal * currentBaseQty;
    let selectedToppingsCalList = []; 

    if (activeFoodData && activeFoodData.toppings) {
        for (let tKey in activeFoodData.toppings) {
            let qty = currentToppingsQty[tKey];
            if (qty > 0) {
                let calForThisTopping = activeFoodData.toppings[tKey].cal * qty;
                total += calForThisTopping;
                selectedToppingsCalList.push(calForThisTopping);
            }
        }
    }
    
    let totalEl = document.getElementById('result-cal-total');
    totalEl.innerText = total;
    totalEl.style.transform = "scale(1.2)";
    setTimeout(() => { totalEl.style.transform = "scale(1)"; }, 150);

    if (total > 0) {
        let gradientString = ""; let currentPct = 0;
        let basePct = ((currentBaseCal * currentBaseQty) / total) * 100;
        gradientString += `var(--primary) 0% ${basePct}%`;
        currentPct = basePct;
        
        selectedToppingsCalList.forEach((topCal, idx) => {
            let pct = (topCal / total) * 100;
            let color = chartColors[idx % chartColors.length];
            gradientString += `, ${color} ${currentPct}% ${currentPct + pct}%`;
            currentPct += pct;
        });
        document.getElementById('calorie-donut').style.background = `conic-gradient(${gradientString})`;
    }
}

function saveToHistoryFromAnalysis() {
    if (!isAddingToPlan) { goto('screen-home'); return; }

    let totalCal = parseInt(document.getElementById('result-cal-total').innerText);
    let finalName = currentBaseName;
    if (currentBaseQty > 1) finalName = `${currentBaseQty}x ` + finalName;
    
    let activeToppings = [];
    if (activeFoodData && activeFoodData.toppings) {
        for (let tKey in activeFoodData.toppings) {
            let qty = currentToppingsQty[tKey];
            if (qty > 0) activeToppings.push(`${qty}x ${activeFoodData.toppings[tKey].name}`);
        }
    }
    if (activeToppings.length > 0) finalName += " (+ " + activeToppings.join(", ") + ")";

    if (!historyData[planDateKey]) historyData[planDateKey] = { meals: [], exercises: [], total: 0 };
    
    let inputTime = document.getElementById('meal-time-input').value;

    historyData[planDateKey].meals.push({ 
        name: finalName, 
        cal: totalCal,
        time: inputTime,
        icon: activeFoodData.icon || "🍽️"
    });
    
    let newTotals = calculateDayTotals(planDateKey);
    historyData[planDateKey].total = newTotals.net;
    
    saveHistoryToLocal(); 
    goto('screen-plan');
}

function toggleToppings() {
    let btn = document.getElementById('btn-show-more-toppings');
    let extras = document.querySelectorAll('.extra-topping');
    let isExpanded = btn.dataset.expanded === "true";
    if (isExpanded) {
        extras.forEach(el => el.classList.add('topping-hidden'));
        btn.dataset.expanded = "false";
        btn.innerHTML = `Xem thêm (${extras.length}) <i class="fas fa-chevron-down"></i>`;
    } else {
        extras.forEach(el => el.classList.remove('topping-hidden'));
        btn.dataset.expanded = "true";
        btn.innerHTML = `Thu gọn <i class="fas fa-chevron-up"></i>`;
    }
}

function login(){ goto('screen-home'); }
function selectLang(element, langName) { document.querySelectorAll('.lang-item').forEach(el => el.classList.remove('selected')); element.classList.add('selected'); document.getElementById('lang-display').innerText = langName + " >"; setTimeout(() => { goBack(); }, 300); }
function updateName() { alert("Đổi tên thành công!"); goBack(); }
function updatePassword() { alert("Đổi mật khẩu thành công!"); goBack(); }

renderProfileUI();