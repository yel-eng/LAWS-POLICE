import gradio as gr

def chatbot(message, history):
    # هنا سنضع عقل الروبوت لاحقاً، الآن هو يرد بجملة تجريبية!
    return "أهلاً بك! أنا بوت الموارد البشرية، كيف يمكنني مساعدتكِ اليوم؟"

# واجهة الروبوت السحرية
demo = gr.ChatInterface(
    fn=chatbot,
    title="🤖 بوت قانون العمل المصري",
    description="اسألني عن إجازاتك أو سياسات الشركة!"
)

demo.launch()
