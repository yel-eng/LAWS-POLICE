import streamlit as st
from google import genai

# عنوان الصفحة
st.set_page_config(page_title="مساعد الموارد البشرية", page_icon="", layout="centered")

# العنوان
st.title("🤖 مساعد الموارد البشرية")
st.markdown("### متخصص في قانون العمل المصري رقم 12 لسنة 2003")

# المفتاح API
API_KEY = "AQ.Ab8RN6JLTAdFP-CiZPeR2qAc98HWMLHL8V_rJAXz6viJJh3wLg"

try:
    client = genai.Client(api_key=API_KEY)
except:
    st.error("⚠️ مشكلة في الاتصال بـ Google API")
    st.stop()

# تهيئة تاريخ المحادثة
if "messages" not in st.session_state:
    st.session_state.messages = []

# عرض الرسائل السابقة
for message in st.session_state.messages:
    with st.chat_message(message["role"]):
        st.markdown(message["content"])

# خانة إدخال السؤال
if prompt := st.chat_input("اسألي عن إجازاتك، مكافأة نهاية الخدمة، أو حقوقك..."):
    # إضافة رسالة المستخدم
    st.session_state.messages.append({"role": "user", "content": prompt})
    with st.chat_message("user"):
        st.markdown(prompt)
    
    # توليد الرد من البوت
    with st.chat_message("assistant"):
        with st.spinner("جاري البحث في القانون..."):
            try:
                response = client.models.generate_content(
                    model='gemini-3.6-flash',
                    contents=f"""أنت مساعد موارد بشرية متخصص في قانون العمل المصري رقم 12 لسنة 2003.
مهمتك:
1. الإجابة على أسئلة الموظفين بدقة وبلغة عربية مهنية ومبسطة.
2. إذا لم تكن متأكداً، قولي: "يرجى مراجعة قسم الموارد البشرية".
3. لا تختلقي معلومات أبداً.

سؤال الموظف: {prompt}"""
                )
                st.markdown(response.text)
                st.session_state.messages.append({"role": "assistant", "content": response.text})
            except Exception as e:
                st.markdown(f"⚠️ عذراً، حدث خطأ: {str(e)}")

# أمثلة سريعة في الشريط الجانبي
with st.sidebar:
    st.header(" أمثلة للأسئلة:")
    st.markdown("- كم يوم إجازة سنوية أحصل عليها؟")
    st.markdown("- كيف يتم حساب مكافأة نهاية الخدمة؟")
    st.markdown("- ما هي حقوق المرأة في إجازة الأمومة؟")
    st.markdown("---")
    st.markdown("**بوت مجاني 100%** 🎉")
