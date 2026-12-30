window.THIETKESIM_DATA = {
  CAN: ['Canh', 'Tân', 'Nhâm', 'Quý', 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ'],
  CHI: ['Thân', 'Dậu', 'Tuất', 'Hợi', 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi'],

  // 30 cặp Nạp Âm chuẩn 60 Hoa Giáp
  NAP_AM: [
    { name: 'Hải Trung Kim', hanh: 'Kim' },
    { name: 'Lư Trung Hỏa', hanh: 'Hỏa' },
    { name: 'Đại Lâm Mộc', hanh: 'Mộc' },
    { name: 'Lộ Bàng Thổ', hanh: 'Thổ' },
    { name: 'Kiếm Phong Kim', hanh: 'Kim' },
    { name: 'Sơn Đầu Hỏa', hanh: 'Hỏa' },
    { name: 'Giản Hạ Thủy', hanh: 'Thủy' },
    { name: 'Thành Đầu Thổ', hanh: 'Thổ' },
    { name: 'Bạch Lạp Kim', hanh: 'Kim' },
    { name: 'Dương Liễu Mộc', hanh: 'Mộc' },
    { name: 'Tuyền Trung Thủy', hanh: 'Thủy' },
    { name: 'Ốc Thượng Thổ', hanh: 'Thổ' },
    { name: 'Tích Lịch Hỏa', hanh: 'Hỏa' },
    { name: 'Tùng Bách Mộc', hanh: 'Mộc' },
    { name: 'Trường Lưu Thủy', hanh: 'Thủy' },
    { name: 'Sa Trung Kim', hanh: 'Kim' },
    { name: 'Sơn Hạ Hỏa', hanh: 'Hỏa' },
    { name: 'Bình Địa Mộc', hanh: 'Mộc' },
    { name: 'Bích Thượng Thổ', hanh: 'Thổ' },
    { name: 'Kim Bạch Kim', hanh: 'Kim' },
    { name: 'Phúc Đăng Hỏa', hanh: 'Hỏa' },
    { name: 'Thiên Hà Thủy', hanh: 'Thủy' },
    { name: 'Đại Trạch Thổ', hanh: 'Thổ' },
    { name: 'Thoa Xuyến Kim', hanh: 'Kim' },
    { name: 'Tang Đố Mộc', hanh: 'Mộc' },
    { name: 'Đại Khê Thủy', hanh: 'Thủy' },
    { name: 'Sa Trung Thổ', hanh: 'Thổ' },
    { name: 'Thiên Thượng Hỏa', hanh: 'Hỏa' },
    { name: 'Thạch Lựu Mộc', hanh: 'Mộc' },
    { name: 'Đại Hải Thủy', hanh: 'Thủy' }
  ],

  // Ngũ hành con số theo Hà Đồ
  DIGIT_HANH: {
    '0': 'Thủy', '1': 'Thủy',
    '2': 'Thổ', '5': 'Thổ', '8': 'Thổ',
    '3': 'Mộc', '4': 'Mộc',
    '6': 'Kim', '7': 'Kim',
    '9': 'Hỏa'
  },

  TUONG_SINH: { Kim: 'Thủy', Thủy: 'Mộc', Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim' },
  TUONG_KHAC: { Kim: 'Mộc', Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim' },

  // Tiên Thiên Bát Quái (dùng lập Quẻ Kinh Dịch cho SĐT)
  BAT_QUAI: {
    1: { name: 'Càn', tuong: 'Thiên', symbol: '☰' },
    2: { name: 'Đoài', tuong: 'Trạch', symbol: '☱' },
    3: { name: 'Ly', tuong: 'Hỏa', symbol: '☲' },
    4: { name: 'Chấn', tuong: 'Lôi', symbol: '☳' },
    5: { name: 'Tốn', tuong: 'Phong', symbol: '☴' },
    6: { name: 'Khảm', tuong: 'Thủy', symbol: '☵' },
    7: { name: 'Cấn', tuong: 'Sơn', symbol: '☶' },
    8: { name: 'Khôn', tuong: 'Địa', symbol: '☷' }
  },

  // Đầu số nhà mạng Việt Nam
  CARRIERS: {
    Viettel: ['086', '096', '097', '098', '032', '033', '034', '035', '036', '037', '038', '039'],
    VinaPhone: ['088', '091', '094', '081', '082', '083', '084', '085'],
    MobiFone: ['089', '090', '093', '070', '076', '077', '078', '079'],
    Vietnamobile: ['092', '056', '058'],
    Gmobile: ['099', '059'],
    iTel: ['087'],
    Wintel: ['055']
  },

  // ================= TRƯỜNG PHÁI BÁT CỰC LINH SỐ (DU NIÊN) =================
  BAT_CUC_STARS: {
    sinh_khi: {
      name: 'Sinh Khí',
      type: 'Cát Tinh',
      short: 'Quý nhân • Cơ hội • Ngoại giao',
      summary: 'Trường khí cởi mở, hút quý nhân và dễ tạo thiện cảm ngay lần đầu gặp gỡ.',
      advice: 'Rất sáng cho người làm kinh doanh, đối ngoại và mở rộng mạng lưới. Kết hợp thêm Thiên Y hoặc Diên Niên phía sau sẽ giữ dòng tiền cực chắc.',
      levels: [['14', '41'], ['67', '76'], ['39', '93'], ['28', '82']]
    },
    thien_y: {
      name: 'Thiên Y',
      type: 'Cát Tinh',
      short: 'Tài lộc • Chính tài • Nhân duyên',
      summary: 'Từ trường vượng chính tài, giúp thu hút cơ hội sinh lời rõ ràng và tình cảm chân thành.',
      advice: 'Đây là cặp số "tụ tài" mà giới doanh nhân rất chuộng. Nên đứng ở giữa hoặc cuối số, kết hợp Diên Niên để vừa kiếm giỏi vừa giữ của bền.',
      levels: [['13', '31'], ['68', '86'], ['49', '94'], ['27', '72']]
    },
    dien_nien: {
      name: 'Diên Niên',
      type: 'Cát Tinh',
      short: 'Sự nghiệp • Lãnh đạo • Uy tín',
      summary: 'Năng lượng bản lĩnh, kỷ luật, nói có trọng lượng và có năng lực quản trị hệ thống.',
      advice: 'Cực hợp chủ doanh nghiệp, quản lý và người làm chuyên môn cao. Lâm hay dùng Diên Niên ở cuối để khóa giữ tài lộc cho Thiên Y.',
      levels: [['19', '91'], ['78', '87'], ['34', '43'], ['26', '62']]
    },
    phuc_vi: {
      name: 'Phục Vị',
      type: 'Cát Tinh',
      short: 'Ổn định • Kiên trì • Tích lũy',
      summary: 'Nhịp năng lượng điềm tĩnh, chắc chắn, thiên về bền bỉ và suy xét kỹ trước khi quyết.',
      advice: 'Tốt cho người cần sự an toàn, đầu tư dài hạn. Nếu lặp quá nhiều Phục Vị dễ hơi bảo thủ, cần phối thêm Sinh Khí để tạo đột phá.',
      levels: [['11', '22'], ['88', '99'], ['66', '77'], ['33', '44']]
    },
    tuyet_menh: {
      name: 'Tuyệt Mệnh',
      type: 'Hung Tinh',
      short: 'Quyết đoán • Mạo hiểm • Biến động tài chính',
      summary: 'Góc nhìn thực chiến của Lâm: Tuyệt Mệnh không phải xui xẻo mà là năng lượng dám đánh lớn, phản ứng nhanh, nhưng tiền vào mạnh cũng dễ ra nhanh nếu thiếu kiểm soát.',
      advice: 'Nếu đuôi số rơi vào Tuyệt Mệnh, bạn cần kỷ luật dòng tiền thật chặt; muốn bền vững hơn nên phối thêm Thiên Y để chuyển hóa lực đánh thành lợi nhuận thực.',
      levels: [['12', '21'], ['69', '96'], ['48', '84'], ['37', '73']]
    },
    ngu_quy: {
      name: 'Ngũ Quỷ',
      type: 'Hung Tinh',
      short: 'Đột phá • Tư duy nhanh • Dễ biến động',
      summary: 'Tư duy rất sắc bén, nhiều ý tưởng khác biệt và nhạy bén với thời cuộc, nhưng tâm trí hay xoay chuyển nhanh, dễ áp lực khi ôm nhiều việc.',
      advice: 'Hợp ngành sáng tạo, công nghệ, đầu tư ngắn hạn. Để đỡ vất vả, Lâm khuyên nên có Sinh Khí + Thiên Y đi kèm để biến ý tưởng thành tiền thật.',
      levels: [['18', '81'], ['79', '97'], ['36', '63'], ['24', '42']]
    },
    luc_sat: {
      name: 'Lục Sát',
      type: 'Hung Tinh',
      short: 'Khéo léo • Sức hút • Nhạy cảm tâm lý',
      summary: 'Có duyên giao tiếp, thẩm mỹ tốt và thu hút sự chú ý, nhưng nội tâm dễ suy nghĩ nhiều và hay vướng chuyện tình cảm/quan hệ phức tạp.',
      advice: 'Rất hợp ngành dịch vụ, làm đẹp, truyền thông. Nên có Diên Niên đi sau để tiết chế cảm xúc và giữ cái đầu lạnh khi đàm phán.',
      levels: [['16', '61'], ['47', '74'], ['38', '83'], ['29', '92']]
    },
    hoa_hai: {
      name: 'Họa Hại',
      type: 'Hung Tinh',
      short: 'Khẩu tài • Thuyết phục • Dễ thị phi',
      summary: 'Năng lượng mạnh về ngôn từ, ăn nói sắc sảo, thuyết phục tốt; điểm cần lưu ý là khi nóng nảy dễ lỡ lời tạo tranh cãi không đáng có.',
      advice: 'Người làm sales, giảng dạy, MC dùng rất hay nếu biết tiết chế. Phối cùng Sinh Khí hoặc Phục Vị sẽ giúp lời nói vừa sắc vừa êm.',
      levels: [['17', '71'], ['89', '98'], ['46', '64'], ['23', '32']]
    }
  },

  // ================= ĐỦ 64 QUẺ KINH DỊCH (Key: "Thượng-Hạ" theo Tiên Thiên) =================
  KINH_DICH_64: {
    '1-1': { id: 1, name: 'Thuần Càn', tag: 'Đại Cát', msg: 'Khí thế mạnh mẽ như rồng vươn mây. Thời điểm này bạn nắm thế chủ động, làm việc lớn càng quyết đoán càng dễ thắng.', career: 'Đứng mũi chịu sào, khẳng định vị thế dẫn đầu.', wealth: 'Tài lộc bật lên từ tầm nhìn lớn và sự dứt khoát.', lucky: '68 - 89' },
    '8-8': { id: 2, name: 'Thuần Khôn', tag: 'Đại Cát', msg: 'Đất dày chở vạn vật. Sức mạnh lúc này nằm ở sự điềm đạm, bao dung và xây nền móng chắc chắn thay vì tranh phần hơn.', career: 'Hợp đồng hành, quản trị hậu phương và chăm sóc đối tác.', wealth: 'Tiền tài tích lũy bền bỉ, càng về sau càng dày.', lucky: '28 - 88' },
    '6-4': { id: 3, name: 'Thủy Lôi Truân', tag: 'Chiêm Nghiệm', msg: 'Vạn sự khởi đầu nan như mầm non đội đất. Giai đoạn đầu hơi nhiều việc rối nhưng bên trong đã ủ sẵn nội lực bứt phá.', career: 'Đừng nóng vội; chia nhỏ mục tiêu và tìm cộng sự tin cậy.', wealth: 'Ưu tiên giữ dòng tiền an toàn trong bước khởi động.', lucky: '14 - 68' },
    '7-6': { id: 4, name: 'Sơn Thủy Mông', tag: 'Chiêm Nghiệm', msg: 'Sương mù phủ chân núi — chưa rõ đường thì chưa nên đi nhanh. Lúc này giá trị lớn nhất là học hỏi và tham vấn người đi trước.', career: 'Rà soát lại thông tin, tránh quyết định theo cảm tính.', wealth: 'Chưa vội rót vốn lớn khi chưa nắm hết rủi ro.', lucky: '19 - 78' },
    '6-1': { id: 5, name: 'Thủy Thiên Nhu', tag: 'Cát', msg: 'Mây đã tụ đầy trời, chỉ chờ đúng thời khắc là đổ mưa. Sự kiên nhẫn và chuẩn bị kỹ lưỡng lúc này là đòn bẩy thắng lớn.', career: 'Chuẩn bị phương án sắc nét, chờ đúng nhịp rồi ra tay.', wealth: 'Của cải đến đúng hẹn, đừng sốt ruột đốt cháy giai đoạn.', lucky: '16 - 68' },
    '1-6': { id: 6, name: 'Thiên Thủy Tụng', tag: 'Hung', msg: 'Dễ phát sinh bất đồng quan điểm hoặc tranh chấp quyền lợi. Lâm khuyên bạn chọn đàm phán khéo léo thay vì đối đầu cứng nhắc.', career: 'Giấy trắng mực đen rõ ràng trong mọi thỏa thuận.', wealth: 'Tránh đầu tư cảm tính hoặc cho vay mượn thiếu ràng buộc.', lucky: '39 - 91' },
    '8-6': { id: 7, name: 'Địa Thủy Sư', tag: 'Bình', msg: 'Tượng cầm quân xuất trận: thắng bại nằm ở kỷ luật và chiến lược. Có quy trình bài bản bạn sẽ xoay chuyển cục diện rất nhanh.', career: 'Tập trung đội ngũ, phân vai rõ ràng thì việc khó cũng xong.', wealth: 'Quản trị ngân sách chặt chẽ như điều binh.', lucky: '19 - 86' },
    '6-8': { id: 8, name: 'Thủy Địa Tỷ', tag: 'Đại Cát', msg: 'Nước thấm vào đất, nhân tâm hòa hợp. Đây là quẻ rất đẹp về ngoại giao, liên kết đối tác và xây dựng uy tín cộng đồng.', career: 'Chủ động kết nối, gặp đúng người cùng tần số sẽ tiến rất xa.', wealth: 'Tài lộc đến từ sự giới thiệu và tin cậy của khách hàng.', lucky: '26 - 68' },
    '5-1': { id: 9, name: 'Phong Thiên Tiểu Súc', tag: 'Bình', msg: 'Tích lũy từng bước nhỏ để tạo đà lớn. Mọi thứ đang gom lực, chưa bùng nổ ngay nhưng đi đúng hướng.', career: 'Chăm chút từng chi tiết nhỏ trong sản phẩm và dịch vụ.', wealth: 'Tích tiểu thành đại, hạn chế chi tiêu phô trương.', lucky: '34 - 67' },
    '1-2': { id: 10, name: 'Thiên Trạch Lý', tag: 'Cát', msg: 'Đi sau đuôi hổ mà vẫn bình an nhờ ứng xử chuẩn mực. Bản lĩnh và sự tinh tế giúp bạn vượt qua bài toán khó đầy thuyết phục.', career: 'Giữ nguyên tắc nghề nghiệp và thái độ lịch thiệp với đối tác lớn.', wealth: 'Lợi nhuận đến từ những thương vụ đòi hỏi sự tỉnh táo.', lucky: '13 - 78' },
    '8-1': { id: 11, name: 'Địa Thiên Thái', tag: 'Đại Cát', msg: 'Trời đất giao hòa, vạn sự hanh thông. Đây là một trong những quẻ đẹp nhất: thiên thời, địa lợi và nhân hòa đều đang ủng hộ bạn.', career: 'Đàm phán trôi chảy, mở rộng dự án cực kỳ thuận lợi.', wealth: 'Dòng tiền lưu thông mạnh, dễ gặp cơ hội sinh lời đẹp.', lucky: '68 - 86' },
    '1-8': { id: 12, name: 'Thiên Địa Bĩ', tag: 'Hung', msg: 'Khí trên dưới chưa thông nên việc dễ bị chững lại. Đừng cố đâm đầu vào tường; đây là lúc thu quân củng cố nội lực và đổi cách tiếp cận.', career: 'Tạm dừng mở rộng ồ ạt, tối ưu lại điểm cốt lõi.', wealth: 'Phòng thủ vốn, chờ chu kỳ mới sáng hơn.', lucky: '14 - 88' },
    '1-3': { id: 13, name: 'Thiên Hỏa Đồng Nhân', tag: 'Đại Cát', msg: 'Đồng tâm hiệp lực, tìm được tri kỷ và cộng sự xứng tầm. Làm việc nhóm hay hợp tác kinh doanh đều bật ra giá trị lớn.', career: 'Liên minh chiến lược giúp bạn nhân đôi sức mạnh.', wealth: 'Tiền tài đến từ hợp tác minh bạch đôi bên cùng thắng.', lucky: '39 - 86' },
    '3-1': { id: 14, name: 'Hỏa Thiên Đại Hữu', tag: 'Đại Cát', msg: 'Mặt trời lên đỉnh giữa trưa, tỏa sáng rực rỡ. Công sức bạn đầu tư bấy lâu đang bước vào mùa gặt hái rõ rệt cả danh lẫn lợi.', career: 'Ghi dấu ấn thương hiệu cá nhân cực mạnh.', wealth: 'Tài lộc dồi dào, rất vượng cho kinh doanh và đầu tư.', lucky: '79 - 99' },
    '8-7': { id: 15, name: 'Địa Sơn Khiêm', tag: 'Đại Cát', msg: 'Núi cao ẩn mình dưới đất — càng khiêm nhường càng được nể phục. Sự điềm đạm, chắc chắn chính là vũ khí sắc bén nhất của bạn.', career: 'Lắng nghe nhiều hơn, nói ít làm chắc sẽ thắng tuyệt đối.', wealth: 'Giữ của rất bền, ít gặp sóng gió hay đố kỵ.', lucky: '28 - 82' },
    '4-8': { id: 16, name: 'Lôi Địa Dự', tag: 'Cát', msg: 'Sấm vang đầu xuân đánh thức vạn vật. Không khí hào hứng, thuận lợi cho khởi động chiến dịch mới và truyền cảm hứng cho tập thể.', career: 'Lập kế hoạch dự phòng rõ ràng ngay từ lúc đang thuận lợi.', wealth: 'Tài vận sáng, nhưng tránh chủ quan tiêu xài quá tay.', lucky: '38 - 68' },
    '2-4': { id: 17, name: 'Trạch Lôi Tùy', tag: 'Cát', msg: 'Linh hoạt thuận theo thời thế mà không đánh mất giá trị cốt lõi. Biết bắt đúng xu hướng thị trường sẽ giúp bạn nhẹ gánh mà hiệu quả cao.', career: 'Lắng nghe nhu cầu khách hàng để tinh chỉnh giải pháp.', wealth: 'Dòng tiền ổn định, thuận mua vừa bán.', lucky: '49 - 67' },
    '7-5': { id: 18, name: 'Sơn Phong Cổ', tag: 'Chiêm Nghiệm', msg: 'Nhắc nhở rà soát và làm mới những điểm cũ kỹ đã lỗi thời. Dám cắt bỏ thói quen cũ sẽ mở ra chu kỳ tăng trưởng hoàn toàn mới.', career: 'Cải tổ quy trình, nâng cấp hình ảnh cá nhân.', wealth: 'Xử lý gọn các khoản tồn đọng trước khi mở kèo mới.', lucky: '19 - 39' },
    '8-2': { id: 19, name: 'Địa Trạch Lâm', tag: 'Đại Cát', msg: 'Vận thế đang đi lên rõ rệt, người tài được trọng dụng. Rất thuận lợi để tiếp cận khách hàng lớn và khẳng định năng lực điều hành.', career: 'Chủ động tiến công, nắm bắt cơ hội khi đà đang lên.', wealth: 'Doanh thu tăng trưởng tốt, có quý nhân mở đường.', lucky: '68 - 78' },
    '5-8': { id: 20, name: 'Phong Địa Quán', tag: 'Bình', msg: 'Gió thổi khắp mặt đất — tượng của tầm nhìn quan sát rộng. Đứng cao hơn một bậc để nhìn toàn cục, bạn sẽ thấy cơ hội người khác bỏ lỡ.', career: 'Chú trọng xây dựng hình ảnh chuẩn mực và uy tín dài hạn.', wealth: 'Đầu tư dựa trên dữ liệu và quan sát thực tế.', lucky: '26 - 91' },
    '3-4': { id: 21, name: 'Hỏa Lôi Phệ Hạp', tag: 'Bình', msg: 'Gặp vật cản cần xử lý dứt khoát như nhai vỡ hạt cứng. Không ngại va chạm thẳng thắn trên tinh thần công bằng sẽ tháo gỡ được nút thắt.', career: 'Giải quyết tận gốc điểm nghẽn thay vì né tránh.', wealth: 'Rà kỹ điều khoản hợp đồng để bảo vệ quyền lợi.', lucky: '13 - 87' },
    '7-3': { id: 22, name: 'Sơn Hỏa Bí', tag: 'Cát', msg: 'Ánh lửa soi rọi triền núi — đẹp về hình thức và phong thái. Đầu tư vào diện mạo, thương hiệu cá nhân và con số đẹp sẽ tạo lợi thế ngoại giao rõ rệt.', career: 'Hình ảnh chuyên nghiệp giúp bạn ghi điểm ngay từ giây đầu.', wealth: 'Giữ cân bằng giữa hình thức và giá trị thực bên trong.', lucky: '39 - 68' },
    '7-8': { id: 23, name: 'Sơn Địa Bác', tag: 'Hung', msg: 'Giai đoạn gạn đục khơi trong, những gì thiếu nền tảng sẽ tự bộc lộ. Đừng cố cưỡng cầu; giữ chắc cái gốc để chờ vận mới chuyển mình.', career: 'Tránh mạo hiểm lớn, ưu tiên giữ ổn định nhân sự và uy tín.', wealth: 'Bảo toàn vốn là chiến thắng lớn nhất ở nhịp này.', lucky: '11 - 88' },
    '8-4': { id: 24, name: 'Địa Lôi Phục', tag: 'Đại Cát', msg: 'Dương khí quay trở lại sau giai đoạn trầm lắng. Một khởi đầu mới đầy hy vọng, những cơ hội từng bỏ lỡ có dịp quay về tốt đẹp hơn.', career: 'Từng bước tăng tốc trở lại, giữ vững niềm tin và kỷ luật.', wealth: 'Dòng tiền bắt đầu hồi phục và khởi sắc rõ rệt.', lucky: '14 - 31' },
    '1-4': { id: 25, name: 'Thiên Lôi Vô Vọng', tag: 'Cát', msg: 'Làm việc bằng cái tâm trong sáng và đúng lẽ tự nhiên sẽ gặp may bất ngờ. Ngược lại, mưu cầu đường tắt sẽ tự chuốc rắc rối.', career: 'Giữ chữ tín tuyệt đối, nói thật làm thật sẽ thắng bền.', wealth: 'Tài lộc chân chính tự tìm đến người ngay thẳng.', lucky: '19 - 68' },
    '7-1': { id: 26, name: 'Sơn Thiên Đại Súc', tag: 'Đại Cát', msg: 'Tích tụ năng lượng, kiến thức và tài sản ở quy mô lớn. Bạn đã đủ nội lực để bước ra sân chơi rộng hơn và gặt hái thành quả xứng tầm.', career: 'Dám nhận trọng trách lớn để nâng tầm vị thế.', wealth: 'Tài sản tích lũy vững chắc, rất lợi cho đầu tư trung - dài hạn.', lucky: '68 - 88' },
    '7-4': { id: 27, name: 'Sơn Lôi Di', tag: 'Cát', msg: 'Nuôi dưỡng thân tâm và cẩn trọng lời ăn tiếng nói. Chọn lọc thông tin, mối quan hệ và phát ngôn chuẩn mực sẽ mang lại phúc khí dài lâu.', career: 'Tạo giá trị thực cho khách hàng là cách nuôi dưỡng sự nghiệp tốt nhất.', wealth: 'Chi tiêu thông minh, đầu tư vào sức khỏe và tri thức.', lucky: '27 - 78' },
    '2-5': { id: 28, name: 'Trạch Phong Đại Quá', tag: 'Chiêm Nghiệm', msg: 'Đòn gánh đang chịu tải lớn hơn bình thường. Bạn có bản lĩnh gánh vác, nhưng đừng ôm đồm một mình — hãy san sẻ áp lực đúng lúc.', career: 'Tập trung 20% việc tạo ra 80% kết quả, bớt việc râu ria.', wealth: 'Không dùng đòn bẩy tài chính quá sức chịu đựng.', lucky: '28 - 76' },
    '6-6': { id: 29, name: 'Thuần Khảm', tag: 'Hung', msg: 'Nước chảy qua ghềnh đá: thử thách nối tiếp để rèn bản lĩnh. Giữ lòng kiên định như dòng nước chảy mãi rồi cũng ra tới biển lớn.', career: 'Bình tĩnh xử lý từng việc một, đừng để áp lực làm rối nhịp.', wealth: 'Kiểm soát rủi ro chặt, tuyệt đối tránh đầu tư theo đám đông.', lucky: '13 - 91' },
    '3-3': { id: 30, name: 'Thuần Ly', tag: 'Cát', msg: 'Ánh sáng rực rỡ lan tỏa, trí tuệ minh mẫn. Ngọn lửa chỉ cháy bền khi có điểm tựa — hãy gắn kết với hệ sinh thái và người đồng hành tốt.', career: 'Sáng suốt trong quyết định, rất hợp truyền thông và đào tạo.', wealth: 'Tài lộc đến từ trí tuệ và uy tín cá nhân.', lucky: '39 - 79' },
    '2-7': { id: 31, name: 'Trạch Sơn Hàm', tag: 'Đại Cát', msg: 'Cảm ứng chân thành từ trái tim đến trái tim. Rất đẹp về nhân duyên, đối tác và khả năng thuyết phục khách hàng bằng sự đồng cảm.', career: 'Lấy sự chân thành làm cầu nối sẽ chốt được hợp đồng lớn.', wealth: 'Nhân duyên vượng kéo theo tài lộc hanh thông.', lucky: '13 - 67' },
    '4-5': { id: 32, name: 'Lôi Phong Hằng', tag: 'Đại Cát', msg: 'Bền bỉ như sấm gió xoay vần không dứt. Thành công lớn nhất của bạn đến từ kỷ luật đều đặn và sự nhất quán với mục tiêu đã chọn.', career: 'Kiên định con đường chuyên sâu sẽ tạo nên thương hiệu khó thay thế.', wealth: 'Thu nhập ổn định, tăng trưởng đều và rất chắc.', lucky: '34 - 88' },
    '1-7': { id: 33, name: 'Thiên Sơn Độn', tag: 'Chiêm Nghiệm', msg: 'Lùi một bước để giữ thế chủ động. Biết dừng đúng lúc trước những cuộc đua không mang lại giá trị là trí tuệ của người từng trải.', career: 'Tránh tranh cãi vô bổ, âm thầm chuẩn bị nước cờ sắc hơn.', wealth: 'Thu gọn khoản đầu tư kém hiệu quả, giữ tiền mặt chờ cơ hội.', lucky: '26 - 82' },
    '4-1': { id: 34, name: 'Lôi Thiên Đại Tráng', tag: 'Đại Cát', msg: 'Khí lực sung mãn, thế tiến như chẻ tre. Tuy nhiên lúc mạnh nhất càng cần giữ sự điềm tĩnh và đúng mực để sức mạnh không biến thành vội vàng.', career: 'Thời điểm vàng để bứt phá doanh số và mở rộng thị phần.', wealth: 'Tài vận vượng mạnh, càng giữ kỷ luật càng thắng lớn.', lucky: '68 - 91' },
    '3-8': { id: 35, name: 'Hỏa Địa Tấn', tag: 'Đại Cát', msg: 'Mặt trời nhô lên khỏi mặt đất, danh tiếng và sự nghiệp tiến bước rõ rệt. Nỗ lực của bạn dễ được ghi nhận và nâng đỡ kịp thời.', career: 'Thăng tiến thuận lợi, tự tin thể hiện năng lực cốt lõi.', wealth: 'Tài lộc đi lên song hành cùng vị thế cá nhân.', lucky: '39 - 93' },
    '8-3': { id: 36, name: 'Địa Hỏa Minh Di', tag: 'Chiêm Nghiệm', msg: 'Ánh sáng tạm giấu dưới mặt đất. Giai đoạn này nên giấu tài, giữ kín chiến lược và làm việc âm thầm thay vì phô trương.', career: 'Quan sát kỹ môi trường, tránh để lộ bài sớm.', wealth: 'Giữ chặt thành quả hiện có, chưa cần mạo hiểm.', lucky: '14 - 78' },
    '5-3': { id: 37, name: 'Phong Hỏa Gia Nhân', tag: 'Đại Cát', msg: 'Trong ấm ngoài êm — gia đạo và nội bộ vững thì sự nghiệp tự khắc bay cao. Sức mạnh tập thể gắn kết như người một nhà.', career: 'Chăm lo văn hóa đội nhóm và uy tín với khách hàng thân thiết.', wealth: 'Tiền bạc tụ về bền vững, hậu phương vững chắc.', lucky: '27 - 68' },
    '3-2': { id: 38, name: 'Hỏa Trạch Khuê', tag: 'Bình', msg: 'Mỗi người một góc nhìn khác biệt. Thay vì ép giống nhau, hãy tôn trọng điểm khác biệt để tận dụng thế mạnh của từng người.', career: 'Làm tốt các mục tiêu nhỏ trước, tránh xung đột trực diện.', wealth: 'Minh bạch tài chính tuyệt đối khi làm chung.', lucky: '28 - 49' },
    '6-7': { id: 39, name: 'Thủy Sơn Kiển', tag: 'Hung', msg: 'Phía trước có núi cao nước sâu, báo hiệu một khúc quanh cần giảm tốc. Quay vào nhìn lại mình và tìm cố vấn giỏi sẽ thấy lối mở.', career: 'Không đi một mình trong việc khó; hãy mượn sức quý nhân.', wealth: 'Ưu tiên an toàn, tránh vội vàng ký kết khi còn lấn cấn.', lucky: '14 - 67' },
    '4-6': { id: 40, name: 'Lôi Thủy Giải', tag: 'Đại Cát', msg: 'Sấm mưa tan hết mây mù — mọi bế tắc, hiểu lầm hay áp lực cũ đang được tháo gỡ nhanh chóng. Cơ hội nhẹ gánh để tiến về phía trước.', career: 'Gỡ xong nút thắt cũ thì triển khai ngay kế hoạch mới.', wealth: 'Dòng tiền kẹt bắt đầu khơi thông trở lại.', lucky: '41 - 68' },
    '7-2': { id: 41, name: 'Sơn Trạch Tổn', tag: 'Chiêm Nghiệm', msg: 'Biết bớt cái phụ để bồi đắp cái chính. Cắt bỏ chi phí thừa hoặc mối quan hệ hao tổn sẽ giúp bạn bật mạnh hơn ở bước kế tiếp.', career: 'Tối ưu tinh gọn, tập trung vào mảng sinh lợi cao nhất.', wealth: 'Chấp nhận đầu tư đúng chỗ hôm nay để thu gấp bội ngày mai.', lucky: '26 - 86' },
    '5-4': { id: 42, name: 'Phong Lôi Ích', tag: 'Đại Cát', msg: 'Gió sấm tương trợ, càng trao đi giá trị thực càng nhận lại lợi ích lớn. Cực kỳ thuận lợi cho mở rộng kinh doanh và xây thương hiệu.', career: 'Chủ động hành động mạnh mẽ, kết quả vượt mong đợi.', wealth: 'Lợi nhuận tăng trưởng tốt, đôi bên cùng có lợi.', lucky: '39 - 68' },
    '2-1': { id: 43, name: 'Trạch Thiên Quải', tag: 'Cát', msg: 'Thời điểm cần một quyết định dứt khoát để cắt đứt điều không còn phù hợp. Thẳng thắn, minh bạch nhưng vẫn giữ thái độ điềm đạm sẽ thắng.', career: 'Chốt gọn phương án, không chần chừ lỡ nhịp.', wealth: 'Rạch ròi chuyện tiền bạc, tránh cả nể.', lucky: '19 - 86' },
    '1-5': { id: 44, name: 'Thiên Phong Cấu', tag: 'Bình', msg: 'Một cuộc gặp gỡ hoặc cơ hội bất ngờ xuất hiện. Hãy đón nhận bằng sự tỉnh táo, đánh giá kỹ chất lượng trước khi gắn bó lâu dài.', career: 'Cơ hội mới mở ra bất ngờ, cần chọn lọc kỹ đối tác.', wealth: 'Kiểm tra kỹ nền tảng trước khi xuống tiền.', lucky: '49 - 78' },
    '2-8': { id: 45, name: 'Trạch Địa Tụy', tag: 'Đại Cát', msg: 'Nước tụ về hồ lớn — tượng tụ tài, tụ nhân và tụ khách hàng. Thời điểm rất đẹp để tổ chức sự kiện, mở bán hoặc kết nối cộng đồng.', career: 'Thu hút nhân tài và khách hàng nhờ tầm nhìn rõ ràng.', wealth: 'Tài lộc quy tụ mạnh, nên trích một phần dự phòng.', lucky: '68 - 88' },
    '8-5': { id: 46, name: 'Địa Phong Thăng', tag: 'Đại Cát', msg: 'Cây vươn lên từ đất từng nấc vững chắc. Không nhảy cóc nhưng càng đi càng cao, sự nghiệp và uy tín tăng trưởng rất bền.', career: 'Đi lên bằng thực lực, dễ gặp lãnh đạo hoặc quý nhân nâng đỡ.', wealth: 'Tài sản tăng đều theo từng nấc thang vững vàng.', lucky: '34 - 78' },
    '2-6': { id: 47, name: 'Trạch Thủy Khốn', tag: 'Hung', msg: 'Giai đoạn thử lửa bản lĩnh khi nguồn lực tạm thời bị bó hẹp. Người bản lĩnh không than vãn mà dùng lúc này để rèn sự sắc bén và đổi mới.', career: 'Nói ít làm nhiều, chứng minh bằng kết quả thực tế.', wealth: 'Thắt chặt chi tiêu, bảo vệ dòng tiền cốt lõi.', lucky: '13 - 68' },
    '6-5': { id: 48, name: 'Thủy Phong Tỉnh', tag: 'Cát', msg: 'Giếng nước ngọt nuôi sống cả vùng — tượng của năng lực chuyên môn sâu và giá trị bền bỉ không sợ thời thế đổi thay.', career: 'Đào sâu kỹ năng lõi, giữ nguồn khách hàng trung thành.', wealth: 'Nguồn thu đều đặn, lâu dài như mạch nước ngầm.', lucky: '27 - 87' },
    '2-3': { id: 49, name: 'Trạch Hỏa Cách', tag: 'Cát', msg: 'Cải cách đúng thời điểm để lột xác. Cách làm cũ đã hết dư địa; mạnh dạn nâng cấp công cụ, hình ảnh hoặc mô hình sẽ tạo cú bật ngoạn mục.', career: 'Đổi mới có lộ trình rõ ràng sẽ được mọi người ủng hộ.', wealth: 'Bước ngoặt giúp nâng hẳn tầm thu nhập.', lucky: '19 - 39' },
    '3-5': { id: 50, name: 'Hỏa Phong Đỉnh', tag: 'Đại Cát', msg: 'Chiếc đỉnh ba chân vững chãi — biểu tượng của vị thế, danh vọng và nền tảng 3 trụ cột cực kỳ chắc chắn. Rất vượng cho doanh nhân.', career: 'Định vị thương hiệu cao cấp, gặt hái thành tựu lớn.', wealth: 'Tài lộc vững vàng như kiềng ba chân.', lucky: '68 - 99' },
    '4-4': { id: 51, name: 'Thuần Chấn', tag: 'Bình', msg: 'Tiếng sấm vang bất ngờ làm bừng tỉnh. Có thể xuất hiện biến động đột xuất nhưng nếu giữ tâm vững vàng, sau cơn chấn động lại hóa cát lành.', career: 'Phản ứng nhanh, biến biến động thị trường thành cơ hội.', wealth: 'Giữ quỹ dự phòng để chủ động trước mọi tình huống.', lucky: '14 - 87' },
    '7-7': { id: 52, name: 'Thuần Cấn', tag: 'Bình', msg: 'Vững chãi như ngọn núi — nghệ thuật biết dừng đúng lúc. Tĩnh tâm lại một nhịp sẽ giúp bạn nhìn thấu bản chất vấn đề thay vì chạy theo ồn ào.', career: 'Củng cố hệ thống hiện có, không dàn trải.', wealth: 'Giữ tài sản chắc chắn, ưu tiên kênh an toàn.', lucky: '22 - 88' },
    '5-7': { id: 53, name: 'Phong Sơn Tiệm', tag: 'Đại Cát', msg: 'Chim hồng bay từng bước có trật tự — tiến chậm mà cực kỳ chắc. Mọi thành quả đạt được theo lộ trình đều rất khó lung lay.', career: 'Xây dựng uy tín từng bước, càng lâu năm càng có giá.', wealth: 'Tài lộc tăng trưởng bền bỉ, ít rủi ro.', lucky: '26 - 68' },
    '4-2': { id: 54, name: 'Lôi Trạch Quy Muội', tag: 'Chiêm Nghiệm', msg: 'Nhắc nhở tránh quyết định vội vàng theo cảm xúc nhất thời. Hãy đặt lý trí và mục tiêu dài hạn lên trước sự hào hứng ngắn hạn.', career: 'Đọc kỹ mọi chi tiết trước khi nhận lời hợp tác.', wealth: 'Tránh chi tiêu hay đầu tư theo trào lưu.', lucky: '19 - 76' },
    '4-3': { id: 55, name: 'Lôi Hỏa Phong', tag: 'Đại Cát', msg: 'Sấm chớp rực sáng — giai đoạn hưng thịnh, rực rỡ và đầy năng lượng. Hãy tận dụng tối đa thời cơ khi mọi yếu tố đang ở độ chín.', career: 'Đẩy mạnh hiện diện thương hiệu và chốt các mục tiêu lớn.', wealth: 'Dòng tiền mạnh, nhớ chuẩn bị kế hoạch giữ đà về sau.', lucky: '39 - 86' },
    '3-7': { id: 56, name: 'Hỏa Sơn Lữ', tag: 'Bình', msg: 'Tượng người đi xa mở mang chân trời mới. Rất hợp di chuyển, công tác, mở rộng thị trường mới nhưng cần giữ sự hòa nhã và tỉnh táo.', career: 'Linh hoạt thích nghi môi trường mới, đừng cố chấp.', wealth: 'Có lộc từ phương xa hoặc khách hàng ngoài vùng quen.', lucky: '14 - 49' },
    '5-5': { id: 57, name: 'Thuần Tốn', tag: 'Cát', msg: 'Gió nhẹ thấm sâu vào mọi ngóc ngách. Sự mềm dẻo, kiên trì và khéo léo trong giao tiếp giúp bạn chinh phục được cả những đối tác khó tính nhất.', career: 'Nhu thắng cương — thuyết phục bằng sự tinh tế.', wealth: 'Tài lộc chảy về đều đặn nhờ uy tín dịch vụ.', lucky: '28 - 67' },
    '2-2': { id: 58, name: 'Thuần Đoài', tag: 'Đại Cát', msg: 'Hồ nước trong xanh mang lại niềm vui và sự cởi mở. Năng lượng giao tiếp cực tốt, dễ tạo thiện cảm, rất vượng cho bán hàng và đàm phán.', career: 'Tạo không khí tích cực, khách hàng tìm đến vì quý cái duyên.', wealth: 'Tài lộc đến nhẹ nhàng qua giao dịch và đối ngoại.', lucky: '67 - 86' },
    '5-6': { id: 59, name: 'Phong Thủy Hoán', tag: 'Cát', msg: 'Gió thổi tan băng giá — xóa tan sự trì trệ, khai thông những mối quan hệ hay dự án từng bị đóng băng.', career: 'Chủ động kết nối lại khách hàng cũ hoặc mở hướng đi mới.', wealth: 'Dòng tiền lưu thông trở lại, tránh để vốn nằm im.', lucky: '39 - 68' },
    '6-2': { id: 60, name: 'Thủy Trạch Tiết', tag: 'Cát', msg: 'Biết đặt giới hạn và kỷ luật đúng mực. Quản trị thời gian, cảm xúc và ngân sách có chừng mực sẽ giúp bạn tiến xa mà không kiệt sức.', career: 'Thiết lập quy chuẩn rõ ràng, làm việc khoa học.', wealth: 'Quản lý tài chính thông minh, không lãng phí.', lucky: '26 - 78' },
    '5-2': { id: 61, name: 'Phong Trạch Trung Phu', tag: 'Đại Cát', msg: 'Chữ Tín làm gốc, lòng chân thành cảm hóa được tất cả. Đây là quẻ cực đẹp cho người làm dịch vụ, tư vấn và xây dựng thương hiệu cá nhân.', career: 'Uy tín của bạn chính là tài sản sinh lời lớn nhất.', wealth: 'Thuận lợi ký kết, khách hàng tin tưởng lâu dài.', lucky: '13 - 86' },
    '4-7': { id: 62, name: 'Lôi Sơn Tiểu Quá', tag: 'Bình', msg: 'Hợp làm chắc những việc vừa tầm thay vì ôm dự án quá lớn. Cẩn trọng, khiêm tốn và chỉn chu từng khâu nhỏ sẽ đảm bảo an toàn tuyệt đối.', career: 'Hoàn thiện xuất sắc việc trong tay trước khi mở rộng.', wealth: 'Hài lòng với mức sinh lời ổn định, tránh tham lớn.', lucky: '27 - 82' },
    '6-3': { id: 63, name: 'Thủy Hỏa Ký Tế', tag: 'Đại Cát', msg: 'Mọi thứ đã vào guồng cân bằng và đạt thành quả đẹp. Bài học của người thành công ở đỉnh cao là giữ kỷ luật và rà soát chi tiết nhỏ để duy trì phong độ.', career: 'Hoàn tất xuất sắc mục tiêu và chuẩn bị tầm nhìn kế tiếp.', wealth: 'Thu chi cân đối, thành quả rõ rệt.', lucky: '19 - 68' },
    '3-6': { id: 64, name: 'Hỏa Thủy Vị Tế', tag: 'Chiêm Nghiệm', msg: 'Sắp sang bờ bên kia — chỉ còn một bước cuối nữa là trọn vẹn. Càng gần đích càng cần bình tĩnh, tập trung cao độ để chốt hạ hoàn hảo.', career: 'Đừng buông lỏng phút chót; kiểm tra lại khâu cuối cùng.', wealth: 'Cơ hội đang mở ra phía trước, kiên trì thêm một nhịp sẽ gặt quả.', lucky: '31 - 91' }
  },

  // ================= 80 LINH SỐ (4 SỐ CUỐI CHIA 80) — PHONG CÁCH CHUYÊN GIA LÂM =================
  LINH_SO_80: {
    1:  { t: 'Đại Cát', d: 'Đại triển hồng đồ — Khởi thế mạnh mẽ, làm việc lớn dễ thành và khẳng định vị thế sớm.' },
    2:  { t: 'Hung', d: 'Thăng trầm chưa định — Dễ dao động mục tiêu; nên chọn hướng đi rõ ràng và giữ kỷ luật.' },
    3:  { t: 'Đại Cát', d: 'Tiến thoái như ý — Danh lợi hài hòa, thuận ngoại giao và dễ gặp quý nhân nâng đỡ.' },
    4:  { t: 'Hung', d: 'Khổ tận cam lai — Giai đoạn đầu nhiều thử thách, cần bản lĩnh kiên trì mới chạm quả ngọt.' },
    5:  { t: 'Đại Cát', d: 'Làm ăn phát đạt — Trường khí vượng tài, rất hợp giới kinh doanh và quản lý dòng tiền.' },
    6:  { t: 'Cát', d: 'Thiên phú cát vận — Giữ cái tâm sáng và chữ tín, cơ hội tốt sẽ tự tìm đến.' },
    7:  { t: 'Cát', d: 'Ôn hòa đĩnh đạc — Phong thái điềm tĩnh, vượt áp lực tốt và xây thành công bền vững.' },
    8:  { t: 'Cát', d: 'Vượt khó thành tài — Càng trải nghiệm thực chiến càng vững vàng, hậu vận sáng rõ.' },
    9:  { t: 'Hung', d: 'Tự lực vất vả — Nên tính kỹ rủi ro trước khi đầu tư lớn, tránh ôm đồm một mình.' },
    10: { t: 'Hung', d: 'Tâm huyết khó trọn — Dễ dàn trải sức lực; nên tinh gọn mục tiêu và tối ưu lại công cụ.' },
    11: { t: 'Đại Cát', d: 'Vững bước tiến lên — Có khí chất dẫn dắt, được đối tác và tập thể nể trọng.' },
    12: { t: 'Hung', d: 'Nội lực còn mỏng — Nên tìm cộng sự bổ trợ thế mạnh và tránh mạo hiểm nóng vội.' },
    13: { t: 'Đại Cát', d: 'Trí tuệ cát vận — Mưu lược sắc bén, ăn nói có trọng lượng, sự nghiệp hanh thông.' },
    14: { t: 'Hung', d: 'Được mất đan xen — Thành bại hoàn toàn do bản lĩnh tự chủ và kỷ luật cá nhân quyết định.' },
    15: { t: 'Đại Cát', d: 'Đại sự thành tựu — Phúc lộc vẹn toàn, dòng tiền và uy tín đều phát triển vững.' },
    16: { t: 'Đại Cát', d: 'Danh tiếng lẫy lừng — Số quý nhân hội tụ, cực kỳ sáng cho chủ doanh nghiệp và lãnh đạo.' },
    17: { t: 'Cát', d: 'Quý nhân trợ lực — Gặp việc khó thường có người mở lối nhờ nhân duyên và uy tín tốt.' },
    18: { t: 'Đại Cát', d: 'Thuận lợi xương thịnh — Ý chí kiên định, trăm việc hanh thông, tài lộc bền lâu.' },
    19: { t: 'Hung', d: 'Dễ phát sinh bất hòa — Cần khéo léo giữ hòa khí trong giao tiếp và hợp tác.' },
    20: { t: 'Hung', d: 'Nhiều lo toan — Nên đổi mới tư duy và công cụ hỗ trợ để thoát khỏi lối mòn cũ.' },
    21: { t: 'Đại Cát', d: 'Chuyên tâm thành nghiệp — Số thủ lĩnh thực chiến, dùng trí tuệ làm chủ cuộc chơi.' },
    22: { t: 'Hung', d: 'Có tài chờ thời — Nên chọn đúng môi trường và đối tác xứng tầm để phát huy năng lực.' },
    23: { t: 'Đại Cát', d: 'Thế rồng bay lên — Tên tuổi lan xa, cực vượng về công danh và thương hiệu cá nhân.' },
    24: { t: 'Đại Cát', d: 'Tự lập dựng cơ đồ — Tay trắng tạo sự nghiệp lớn, càng về trung - hậu vận càng phú quý.' },
    25: { t: 'Đại Cát', d: 'Thiên thời nhân hòa — Tài trí sắc gọn, ngoại giao tinh tế, dễ chinh phục khách hàng lớn.' },
    26: { t: 'Bình', d: 'Bản lĩnh biến nguy thành cơ — Qua thử thách lớn sẽ bật lên tầm cao mới.' },
    27: { t: 'Cát', d: 'Biết tiến biết dừng — Kiểm soát nhịp độ tốt sẽ giữ trọn thành quả và tài lộc.' },
    28: { t: 'Hung', d: 'Tiến nhanh dễ hao sức — Tránh nóng vội, cần chiến lược dài hơi hơn.' },
    29: { t: 'Đại Cát', d: 'Mưu trí xoay chuyển — Linh hoạt ứng biến, danh tiếng và tài chính đều khởi sắc.' },
    30: { t: 'Bình', d: 'Được mất trong tầm tay — Sự quyết đoán đúng thời điểm sẽ quyết định thắng lợi.' },
    31: { t: 'Đại Cát', d: 'Như rồng gặp nước — Trí dũng song toàn, uy tín lan tỏa, làm lớn rất thuận.' },
    32: { t: 'Đại Cát', d: 'Dùng trí kinh doanh — Nhạy bén với dòng tiền, gặp thời bật mạnh.' },
    33: { t: 'Đại Cát', d: 'Khí thế uy quyền — Bản lĩnh mạnh mẽ, dám nghĩ dám làm và tạo dấu ấn riêng.' },
    34: { t: 'Hung', d: 'Tiến thoái phân vân — Cần một bản đồ mục tiêu rõ ràng để không mất đà.' },
    35: { t: 'Đại Cát', d: 'Ôn hòa cát tường — Điềm đạm, chắc chắn, hóa giải khó khăn êm đẹp.' },
    36: { t: 'Hung', d: 'Cần giữ cái đầu lạnh — Bình tĩnh trước sóng gió sẽ biến rủi ro thành bài học giá trị.' },
    37: { t: 'Đại Cát', d: 'Danh lợi song thu — Vừa có tiếng vừa có miếng, rất hợp giới thương nhân.' },
    38: { t: 'Bình', d: 'Đường rộng chuyên sâu — Tập trung vào nghề mũi nhọn, kỹ thuật hoặc nghệ thuật sẽ thành công.' },
    39: { t: 'Đại Cát', d: 'Tài hoa vinh hiển — Vượng khí mạnh, dễ đạt đỉnh cao nếu giữ vững kỷ luật.' },
    40: { t: 'Bình', d: 'Thiên ý cát vận — Biết khiêm nhường khi đang thắng thế sẽ giữ vị thế lâu dài.' },
    41: { t: 'Đại Cát', d: 'Đức độ vẹn toàn — Lấy chữ tín làm gốc, phúc khí và tài lộc bền bỉ.' },
    42: { t: 'Bình', d: 'Kiên trì tất thắng — Chọn đúng một mũi nhọn và theo đuổi tới cùng sẽ gặt quả lớn.' },
    43: { t: 'Bình', d: 'Gom lực chờ thời — Âm thầm tích lũy nội lực, đến đúng nhịp sẽ bật rất nhanh.' },
    44: { t: 'Hung', d: 'Tránh ôm đồm — Làm quá nhiều việc cùng lúc dễ loãng nguồn lực; nên tập trung điểm mạnh.' },
    45: { t: 'Đại Cát', d: 'Thuận phong dương phàm — Vượt qua khúc quanh đầu là thẳng tiến rực rỡ.' },
    46: { t: 'Hung', d: 'Thành công đi kèm áp lực — Nên cân bằng sức khỏe và biết ủy quyền hợp lý.' },
    47: { t: 'Đại Cát', d: 'Hoa nở gặp xuân — Danh lợi song toàn, nhân duyên và tài vận đều sáng.' },
    48: { t: 'Đại Cát', d: 'Tài cố vấn mưu lược — Có tầm nhìn chiến lược, được đối tác tin cậy trọng dụng.' },
    49: { t: 'Bình', d: 'Minh bạch hóa lành — Giữ nguyên tắc rõ ràng sẽ tránh được thị phi và tiểu nhân.' },
    50: { t: 'Bình', d: 'Giữ vững kỷ luật — Thuận lợi ở bước đầu, cần quản trị tốt để bền ở chặng sau.' },
    51: { t: 'Bình', d: 'Đi chậm mà chắc — Thịnh suy xen kẽ nhưng giữ vững tay lái sẽ về đích an toàn.' },
    52: { t: 'Đại Cát', d: 'Nhìn xa trông rộng — Tầm nhìn đầu tư sắc sảo, đi trước thị trường một bước.' },
    53: { t: 'Bình', d: 'Ngoài êm trong nghĩ — Nên cởi mở chia sẻ và tối ưu lại áp lực công việc.' },
    54: { t: 'Hung', d: 'Nỗ lực cần đúng cách — Đừng chỉ làm chăm, hãy đổi phương pháp để tối ưu hiệu quả.' },
    55: { t: 'Bình', d: 'Quản trị dòng tiền — Ngoài sáng trong cần thận trọng khi mở rộng quy mô.' },
    56: { t: 'Hung', d: 'Cần rèn sự kiên định — Bám sát kế hoạch đã vạch ra sẽ tránh bỏ lỡ cơ hội.' },
    57: { t: 'Cát', d: 'Bứt phá về sau — Càng kiên trì càng thấy rõ thành quả, hậu vận cực sáng.' },
    58: { t: 'Cát', d: 'Tích nền vững chắc — Nỗ lực hiện tại tạo bệ phóng an nhàn và thịnh vượng mai sau.' },
    59: { t: 'Hung', d: 'Cần dứt khoát hơn — Chần chừ trước ngã rẽ dễ để cơ hội tốt rơi vào tay người khác.' },
    60: { t: 'Hung', d: 'Định vị lại hướng đi — Nên ngồi lại rà soát chiến lược trước khi tăng tốc.' },
    61: { t: 'Cát', d: 'Danh lợi song toàn — Giữ sự khiêm tốn và tinh thần cầu tiến sẽ vượng dài lâu.' },
    62: { t: 'Hung', d: 'Củng cố căn cơ — Ưu tiên nâng cấp năng lực cốt lõi trước khi mạo hiểm lớn.' },
    63: { t: 'Đại Cát', d: 'Vạn sự như ý — Tài lộc thênh thang, công việc và gia đạo đều hòa thuận.' },
    64: { t: 'Hung', d: 'Kỷ luật tài chính — Chưa dễ tụ tài nếu chi tiêu cảm tính; cần kế hoạch giữ tiền chặt.' },
    65: { t: 'Đại Cát', d: 'Phú quý cát tường — Phúc lộc đầy đủ, làm việc lớn nhỏ đều thuận buồm.' },
    66: { t: 'Hung', d: 'Tĩnh tâm định hướng — Giữ bình tĩnh và hòa khí sẽ tháo gỡ được nút thắt.' },
    67: { t: 'Đại Cát', d: 'Công danh rộng mở — Quý nhân đồng hành, dễ đạt vị thế và uy tín cao.' },
    68: { t: 'Đại Cát', d: 'Hưng gia lập nghiệp — Con số Lộc Phát kinh điển, cực vượng tài lộc cho kinh doanh.' },
    69: { t: 'Hung', d: 'Giảm áp lực tâm lý — Đừng tự tạo gánh nặng quá lớn, xử lý gọn từng bước một.' },
    70: { t: 'Hung', d: 'Mở rộng kết nối — Thay vì tự xoay xở một mình, hãy tìm cộng sự cùng chí hướng.' },
    71: { t: 'Cát', d: 'Chuyên tâm ắt thắng — Tập trung sâu vào thế mạnh sẽ sinh lợi nhuận ổn định.' },
    72: { t: 'Hung', d: 'Phòng ngừa rủi ro — Kiểm tra kỹ điều khoản giao dịch trước khi chốt.' },
    73: { t: 'Cát', d: 'Bình an là phúc — Sống chuẩn mực, tích lũy đều đặn sẽ có nền tảng vững chắc.' },
    74: { t: 'Hung', d: 'Tự nâng tầm bản thân — Khi nội lực đủ mạnh, cơ hội tự khắc mở ra.' },
    75: { t: 'Cát', d: 'Thủ thành vững chắc — Rất hợp chiến lược giữ vốn và tăng trưởng an toàn.' },
    76: { t: 'Hung', d: 'Tránh đầu tư nóng — Ưu tiên giữ dòng tiền bền thay vì chạy theo lợi nhuận ảo.' },
    77: { t: 'Cát', d: 'Trung niên bật mạnh — Gặp đúng thời cơ sẽ tạo cú nhảy vọt ấn tượng.' },
    78: { t: 'Bình', d: 'Lo xa tất trọn vẹn — Chuẩn bị tốt từ hôm nay sẽ có hậu vận thảnh thơi.' },
    79: { t: 'Hung', d: 'Cần bản đồ rõ ràng — Xác định chuẩn 3 trụ cột mục tiêu sẽ không còn loay hoay.' },
    80: { t: 'Đại Cát', d: 'Cát tinh nhập mệnh — Công thành danh toại, khép lại chu kỳ cũ mở vận hội mới.' }
  },

  // ================= THẦN SỐ HỌC — GIỌNG VĂN CHUYÊN GIA LÂM =================
  NUMEROLOGY: {
    2:  { title: 'Người Kết Nối & Ngoại Giao Tinh Tế', desc: 'Bạn có trực giác tốt, biết lắng nghe và giỏi hóa giải mâu thuẫn. Trong kinh doanh, bạn thắng nhờ sự chân thành và uy tín bền lâu.', sim: 'Lâm gợi ý các dãy số mềm mại, hút quý nhân như Sinh Khí (14, 67, 39) hoặc cặp hài hòa 26, 62, 68.' },
    3:  { title: 'Người Truyền Cảm Hứng & Sáng Tạo', desc: 'Hoạt ngôn, nhiều ý tưởng và có sức hút tự nhiên trước đám đông. Bạn rất sáng trong kinh doanh, truyền thông, đào tạo hoặc nghệ thuật.', sim: 'Hợp những thế số dễ nhớ, bắt mắt khi giao tiếp: 39, 79, 36, 68 hoặc cụm tiến đều.' },
    4:  { title: 'Kiến Trúc Sư Kỷ Luật & Chắc Chắn', desc: 'Thực tế, làm việc có hệ thống và giữ chữ tín cực cao. Bạn xây thành công từ nền móng vững chứ không chạy theo phong trào.', sim: 'Hợp cấu trúc đối xứng, gánh đảo, lặp chắc tay hoặc Diên Niên (19, 78, 6868) để tăng lực quản trị.' },
    5:  { title: 'Nhà Khám Phá Nhạy Bén Thời Cuộc', desc: 'Linh hoạt, thích ứng nhanh và rất nhạy với cơ hội thị trường mới. Điểm cần giữ là kỷ luật dòng tiền khi mở rộng.', sim: 'Rất hợp sảnh tiến (567, 678, 789) và Thiên Y (68, 86, 13) để biến cơ hội thành tài sản thực.' },
    6:  { title: 'Người Bảo Trợ & Xây Dựng Giá Trị', desc: 'Trách nhiệm, có gu thẩm mỹ và luôn đặt uy tín lên hàng đầu. Khách hàng tìm đến bạn vì cảm giác tin cậy tuyệt đối.', sim: 'Cực hợp cụm số mang năng lượng Lộc và Hài hòa: 66, 68, 86, 368, 6789.' },
    7:  { title: 'Nhà Chiến Lược Có Chiều Sâu', desc: 'Tư duy phân tích sắc bén, thích nhìn thẳng vào bản chất vấn đề. Bạn phù hợp vai trò chuyên gia, cố vấn hoặc đầu tư bài bản.', sim: 'Hợp dòng số tinh gọn, độc bản, có điểm nhấn 7, 8, 9 (78, 79, 87, 789).' },
    8:  { title: 'Nhà Điều Hành & Làm Chủ Tài Chính', desc: 'Bản lĩnh mạnh, tư duy thực chiến và có duyên lớn với kinh doanh, quản trị và tích lũy tài sản.', sim: 'Đây là con số của doanh nhân — cực hợp SIM Lộc Phát, Thiên Y + Diên Niên (68, 86, 888, 6868, 8686) để khẳng định vị thế.' },
    9:  { title: 'Người Tầm Nhìn Rộng & Nhân Văn', desc: 'Bao dung, có sức ảnh hưởng cộng đồng và luôn hướng tới những giá trị lớn bền vững.', sim: 'Hợp con số đỉnh cao, trường cửu: 9, 8, 6 (19, 89, 98, 999, 689).' },
    10: { title: 'Người Tiên Phong Bản Lĩnh', desc: 'Độc lập, quyết đoán, dám mở lối đi riêng và xoay chuyển tình thế rất tốt khi vào việc khó.', sim: 'Hợp dòng số dứt khoát, nổi bật uy quyền: 10, 19, 1368, 6886, 8989.' },
    11: { title: 'Bậc Thầy Trực Giác (Master 11)', desc: 'Cảm nhận con người và thị trường cực nhạy, dễ trở thành người dẫn dắt tinh thần và tạo sức ảnh hưởng lớn.', sim: 'Hợp số thanh thoát, cân bằng năng lượng (11, 13, 68, 86, 99) giúp giữ tâm vững khi làm việc lớn.' },
    22: { title: 'Bậc Thầy Kiến Tạo Hệ Thống (Master 22)', desc: 'Kết hợp hiếm có giữa tầm nhìn lớn và năng lực thực thi sắc bén. Bạn sinh ra để xây dựng doanh nghiệp và công trình dài hạn.', sim: 'Xứng tầm những cấu trúc SIM đẳng cấp (Tứ quý, Taxi, 6868, 8888, 2268) để đồng bộ vị thế.' },
    33: { title: 'Bậc Thầy Lan Tỏa Giá Trị (Master 33)', desc: 'Trái tim rộng mở, sức lan tỏa mạnh mẽ và rất có duyên thu hút sự tin yêu từ cộng đồng.', sim: 'Hợp dãy số ấm áp, cát lành và dễ nhớ: 33, 39, 68, 79, 368.' }
  }
};

// Tự động lập bảng tra nhanh Bát Cực (O(1)) và nối đủ 64 quẻ cho mục Gieo Quẻ
(function initDerivedData() {
  const D = window.THIETKESIM_DATA;
  D.BAT_CUC_MAP = {};
  Object.entries(D.BAT_CUC_STARS).forEach(([key, star]) => {
    star.levels.forEach((pairGroup, idx) => {
      pairGroup.forEach((pair) => {
        D.BAT_CUC_MAP[pair] = {
          key,
          name: star.name,
          type: star.type,
          level: idx + 1, // 1 mạnh nhất -> 4 nhẹ nhất
          short: star.short,
          summary: star.summary,
          advice: star.advice
        };
      });
    });
  });
  D.QUE_VUI = Object.values(D.KINH_DICH_64);
})();
