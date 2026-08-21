const GITHUB_USER = "yel-eng";
const REPO_NAME = "LAWS-POLICE";

const htmlPage = `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>المستشار القانوني الذكي</title>
    <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        :root {
            --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            --gold-gradient: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
            --glass-bg: rgba(255, 255, 255, 0.1);
            --glass-border: rgba(255, 255, 255, 0.2);
        }
        body {
            font-family: 'Tajawal', sans-serif;
            background: linear-gradient(-45deg, #667eea, #764ba2, #f093fb, #4facfe);
            background-size: 400% 400%;
            animation: gradientShift 15s ease infinite;
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 15px;
        }
        @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        .floating-shapes {
            position: fixed; width: 100%; height: 100%;
            overflow: hidden; z-index: 0; pointer-events: none;
        }
        .shape {
            position: absolute; filter: blur(50px); opacity: 0.5;
            animation: float 20s infinite;
        }
        .shape:nth-child(1) {
            width: 400px; height: 400px;
            background: rgba(102, 126, 234, 0.4);
            border-radius: 50%; top: -100px; left: -100px;
        }
        .shape:nth-child(2) {
            width: 300px; height: 300px;
            background: rgba(240, 147, 251, 0.4);
            border-radius: 50%; bottom: -50px; right: -50px;
            animation-delay: 5s;
        }
        .shape:nth-child(3) {
            width: 250px; height: 250px;
            background: rgba(79, 172, 254, 0.4);
            border-radius: 50%; top: 50%; left: 50%;
            animation-delay: 10s;
        }
        @keyframes float {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 30px) scale(0.9); }
        }
        .chat-container {
            position: relative; z-index: 1;
            background: var(--glass-bg);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 2px solid var(--glass-border);
            width: 100%; max-width: 1000px;
            border-radius: 25px;
            box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37), 0 0 100px rgba(102, 126, 234, 0.3);
            padding: 20px;
            display: flex; flex-direction: column;
            height: 95vh;
            animation: containerEntrance 0.8s ease;
        }
        @keyframes containerEntrance {
            from { opacity: 0; transform: translateY(50px) scale(0.9); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .header {
            display: flex; align-items: center; justify-content: center;
            gap: 12px; padding-bottom: 12px;
            border-bottom: 2px solid rgba(255, 255, 255, 0.2);
            margin-bottom: 12px; flex-shrink: 0;
        }
        .logo {
            width: 40px; height: 40px;
            background: var(--gold-gradient);
            border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            font-size: 20px;
            box-shadow: 0 5px 15px rgba(255, 215, 0, 0.4);
            animation: logoPulse 2s infinite; flex-shrink: 0;
        }
        @keyframes logoPulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        h2 {
            background: var(--gold-gradient);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-size: 18px; font-weight: 800; margin: 0;
        }
        #chat-box {
            flex: 1; overflow-y: auto; padding: 20px;
            background: rgba(255, 255, 255, 0.05);
            border-radius: 15px; margin-bottom: 15px;
            border: 1px solid rgba(255, 255, 255, 0.1);
            scroll-behavior: smooth; min-height: 0;
        }
        #chat-box::-webkit-scrollbar { width: 8px; }
        #chat-box::-webkit-scrollbar-track { background: rgba(255, 255, 255, 0.1); border-radius: 10px; }
        #chat-box::-webkit-scrollbar-thumb { background: var(--primary-gradient); border-radius: 10px; }
        .message {
            margin-bottom: 15px; padding: 15px 20px;
            border-radius: 18px; max-width: 95%;
            line-height: 1.8; word-wrap: break-word;
            animation: messageSlide 0.4s ease; font-size: 15px;
        }
        @keyframes messageSlide {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .user-msg {
            background: var(--primary-gradient); color: white;
            margin-left: auto; border-bottom-right-radius: 5px;
            box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
        }
        .bot-msg {
            background: rgba(255, 255, 255, 0.15); color: white;
            margin-right: auto; border-bottom-left-radius: 5px;
            border-right: 3px solid rgba(255, 215, 0, 0.6);
            backdrop-filter: blur(10px);
        }
        .typing-indicator { display: inline-flex; align-items: center; gap: 5px; }
        .typing-indicator span {
            width: 7px; height: 7px;
            background: rgba(255, 255, 255, 0.7);
            border-radius: 50%; animation: typingBounce 1.4s infinite;
        }
        .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
        .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes typingBounce {
            0%, 60%, 100% { transform: translateY(0); }
            30% { transform: translateY(-8px); }
        }
        .input-group {
            display: flex; gap: 10px;
            align-items: center; flex-shrink: 0;
        }
        .input-wrapper { flex: 1; }
        input[type="text"] {
            width: 100%; padding: 14px 20px;
            border: 2px solid rgba(255, 255, 255, 0.2);
            border-radius: 50px; font-size: 15px;
            font-family: 'Tajawal', sans-serif;
            background: rgba(255, 255, 255, 0.1); color: white;
            outline: none; transition: all 0.3s ease;
            backdrop-filter: blur(10px);
        }
        input[type="text"]::placeholder { color: rgba(255, 255, 255, 0.6); }
        input[type="text"]:focus {
            border-color: rgba(255, 215, 0, 0.6);
            background: rgba(255, 255, 255, 0.15);
            box-shadow: 0 0 20px rgba(102, 126, 234, 0.4);
        }
        button {
            padding: 14px 28px;
            background: var(--gold-gradient); color: #2c3e50;
            border: none; border-radius: 50px;
            cursor: pointer; font-size: 15px; font-weight: 700;
            font-family: 'Tajawal', sans-serif;
            transition: all 0.3s ease;
            box-shadow: 0 5px 20px rgba(255, 215, 0, 0.4);
            white-space: nowrap;
        }
        button:hover { transform: translateY(-2px); box-shadow: 0 8px 25px rgba(255, 215, 0, 0.6); }
        button:disabled { background: rgba(255, 255, 255, 0.3); cursor: not-allowed; transform: none; }
        .features {
            display: flex; gap: 8px; justify-content: center;
            margin-top: 10px; flex-wrap: wrap; flex-shrink: 0;
        }
        .feature-tag {
            background: rgba(255, 255, 255, 0.1);
            padding: 5px 12px; border-radius: 15px;
            font-size: 11px; color: rgba(255, 255, 255, 0.9);
            border: 1px solid rgba(255, 255, 255, 0.15);
        }
        @media (max-width: 768px) {
            .chat-container { padding: 15px; height: 98vh; }
            h2 { font-size: 16px; }
            .message { max-width: 100%; font-size: 14px; padding: 12px 15px; }
            .input-group { flex-direction: column; }
            button { width: 100%; }
        }
    </style>
</head>
<body>
    <div class="floating-shapes">
        <div class="shape"></div>
        <div class="shape"></div>
        <div class="shape"></div>
    </div>
    <div class="chat-container">
        <div class="header">
            <div class="logo">⚖️</div>
            <h2>المستشار القانوني الذكي</h2>
        </div>
        <div id="chat-box">
            <div class="message bot-msg">
                 <strong>أهلاً وسهلاً!</strong> أنا مستشارك القانوني الشخصي.<br><br>
                اسألني عن أي شيء في لوائح الشركة، وهشرحلك بالتفصيل وبشكل مبسط.<br><br>
                <strong>يلا، ابدأي بسؤال! 💬</strong>
            </div>
        </div>
        <div class="input-group">
            <div class="input-wrapper">
                <input type="text" id="user-input" placeholder="اكتبي سؤالك هنا..." onkeypress="if(event.key === 'Enter') sendMessage()">
            </div>
            <button id="send-btn" onclick="sendMessage()">إرسال </button>
        </div>
        <div class="features">
            <span class="feature-tag">🎯 إجابات دقيقة</span>
            <span class="feature-tag"> سرعة فائقة</span>
            <span class="feature-tag">🔒 سرية تامة</span>
            <span class="feature-tag">📖 شرح مبسط</span>
        </div>
    </div>
    <script>
        function appendMessage(text, sender) {
            const chatBox = document.getElementById('chat-box');
            const msgDiv = document.createElement('div');
            msgDiv.className = 'message ' + (sender === 'user' ? 'user-msg' : 'bot-msg');
            msgDiv.innerHTML = text.replace(/\\n/g, '<br>');
            chatBox.appendChild(msgDiv);
            chatBox.scrollTop = chatBox.scrollHeight;
        }
        function showTypingIndicator() {
            const chatBox = document.getElementById('chat-box');
            const typingDiv = document.createElement('div');
            typingDiv.className = 'message bot-msg';
            typingDiv.id = 'typing-indicator';
            typingDiv.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
            chatBox.appendChild(typingDiv);
            chatBox.scrollTop = chatBox.scrollHeight;
        }
        function removeTypingIndicator() {
            const el = document.getElementById('typing-indicator');
            if (el) el.remove();
        }
        async function sendMessage() {
            const input = document.getElementById('user-input');
            const btn = document.getElementById('send-btn');
            const question = input.value.trim();
            if (!question) return;
            appendMessage(question, 'user');
            input.value = '';
            btn.disabled = true;
            btn.innerHTML = 'جاري البحث...';
            showTypingIndicator();
            try {
                const response = await fetch(window.location.href, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ question: question })
                });
                const data = await response.json();
                removeTypingIndicator();
                if (data.answer) appendMessage(data.answer, 'bot');
                else if (data.error) appendMessage('⚠️ خطأ: ' + data.error, 'bot');
                else appendMessage('عذراً، لم أتمكن من الفهم.', 'bot');
            } catch (error) {
                removeTypingIndicator();
                appendMessage('️ خطأ في الاتصال.', 'bot');
            } finally {
                btn.disabled = false;
                btn.innerHTML = 'إرسال 🚀';
                input.focus();
            }
        }
    </script>
</body>
</html>
`;

export default {
  async fetch(request, env) {
    if (request.method === "GET") {
      return new Response(htmlPage, { headers: { "Content-Type": "text/html; charset=utf-8" } });
    }
    if (request.method === "POST") {
      try {
        const data = await request.json();
        const question = data.question || "ما هو السؤال؟";
        let rulesUrl = `https://raw.githubusercontent.com/${GITHUB_USER}/${REPO_NAME}/main/rules.txt`;
        let rulesResponse = await fetch(rulesUrl);
        if (!rulesResponse.ok) {
          rulesUrl = `https://raw.githubusercontent.com/${GITHUB_USER}/${REPO_NAME}/master/rules.txt`;
          rulesResponse = await fetch(rulesUrl);
        }
        if (!rulesResponse.ok) throw new Error("ملف القوانين غير موجود");
        const rulesText = await rulesResponse.text();
        const prompt = `
أنت مستشار قانوني خبير وودود.
قواعد:
1. استخدم النص المرفق كمصدر أساسي
2. اشرح بشكل مبسط وودود
3. استخدم أمثلة عملية
4. إذا لم تجد المعلومة قل: "عذراً، هذه المعلومة غير موجودة في القوانين المرفقة"
5. ممنوع الاختراع
النص:
${rulesText}
السؤال: ${question}
        `.trim();
        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${env.GEMINI_API_KEY}`;
        let aiResponse;
        let attempts = 0;
        const maxAttempts = 3;
        while (attempts < maxAttempts) {
          aiResponse = await fetch(geminiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
          });
          if (aiResponse.ok) break;
          const errorText = await aiResponse.text();
          if (aiResponse.status === 503 && attempts < maxAttempts - 1) {
            attempts++;
            await new Promise(resolve => setTimeout(resolve, 2000 * attempts));
            continue;
          }
          throw new Error("Gemini API Error: " + errorText);
        }
        const aiData = await aiResponse.json();
        const answer = aiData.candidates?.[0]?.content?.parts?.[0]?.text || "لا توجد إجابة";
        return new Response(JSON.stringify({ answer }), {
          headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
        });
      } catch (error) {
        return new Response(JSON.stringify({ error: error.message }), { status: 500 });
      }
    }
    return new Response("Method not allowed", { status: 405 });
  }
};
