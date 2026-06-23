import { useState } from "react";

import generateFingerprint from "../utils/fingerprint";
import API_URL from "../api";
function VoteForm() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [score, setScore] = useState("");

    const [party, setParty] = useState(
    "حزب الاستقلال"
  );

  const [region, setRegion] = useState(
    "جهة طنجة تطوان الحسيمة"
  );
      
  
      async function handleSubmit() {

  if (name.trim() === "") {
    setMessage("الاسم غير صالح");
    setMessageType("error");
    return;
  }

  const namePattern =
    /^[A-Za-zÀ-ÿ\u0600-\u06FF\s]{2,50}$/;

  if (!namePattern.test(name)) {
    setMessage("الاسم غير صالح");
    setMessageType("error");
    return;
  }

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    setMessage("البريد الإلكتروني غير صالح");
    setMessageType("error");
    return;
  }

  const scoreNumber = Number(score);

  if (
    isNaN(scoreNumber) ||
    scoreNumber < 1 ||
    scoreNumber > 10
  ) {
    setMessage(
      "التقييم يجب أن يكون بين 1 و 10"
    );
    setMessageType("error");
    return;
  }

  try {

    const payload = {
      Fingerprint: generateFingerprint(),
      Name: name,
      Email: email,
      Region: region,
      Party: party,
      Score: scoreNumber
    };

    const response = await fetch(
      API_URL,
      {
        method: "POST",
        body: JSON.stringify(payload)
      }
    );

    const result =
      await response.json();

    if (!result.success) {

      setMessage(result.message);
      setMessageType("error");

      return;

    }

    setMessage(
      "✅ تم إرسال التقييم بنجاح"
    );

    setMessageType("success");

    setName("");
    setEmail("");
    setScore("");

    setParty(
      "حزب الاستقلال"
    );

    setRegion(
      "جهة طنجة تطوان الحسيمة"
    );

  } catch (error) {

    setMessage(
      "حدث خطأ أثناء الإرسال"
    );

    setMessageType("error");

    console.error(error);

  }

}

      

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("");
  return (

    
    
    <section id="input-section">

      <h2 className="h2input">
        أضف تقييمك
      </h2>

      <input
        type="text"
        id="name"
        placeholder="الاسم الكامل"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        id="email"
        placeholder="لإميل الخاص بك"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      


      <select
        id="party"
        value={party}
        onChange={(e) => setParty(e.target.value)}
>
        <option value="حزب الاستقلال">حزب الاستقلال</option>
        <option value="التجمع الوطني للأحرار">التجمع الوطني للأحرار</option>
        <option value="حزب الأصالة والمعاصرة">حزب الأصالة والمعاصرة</option>
        <option value="حزب العدالة والتنمية">حزب العدالة والتنمية</option>
        <option value="الاتحاد الاشتراكي للقوات الشعبية">
          الاتحاد الاشتراكي للقوات الشعبية
        </option>
        <option value="الحركة الشعبية">الحركة الشعبية</option>
        <option value="حزب التقدم والاشتراكية">
          حزب التقدم والاشتراكية
        </option>
        <option value="الاتحاد الدستوري">الاتحاد الدستوري</option>
        <option value="جبهة القوى الديمقراطية">
          جبهة القوى الديمقراطية
        </option>
        <option value="الحركة الديمقراطية الاجتماعية">
          الحركة الديمقراطية الاجتماعية
        </option>
      </select>

      <select
          id="region"
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        >
        <option>جهة طنجة تطوان الحسيمة</option>
        <option>جهة الشرق</option>
        <option>جهة فاس مكناس</option>
        <option>جهة الرباط سلا القنيطرة</option>
        <option>جهة بني ملال خنيفرة</option>
        <option>جهة الدار البيضاء سطات</option>
        <option>جهة مراكش آسفي</option>
        <option>جهة درعة تافيلالت</option>
        <option>جهة سوس ماسة</option>
        <option>جهة كلميم واد نون</option>
        <option>جهة العيون الساقية الحمراء</option>
        <option>جهة الداخلة وادي الذهب</option>
      </select>

      <input
        type="number"
        id="score"
        min="1"
        max="10"
        placeholder="أدخل تقييمك من 1 إلى 10"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />

      {message && (
      <p className={`form-message ${messageType}`}>
       {message}
       </p>
      )}

      <button
          type="button"
          onClick={handleSubmit}
        >
          إرسال
        </button>

    </section>
  );
}

export default VoteForm;