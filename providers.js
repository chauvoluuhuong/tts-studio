// Danh sách model để chọn. Trong code, mỗi dòng "model - nhà cung cấp" gọi là một provider.
// Seller trên Vilao đổi giá hoặc ngừng bán thì sửa "model" và "price" ở đây.
// service = nơi bán, cũng là loại API key cần dùng (xem SERVICES).
export const SERVICES = {
  vilao: { name: 'Vilao', short: 'Vilao', file: 'api-key', placeholder: 'sk-…', page: 'https://vilao.ai/console/keys' },
  google: { name: 'Google AI Studio', short: 'Google', file: 'google-api-key', placeholder: 'Key từ Google AI Studio', page: 'https://aistudio.google.com/apikey' },
  elevenlabs: { name: 'ElevenLabs', short: 'ElevenLabs', file: 'elevenlabs-api-key', placeholder: 'sk_…', page: 'https://elevenlabs.io/app/settings/api-keys' },
};

// Gemini tính theo độ dài audio: 25 token mỗi giây. Giá tăng gấp đôi từ 1/1/2027.
const USD_VND = 26270; // tỷ giá Vietcombank bán ra 22/12/2026, chỉ để ước lượng
const perMinute = usd => Math.round((Date.now() < Date.UTC(2027, 0, 1) ? usd : usd * 2) / 1e6 * 25 * 60 * USD_VND);
// ElevenLabs tính theo số ký tự gửi đi, kể cả tag: https://elevenlabs.io/pricing/api
const perThousandChars = usd => Math.round(usd * USD_VND);

// 5 style có sẵn trong Google AI Studio, giữ nguyên câu tiếng Anh của Google.
export const STYLES = [
  { id: 'whisper', name: 'Whisper (thì thầm)', text: 'whisper quietly' },
  { id: 'friendly', name: 'Friendly (thân thiện)', text: 'Warm and neutral delivery with micro-pauses' },
  { id: 'narration', name: 'Narration (kể chuyện)', text: 'commanding, rich vocal modulation, dramatic pauses' },
  { id: 'promote', name: 'Promote (quảng bá)', text: 'High energy, elongated vowels' },
  { id: 'podcast', name: 'Podcast (điềm đạm)', text: 'Calm, measured delivery' },
];
const v = (id, name, gender, ok = false) => ({ id, name, gender, verified: ok });
const names = (list, gender, ok = []) => list.split(' ').map(n => v(n, n, gender, ok.includes(n)));

// Giọng có sẵn cho mọi tài khoản ElevenLabs, kể cả miễn phí.
const ELEVEN_VOICES = [
  v('JBFqnCBsd6RMkjVDRZzb', 'George, ấm, kể chuyện', 'nam', true),
  v('nPczCjzI2devNBz1zQrb', 'Brian, trầm, vang', 'nam', true),
  v('EXAVITQu4vr4xnSDxMaL', 'Sarah, chững chạc, tự tin', 'nữ', true),
  v('cgSgspJ2msm6clMCkdW9', 'Jessica, tươi, tinh nghịch', 'nữ', true),
  v('TX3LPaxmHKxFdv7VOQHJ', 'Liam, năng lượng, mạng xã hội', 'nam'),
  v('IKne3meq5aSn9XLyUdCD', 'Charlie, trầm, tự tin', 'nam'),
  v('CwhRBWXzGAHq8TQ4Fs17', 'Roger, thoải mái', 'nam'),
  v('iP95p4xoKVk53GoZ742B', 'Chris, gần gũi', 'nam'),
  v('cjVigY5qzO86Huf0OWal', 'Eric, mượt, đáng tin', 'nam'),
  v('bIHbv24MWmeRgasZH58o', 'Will, thư giãn, lạc quan', 'nam'),
  v('onwK4e9ZLuTAKqWW03F9', 'Daniel, phát thanh viên', 'nam'),
  v('pNInz6obpgDQGcFmaJgB', 'Adam, chắc, mạnh', 'nam'),
  v('pqHfZKP75CvOlQylNhV4', 'Bill, từng trải', 'nam'),
  v('N2lVS1w4EtoT3dr4eOWO', 'Callum, khàn', 'nam'),
  v('SOYHLrjzK2X1ezoPC6cr', 'Harry, dữ dội', 'nam'),
  v('FGY2WhTYpPnrIDTdsKH5', 'Laura, nhiệt tình', 'nữ'),
  v('Xb7hH8MSUJpSbSDYk0k2', 'Alice, rõ ràng, giảng giải', 'nữ'),
  v('XrExE9yKIg1WjnnlVkGX', 'Matilda, chuyên nghiệp', 'nữ'),
  v('hpp4J3VqNfWAUOO0d1Us', 'Bella, sáng, chuyên nghiệp', 'nữ'),
  v('pFZP5JQG7iQjIQuC4Bku', 'Lily, mềm như nhung', 'nữ'),
  v('SAz9YHcvj6GT2YYXdXww', 'River, trung tính', 'trung tính'),
];

export const PROVIDERS = {
  grok: {
    title: 'Grok Voice', service: 'vilao', model: 'mgr/grok-voice-latest', price: 100, extra: { language: 'vi' },
    page: 'https://vilao.ai/vi/model/mgr/grok-voice-latest',
    note: 'Có tag cảm xúc. Không có giọng Việt bản xứ.',
    defaultVoice: 'leo', customVoice: true, customHint: 'Tên giọng Grok khác, ví dụ: rex',
    voices: [
      v('leo', 'Leo', 'nam', true), v('sal', 'Sal', '', true), v('atlas', 'Atlas', '', true),
      v('ara', 'Ara', 'nữ', true), v('eve', 'Eve', 'nữ', true), v('luna', 'Luna', '', true),
      ...'rex carina zagan helix orion iris altair zenith perseus helios lux kepler rigel cosmo celeste ursa sirius lumen castor naksh'
        .split(' ').map(n => v(n, n[0].toUpperCase() + n.slice(1), '')),
    ],
  },
  google: {
    title: 'Gemini Chirp', service: 'vilao', model: 'vuxv/gemini-chirp-tts', price: 149, extra: {},
    page: 'https://vilao.ai/vi/model/vuxv/gemini-chirp-tts',
    note: 'Không có tag cảm xúc, chỉ chỉnh bằng dấu câu. Tránh viết HOA cả từ.',
    defaultVoice: 'Puck', customVoice: false,
    voices: [
      ...names('Puck Charon Achird Algenib Algieba Alnilam Enceladus Fenrir Iapetus Orus Rasalgethi Sadachbia Sadaltager Schedar Umbriel Zubenelgenubi', 'nam', ['Puck', 'Charon']),
      ...names('Kore Aoede Achernar Autonoe Callirrhoe Despina Erinome Gacrux Laomedeia Leda Pulcherrima Sulafat Vindemiatrix Zephyr', 'nữ', ['Kore', 'Aoede']),
    ],
  },
  elevenlabs: {
    title: 'Eleven v4', service: 'vilao', model: 'avrt/eleven_v4', price: 15, extra: {},
    page: 'https://vilao.ai/vi/model/avrt/eleven_v4',
    note: 'Có tag cảm xúc. Seller dùng tài khoản miễn phí nên giọng trong Voice Library bị từ chối.',
    defaultVoice: 'JBFqnCBsd6RMkjVDRZzb', customVoice: true, customHint: 'Voice ID của ElevenLabs',
    voices: ELEVEN_VOICES,
  },
  gemini: {
    title: 'Gemini 3.8 Flash', service: 'google', model: 'gemini-3.8-flash-tts', options: ['style', 'temperature'], get pricePerMinute() { return perMinute(9); },
    page: 'https://aistudio.google.com/generate-speech?model=gemini-3.8-flash-tts',
    note: 'Có style, tag cảm xúc và 40 giọng Việt bản xứ. Tính tiền theo độ dài audio.',
    defaultVoice: 'en-us-riko', customVoice: true, customHint: 'Tên hoặc mã giọng Google, hoặc voice_…',
    voices: [
      ['Puck', 'vui tươi', 'nam'], ['Charon', 'truyền đạt thông tin', 'nam'], ['Achird', 'thân thiện', 'nam'], ['Zubenelgenubi', 'đời thường', 'nam'],
      ['Sadachbia', 'sống động', 'nam'], ['Fenrir', 'hào hứng', 'nam'], ['Umbriel', 'thoải mái', 'nam'], ['Algieba', 'mượt', 'nam'],
      ['Iapetus', 'rõ ràng', 'nam'], ['Orus', 'chắc', 'nam'], ['Alnilam', 'chắc', 'nam'], ['Sadaltager', 'am hiểu', 'nam'], ['Rasalgethi', 'truyền đạt thông tin', 'nam'],
      ['Schedar', 'đều', 'nam'], ['Algenib', 'khàn', 'nam'], ['Enceladus', 'nhiều hơi thở', 'nam'],
      ['Kore', 'chắc', 'nữ'], ['Sulafat', 'ấm', 'nữ'], ['Aoede', 'nhẹ nhàng, thoáng', 'nữ'], ['Zephyr', 'sáng', 'nữ'], ['Laomedeia', 'vui tươi', 'nữ'],
      ['Leda', 'trẻ trung', 'nữ'], ['Callirrhoe', 'thoải mái', 'nữ'], ['Autonoe', 'sáng', 'nữ'], ['Despina', 'mượt', 'nữ'], ['Erinome', 'rõ ràng', 'nữ'],
      ['Achernar', 'mềm', 'nữ'], ['Gacrux', 'chững chạc', 'nữ'], ['Pulcherrima', 'thẳng thắn', 'nữ'], ['Vindemiatrix', 'dịu dàng', 'nữ'],
    ].map(([id, trait, gender]) => v(id, `${id}, ${trait}`, gender)),
  },
};
// Flash-Lite dùng chung giọng, style và cách gọi với Flash, rẻ hơn 1/3.
const { pricePerMinute: _, ...flash } = PROVIDERS.gemini;
PROVIDERS['gemini-lite'] = {
  ...flash, title: 'Gemini 3.8 Flash-Lite', model: 'gemini-3.8-flash-lite-tts', voicesOf: 'gemini', get pricePerMinute() { return perMinute(6); },
  page: 'https://aistudio.google.com/generate-speech?model=gemini-3.8-flash-lite-tts',
  note: 'Cùng giọng và style với Flash, rẻ hơn 1/3. Google khuyên dùng Flash khi cần diễn cảm nhiều nhất.',
};
PROVIDERS['eleven-v4'] = {
  title: 'Eleven v4', service: 'elevenlabs', model: 'eleven_v4', options: ['stability', 'similarity'], pricePerThousand: perThousandChars(0.08),
  page: 'https://elevenlabs.io/docs/overview/models#eleven-v4',
  note: 'Bản chất lượng cao nhất, có tag cảm xúc. Giọng Voice Library cần gói ElevenLabs trả phí.',
  defaultVoice: 'JBFqnCBsd6RMkjVDRZzb', customVoice: true, customHint: 'Voice ID của ElevenLabs',
  voices: ELEVEN_VOICES.map(({ verified, ...x }) => x),
};
PROVIDERS['eleven-v4-turbo'] = {
  ...PROVIDERS['eleven-v4'], title: 'Eleven v4 Turbo', model: 'eleven_v4_turbo', voicesOf: 'eleven-v4', socket: true, pricePerThousand: perThousandChars(0.04),
  page: 'https://elevenlabs.io/docs/overview/models#eleven-v4-turbo',
  note: 'Cùng giọng và tag với v4, giá một nửa, trả audio nhanh hơn.',
};
for (const p of Object.values(PROVIDERS)) p.name = `${p.title} - ${SERVICES[p.service].short}`;
// Thứ tự hiện trong ô chọn: theo nhà cung cấp.
export const ORDER = ['gemini', 'gemini-lite', 'eleven-v4', 'eleven-v4-turbo', 'elevenlabs', 'grok', 'google'];

const COMMON = `- Giữ nguyên ý và lời văn. Không thêm câu mới, không giải thích.
- Giữ nguyên từ tiếng Anh (idea, plan, review, agent...). Được sửa lỗi gõ rõ ràng.
- Câu dài thì ngắt thành câu ngắn. Đổi "1. 2. 3." thành "Thứ nhất, Thứ hai, Thứ ba". Bỏ ký hiệu không đọc được như "->" hay gạch đầu dòng.
- Cảm xúc phải khớp nội dung từng câu. Dùng ít, đúng chỗ, câu bình thường thì để yên.`;

export const GUIDES = {
  grok: `Provider: Grok (xAI). Có hai loại tag.

1. Tag chèn tại một điểm:
[pause] [long-pause] [laugh] [chuckle] [giggle] [cry] [sigh] [breath] [inhale] [exhale] [tsk] [hum-tune]

2. Tag bọc quanh cả cụm từ hoặc cả câu, phải có thẻ đóng:
<emphasis>nhấn mạnh</emphasis>
<build-intensity>dâng dần</build-intensity>  <decrease-intensity>dịu dần</decrease-intensity>
<slow>chậm</slow>  <fast>nhanh</fast>
<higher-pitch>cao giọng</higher-pitch>  <lower-pitch>trầm giọng</lower-pitch>
<soft>nhẹ</soft>  <whisper>thì thầm</whisper>  <loud>lớn</loud>

Quy tắc:
- Đặt tag đúng chỗ người thật sẽ biểu cảm. Tag bọc hợp với cả cụm hơn là một từ lẻ.
- Kết hợp tag với dấu câu, đừng chồng nhiều tag. Ví dụ: Thật hả? [laugh] Hay quá!
- KHÔNG dùng [breath] [inhale] [exhale] [sigh] trừ khi nội dung thật sự cần: chúng tạo tiếng thở rõ, nghe rất mệt.
- Tối đa khoảng một tag mỗi câu. Đừng lạm dụng [pause], bài sẽ rời rạc.
- Tiếng cười chỉ đặt sau câu đùa thật sự, không đặt sau câu hỏi nghiêm túc.`,
  google: `Provider: Google (Gemini Chirp HD). KHÔNG có tag cảm xúc. Mọi tag như [laugh] hay <emphasis> đều không dùng được, đừng thêm vào.

Ngữ điệu chỉ đến từ câu chữ và dấu câu:
- Dấu chấm: dừng hẳn, nghỉ dài hơn. Dấu phẩy: nghỉ ngắn.
- Dấu ba chấm (...): ngừng lâu, tạo hồi hộp. Gạch ngang ( - ): khựng nhẹ hoặc rẽ ý.
- Dấu hỏi và chấm than: chỉ dùng ở câu thật sự hỏi hoặc phấn khích.
- Xuống dòng giữa các ý lớn.

Quy tắc:
- Muốn nhấn một ý thì tách nó thành câu ngắn riêng, đặt ý quan trọng ở cuối câu.
- Dùng cách nói đời thường, như đang nói chuyện.
- KHÔNG viết HOA cả từ: khi thử tiếng Việt, "MÌNH" và "NÓ" viết hoa bị đọc sai. Đổi hết về chữ thường, trừ tên riêng và từ viết tắt như AI, CRM.
- Không dùng SSML.`,
  elevenlabs: `Provider: ElevenLabs (Eleven v4). Tag là cụm tiếng Anh trong ngoặc vuông, đặt NGAY TRƯỚC đoạn cần đổi giọng.

Tag gợi ý:
- Cảm xúc, cách nói: [excited] [curious] [happy] [warmly] [thoughtful] [reassuring] [sarcastic] [mischievously] [casual] [dramatically]
- Mô tả tự do cũng được: [Gradually building energy] [Quick, light, playful pace] [lower, thoughtful]
- Phản ứng: [laughs] [soft chuckle] [giggle] [whispers]
- Ngắt nghỉ: [pause] [short pause] [long pause]

Quy tắc:
- Viết HOA một từ để nhấn mạnh. Mỗi câu nhấn nhiều nhất một chỗ.
- Dấu ba chấm (...) tạo khoảng ngừng và sức nặng. Dấu câu thường tạo nhịp tự nhiên.
- KHÔNG dùng SSML như <break>, và không dùng tag bọc kiểu <slow>...</slow>.
- Tag phải hợp với giọng đã chọn: giọng trầm tĩnh thì khó hét, giọng sôi nổi thì khó thì thầm.
- Tránh [sighs] [exhales] và các tag tiếng thở, trừ khi nội dung thật sự cần.
- Khoảng 2 đến 4 câu mới cần một tag. Không viết lời dẫn cảm xúc ngoài ngoặc vuông, vì nó sẽ bị đọc thành lời.`,
};

GUIDES.gemini = `Provider: Gemini 3.8 Flash TTS. Có hai cách điều khiển, đừng lẫn với nhau.

1. Phong cách cho cả một đoạn: viết một dòng riêng "STYLE: ..." bằng tiếng Anh, ngắn gọn, ngay trước đoạn đó. Dòng này không bị đọc lên.
STYLE: warm, casual, slightly amused
STYLE: confident, building energy
STYLE: calm, speaking slowly
Các style có sẵn của Google, dùng được nguyên câu:
${STYLES.map(x => `STYLE: ${x.text}`).join('\n')}

2. Tag tại một điểm, tiếng Anh, trong ngoặc nhọn, KHÔNG có thẻ đóng:
<short pause> <long pause> <laugh> <chuckle> <giggle> <gasp> <tsk> <whispers>

Ví dụ:
STYLE: casual, curious
Vậy sao không cho khách dùng luôn con AI của mình? <short pause> Nghe hơi liều nhỉ. <chuckle>
STYLE: confident, firm
Nhưng mình muốn nó thực sự làm việc.

Quy tắc:
- Chỉ mở STYLE mới khi cảm xúc thật sự đổi. Cả bài thường chỉ cần 2 đến 5 đoạn.
- STYLE chỉ tả cảm xúc, nhịp, cao độ. Không ghi tuổi, giới tính, tên hay vùng miền, và không viết dài: dễ làm giọng bị trôi.
- KHÔNG dùng <breath> <sigh> <exhales> <heavy breath> trừ khi nội dung thật sự cần, vì tiếng thở nghe rất mệt.
- Dùng dấu phẩy, dấu ba chấm (...) để tạo ngập ngừng tự nhiên. Hạn chế viết HOA cả từ, chỉ để nhấn một từ then chốt.
- Không dùng tag âm thanh như vỗ tay, tiếng động.`;

GUIDES['gemini-lite'] = GUIDES.gemini;
GUIDES['eleven-v4'] = GUIDES['eleven-v4-turbo'] = GUIDES.elevenlabs;

export const buildPrompt = (provider, text) => `Bạn là biên tập viên lời đọc. Hãy viết lại ĐOẠN VĂN ở cuối thành bản có ngữ điệu, cảm xúc tự nhiên để đưa vào máy đọc tiếng Việt pha tiếng Anh.

## CÁCH THÊM NGỮ ĐIỆU

${GUIDES[provider]}

## YÊU CẦU CHUNG

${COMMON}
- Chỉ trả về đoạn văn đã sửa (kèm tag nếu provider có), không lời dẫn, không khung code.

## ĐOẠN VĂN

${text}
`;
