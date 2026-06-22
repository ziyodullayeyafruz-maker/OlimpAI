function askAI() {

    let q = document.getElementById("question").value.toLowerCase();
    let answer = document.getElementById("answer");

    if(q === ""){
        answer.innerHTML = "❌ Savol kiriting!";
    }

    else if(q.includes("repository")){
        answer.innerHTML = "📁 Repository - GitHubdagi loyiha papkasi.";
    }
    else if(q.includes("git")){
        answer.innerHTML = "🔥 Git - loyihadagi o'zgarishlarni boshqarish tizimi.";
    }
    else if(q.includes("html")){
        answer.innerHTML = "🌐 HTML - web sahifalar yaratish tili.";
    }
    else if(q.includes("css")){
        answer.innerHTML = "🎨 CSS - sayt dizaynini chiroyli qilish uchun ishlatiladi.";
    }
    else if(q.includes("javascript")){
        answer.innerHTML = "⚡ JavaScript - saytga harakat va funksiyalar qo'shadi.";
    }
    
    else if(q.includes("python")){
    answer.innerHTML =
    "🐍 Python - sun'iy intellekt va dasturlash uchun mashhur til.";
}

else if(q.includes("algoritm")){
    answer.innerHTML =
    "📚 Algoritm - ma'lum bir masalani yechish uchun qadamlar ketma-ketligi.";
}

else if(q.includes("ai")){
    answer.innerHTML =
    "🤖 Sun'iy intellekt - kompyuterlarning inson kabi fikrlash va o'rganishga urinish texnologiyasi.";
}

else if(q.includes("github")){
    answer.innerHTML =
    "🐙 GitHub - dasturchilar kodlarini saqlaydigan va ulashadigan platforma.";
}
else if(q.includes("afruzbek")){
    answer.innerHTML =
    "😎 Afruzbek - OlimpAI asoschisi va kelajakdagi AI muhandisi.";
}
else if(q.includes("Telegram nima ?")){
    answer.innerHTML =
    "📱 Telegram - internet orqali xabar almashish, qo'ng'iroq qilish va fayl yuborish uchun mo'ljallangan messenjer.";
}

else if(q.includes("telegram bot nima ?")){
    answer.innerHTML =
    "🤖 Telegram bot - Telegram ichida ishlaydigan avtomatik dastur.";
}

else if(q.includes("telegram kim yaratgan")){
    answer.innerHTML =
    "👨‍💻 Telegram messenjeri Pavel Durov tomonidan yaratilgan.";
}

else if(q.includes("telegram qachon yaratilgan")){
    answer.innerHTML =
    "📅 Telegram 2013-yilda ishga tushirilgan.";
}

else if(q.includes("telegram kanal")){
    answer.innerHTML =
    "📢 Telegram kanal - ko'p odamlarga xabar tarqatish uchun mo'ljallangan sahifa.";
}

else if(q.includes("telegram guruh")){
    answer.innerHTML =
    "👥 Telegram guruh - foydalanuvchilar bir-biri bilan muloqot qiladigan chat.";
}

else if(q.includes("telegram premium")){
    answer.innerHTML =
    "⭐ Telegram Premium - qo'shimcha imkoniyatlar beradigan pullik obuna.";
}

else if(q.includes("telegram web")){
    answer.innerHTML =
    "🌐 Telegram Web - Telegramning brauzer orqali ishlaydigan versiyasi.";
}

else if(q.includes("telegram xavfsizmi")){
    answer.innerHTML =
    "🔒 Telegram foydalanuvchi ma'lumotlarini himoya qilish uchun turli xavfsizlik texnologiyalaridan foydalanadi.";
}

else if(q.includes("telegramda qanday akkaunt ochiladi")){
    answer.innerHTML =
    "📲 Telegram akkauntini telefon raqami yordamida ro'yxatdan o'tkazish mumkin.";
}
else if(q.includes("mashina")){
    answer.innerHTML =
    "🚗 Mashina - odamlar va yuklarni tashish uchun mo'ljallangan transport vositasi.";
}

else if(q.includes("avtomobil")){
    answer.innerHTML =
    "🚙 Avtomobil - ichki yonuv yoki elektr dvigatel yordamida harakatlanadigan transport vositasi.";
}

else if(q.includes("mashina kim yaratgan")){
    answer.innerHTML =
    "👨‍🔧 Birinchi zamonaviy avtomobilni Karl Benz yaratgan.";
}

else if(q.includes("elektromobil")){
    answer.innerHTML =
    "🔋 Elektromobil - elektr energiyasi yordamida harakatlanadigan avtomobil.";
}

else if(q.includes("dvigatel")){
    answer.innerHTML =
    "⚙️ Dvigatel - mashinani harakatga keltiradigan asosiy qurilma.";
}

else if(q.includes("benzin")){
    answer.innerHTML =
    "⛽ Benzin - ko'plab avtomobillarda ishlatiladigan yoqilg'i turi.";
}

else if(q.includes("dizel")){
    answer.innerHTML =
    "🚛 Dizel - ayrim avtomobillarda va yuk mashinalarida ishlatiladigan yoqilg'i.";
}

else if(q.includes("tesla")){
    answer.innerHTML =
    "🔋 Tesla - elektromobillar ishlab chiqaruvchi mashhur kompaniya.";
}

else if(q.includes("eng tez mashina qaysi ?")){
    answer.innerHTML =
    "🏎️ Dunyodagi eng tez mashinalar juda yuqori tezlikka erisha oladi.";
}

else if(q.includes("mashina gildiragi nima ?")){
    answer.innerHTML =
    "🛞 G'ildirak mashinaning yo'lda harakatlanishini ta'minlaydi.";
}

else if(q.includes("rul nima ?")){
    answer.innerHTML =
    "🎮 Rul mashinaning yo'nalishini boshqarish uchun ishlatiladi.";
}

else if(q.includes("tormoz nima ?")){
    answer.innerHTML =
    "🛑 Tormoz mashinani sekinlashtirish yoki to'xtatish uchun xizmat qiladi.";
}

else if(q.includes("mashina akkumulyatori nima ?")){
    answer.innerHTML =
    "🔋 Akkumulyator mashinaning elektr tizimini quvvat bilan ta'minlaydi.";
}

else if(q.includes("sport mashinasi nima ?")){
    answer.innerHTML =
    "🏁 Sport mashina yuqori tezlik va kuchli dvigatelga ega avtomobildir.";
}

else if(q.includes("svetofor nima ?")){
    answer.innerHTML =
    "🚦 Svetofor yo'l harakatini tartibga soluvchi qurilma.";
}
else if(q.includes("ai")){
    answer.innerHTML =
    "🤖 AI (Sun'iy Intellekt) - kompyuterlarning inson kabi fikrlash va o'rganishga urinish texnologiyasi.";
}

else if(q.includes("suniy intellekt")){
    answer.innerHTML =
    "🤖 Sun'iy intellekt - ma'lumotlarni tahlil qilib, qaror qabul qila oladigan texnologiya.";
}

else if(q.includes("chatgpt")){
    answer.innerHTML =
    "💬 ChatGPT - OpenAI tomonidan yaratilgan sun'iy intellekt yordamchisi.";
}

else if(q.includes("openai")){
    answer.innerHTML =
    "🚀 OpenAI - sun'iy intellekt texnologiyalarini yaratuvchi kompaniya.";
}

else if(q.includes("claude")){
    answer.innerHTML =
    "🧠 Claude - Anthropic kompaniyasi yaratgan sun'iy intellekt modeli.";
}

else if(q.includes("gemini")){
    answer.innerHTML =
    "✨ Gemini - Google tomonidan yaratilgan sun'iy intellekt modeli.";
}

else if(q.includes("robot")){
    answer.innerHTML =
    "🤖 Robot - dastur yoki qurilma bo'lib, vazifalarni avtomatik bajaradi.";
}

else if(q.includes("machine learning")){
    answer.innerHTML =
    "📚 Machine Learning - kompyuterlarning ma'lumotlardan o'rganish usuli.";
}

else if(q.includes("neyron tarmoq")){
    answer.innerHTML =
    "🧠 Neyron tarmoq - inson miyasi ishlashidan ilhomlangan AI modeli.";
}

else if(q.includes("ai nima qila oladi")){
    answer.innerHTML =
    "⚡ AI matn yozishi, tarjima qilishi, rasm yaratishi va savollarga javob berishi mumkin.";
}

else if(q.includes("ai xavflimi")){
    answer.innerHTML =
    "⚠️ AI foydali texnologiya, lekin undan mas'uliyat bilan foydalanish kerak.";
}

else if(q.includes("ai dasturchi")){
    answer.innerHTML =
    "👨‍💻 AI dasturchi - sun'iy intellekt tizimlarini yaratadigan mutaxassis.";
}

else if(q.includes("ai kelajagi")){
    answer.innerHTML =
    "🚀 AI kelajakda ta'lim, tibbiyot va texnologiyada katta rol o'ynashi kutilmoqda.";
}

else if(q.includes("ai bilan pul ishlash")){
    answer.innerHTML =
    "💰 AI yordamida dasturlar yaratish, xizmatlar ko'rsatish va bizneslarni rivojlantirish mumkin.";
}

else if(q.includes("ai qanday ishlaydi")){
    answer.innerHTML =
    "⚙️ AI katta hajmdagi ma'lumotlarni tahlil qilib, ulardan o'rganadi.";
}

else if(q.includes("olimpai")){
    answer.innerHTML =
    "🏆 OlimpAI - Afruzbek tomonidan yaratilayotgan AI Olimpiada Murabbiyi loyihasi.";
}
else if(q.includes("2+2")){
    answer.innerHTML =
    "🧮 2 + 2 = 4";
}

else if(q.includes("5*5")){
    answer.innerHTML =
    "🧮 5 × 5 = 25";
}

else if(q.includes("10-3")){
    answer.innerHTML =
    "🧮 10 - 3 = 7";
}

else if(q.includes("12/3")){
    answer.innerHTML =
    "🧮 12 ÷ 3 = 4";
}

else if(q.includes("kvadrat")){
    answer.innerHTML =
    "📐 Kvadratning yuzi = tomon × tomon.";
}

else if(q.includes("uchburchak")){
    answer.innerHTML =
    "📐 Uchburchak yuzi = (asos × balandlik) / 2.";
}

else if(q.includes("algoritm misol")){
    answer.innerHTML =
    "📚 Misol: Choy tayyorlash algoritmi: 1) Suv qaynatish 2) Choy solish 3) Damlash.";
}
else{
    try{
        answer.innerHTML =
        "🧮 Javob: " + eval(q);
    }
    catch{
        answer.innerHTML =
        "🤖 Kechirasiz, bu savolga hali javob bera olmayman.";
    }
}
}