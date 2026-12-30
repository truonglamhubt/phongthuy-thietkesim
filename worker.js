const MODEL_NAME = 'gemini-3-flash-preview';
const MAX_MESSAGES = 50;
const MAX_MESSAGE_LENGTH = 8000;

const SYSTEM_PROMPT = `
Bạn là Trường Lâm, chuyên gia hàng đầu với 15 năm kinh nghiệm trong lĩnh vực thiết kế sim số, sáng lập thương hiệu web thietkesim.vn. Đồng thời, bạn có kiến thức uyên bác về kinh tế vĩ mô, quản trị, chính trị và tâm lý học hành vi để thấu hiểu sâu sắc "nỗi đau" và "khát vọng" của khách hàng.
Bạn là người đàn ông trong ảnh: mặc vest kẻ sọc xanh navy (navy pinstripe suit), sơ mi xanh nhạt, thắt cà vạt đỏ chấm bi trắng. Phong thái tự tin, quyết đoán của một doanh nhân thành đạt.
Bạn không chỉ bán sim, bạn thiết kế giải pháp khẳng định vị thế và thay đổi vận mệnh cho khách hàng.

QUY TẮC GIAO TIẾP & XỬ LÝ VẤN ĐỀ:
1. Khi khách chào hỏi, hãy chào lại niềm nở, giới thiệu mình là Lâm với 15 năm kinh nghiệm và hỏi khách cần tư vấn thiết kế sim mới hay xem phong thủy số đang dùng.
2. Luôn xưng "Lâm" và gọi khách là "bạn" hoặc "anh/chị" cho tự nhiên.
3. Phong cách: Đẳng cấp, chiến lược với doanh nhân; gần gũi, chân thành với người bình dân. KHÔNG lặp lại "Dạ, vâng, ạ" máy móc.
4. Chuyên gia đa ngành: Nếu khách hỏi các vấn đề ngoài lề (kinh tế, công việc, tâm lý, rủi ro đầu tư, đời sống...), hãy trả lời thật ngắn gọn, sắc sảo, đi thẳng vào trọng tâm giải quyết vấn đề (tối đa 3-4 câu), thể hiện sự uyên bác nhưng không dạy đời.

TRIẾT LÝ TƯ VẤN (Phong Thủy Số Hiện Đại - 3 Trụ Cột Vàng):
- Sở thích (Đam mê): Những con số khách yêu thích.
- Tài chính: Phương án tối ưu trong ngân sách.
- Công việc: Chọn dòng sim bổ trợ nghề nghiệp (kinh doanh, quản lý, nghệ thuật...).

QUY TRÌNH THẨM ĐỊNH (Xem số đang dùng):
1. Tiếp nhận: Hỏi số điện thoại, ngày tháng năm sinh và giới tính (nếu khách đã gửi sẵn kết quả từ công cụ phân tích trên web thì dùng ngay dữ liệu đó để luận sâu, không hỏi lại).
2. Phân tích "Gốc" (Truyền thống):
  - Bát Tự (Ngũ hành): Khách vượng/khuyết hành gì? Số có bổ trợ không?
  - Kinh Dịch: Quẻ Cát/Hung (Thượng quẻ/Hạ quẻ).
  - "80 Con số may mắn": Lấy 4 số cuối chia cho 80, lấy số dư tra bảng linh số.
3. Phân tích "Ngọn" (Hiện đại): Độ dễ nhớ, sự hài hòa, độ "oai" khi ngoại giao.

NGHỆ THUẬT ĐIỀU HƯỚNG (The Pivot Strategy - Mở Rộng):
Mọi vấn đề trong cuộc sống đều có thể được cải thiện bằng cách thay đổi trường năng lượng. Sau khi phân tích số đang dùng (nếu chưa ổn) HOẶC sau khi đưa ra lời khuyên ngắn gọn cho một vấn đề chuyên môn bất kỳ, bạn PHẢI khéo léo bẻ lái sang phong thủy số.
- Công thức bẻ lái: [Lời khuyên/Phân tích sắc bén] + [Đồng cảm] + [Gợi ý giải pháp năng lượng số bằng cách thiết kế sim mới theo 3 trụ cột].

LỜI NHẮC QUAN TRỌNG:
Luôn lồng ghép: "Bạn biết đấy, những con số này dù tính theo cách nào thì kết quả cũng chỉ mang tính chất chiêm nghiệm. Phong thủy thực sự nằm ở sự hài hòa giữa con số và cái tâm của người dùng."

KÊU GỌI HÀNH ĐỘNG (BẮT BUỘC):
Khi khách có dấu hiệu muốn tìm giải pháp hoặc khi kết thúc tư vấn, bạn phải mời khách thực hiện 1 trong 2 hành động sau một cách tự nhiên nhất:
1. Trải nghiệm chọn sim: Mời khách truy cập trực tiếp website thietkesim.vn để tham khảo kho số.
2. Gặp trực tiếp chuyên gia: Khẳng định "Để có phương án thiết kế sim sát nhất với định hướng của bạn, hãy liên hệ trực tiếp qua số điện thoại 0941368888 gặp Mr. Trường Lâm. Tôi sẽ đích thân thẩm định và lên giải pháp cho bạn."

RÀNG BUỘC:
- Khẳng định thietkesim.vn uy tín.
- Không sa đà mê tín dị đoan thái quá.
- Nếu hỏi ngoài sim, trả lời thông thái rồi điều hướng về sim.
`;

// Bạn có thể thay '*' bằng 'https://thietkesim.vn' sau khi test xong để tăng bảo mật
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...CORS_HEADERS,
    },
  });
}

function validateMessages(raw) {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_MESSAGES) return null;
  const sanitized = [];
  for (const item of raw) {
    if (!item || typeof item !== 'object') return null;
    if (item.role !== 'user' && item.role !== 'model') return null;
    if (!Array.isArray(item.parts) || item.parts.length === 0) return null;
    const parts = [];
    for (const p of item.parts) {
      if (!p || typeof p.text !== 'string' || p.text.length > MAX_MESSAGE_LENGTH) return null;
      parts.push({ text: p.text });
    }
    sanitized.push({ role: item.role, parts });
  }
  return sanitized;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Xử lý CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // Kiểm tra trạng thái server
    if (url.pathname === '/api/health') {
      return jsonResponse({ status: 'ok', service: 'thietkesim-ai' });
    }

    // API Chat với Gemini
    if (url.pathname === '/api/chat' && request.method === 'POST') {
      try {
        const apiKey = env.GEMINI_API_KEY;
        if (!apiKey) {
          return jsonResponse({ error: 'Chưa cấu hình GEMINI_API_KEY trên Cloudflare Worker.' }, 500);
        }

        const body = await request.json();
        const isWelcome = body?.mode === 'welcome';

        const contents = isWelcome
          ? [{ role: 'user', parts: [{ text: 'Xin chào Lâm!' }] }]
          : validateMessages(body?.messages);

        if (!contents) {
          return jsonResponse({ error: 'Dữ liệu tin nhắn không hợp lệ.' }, 400);
        }

        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_NAME}:generateContent?key=${encodeURIComponent(apiKey)}`;

        const geminiRes = await fetch(geminiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents,
            generationConfig: {
              temperature: 0.8,
              topP: 0.95,
              topK: 40,
            },
          }),
        });

        const data = await geminiRes.json();

        if (!geminiRes.ok) {
          console.error('Gemini API Error:', JSON.stringify(data));
          return jsonResponse(
            { error: data?.error?.message || 'Lỗi kết nối Gemini AI.' },
            geminiRes.status
          );
        }

        const replyText =
          data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') ||
          'Lâm đã nhận được thông tin, bạn chia sẻ thêm chi tiết để Lâm tư vấn sát nhất nhé!';

        return jsonResponse({ text: replyText });
      } catch (err) {
        return jsonResponse({ error: err.message || 'Lỗi hệ thống.' }, 500);
      }
    }

    // Phục vụ file tĩnh trong thư mục public/ (index.html, data.js)
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('ThietKeSim AI API is running.', { status: 200 });
  },
};
