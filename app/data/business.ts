// All business details in one place. Edit here, and the whole site updates.

export const business = {
  name: "קהלני חשבונאות ומיסים",
  tagline: "ייעוץ מס · הנהלת חשבונות",
  email: "office@ktax.co.il",
  whatsapp: {
    display: "050-824-8253",
    intl: "972508248253",
  },
  address: {
    street: "מוטה גור 7",
    detail: "כניסה C, קומה 2",
    city: "פתח תקווה",
  },
  hours: { days: "א׳–ה׳", time: "09:00–18:00" },
  stats: [
    { value: "25+", label: "שנות ניסיון" },
    { value: "400+", label: "לקוחות פעילים" },
    { value: "1:1", label: "יחס אישי, בלי מוקד" },
  ],
} as const;

export const fullAddress = `${business.address.street}, ${business.address.city}`;

export const links = {
  tel: `tel:+${business.whatsapp.intl}`,
  whatsapp: (text?: string) =>
    `https://wa.me/${business.whatsapp.intl}${text ? `?text=${encodeURIComponent(text)}` : ""}`,
  mail: `mailto:${business.email}`,
  waze: `https://waze.com/ul?q=${encodeURIComponent(fullAddress)}&navigate=yes`,
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`,
};

export type Service = {
  id: string;
  title: string;
  tag: string;
  text: string;
  icon: IconName;
};

export type IconName =
  | "question" | "refund" | "report" | "ledger" | "capital"
  | "shield" | "retire" | "more" | "person" | "speech" | "clock";

export const services: Service[] = [
  { id: "consulting", icon: "question", tag: "פגישת ייעוץ", title: "ייעוץ מס",
    text: "תכנון מס לפני שמקבלים החלטה: פתיחת עסק עצמאי, השקעה, מכירת נכס או שינוי בקריירה." },
  { id: "refunds", icon: "refund", tag: "טופס 135", title: "החזרי מס",
    text: "בדיקה של שנות המס הפתוחות ואיתור כסף ששילמת ביתר. שכירים רבים זכאים להחזר ולא יודעים." },
  { id: "annual", icon: "report", tag: "טופס 1301", title: "דוחות שנתיים",
    text: "הכנה והגשה של הדוח השנתי לעצמאים ולשכירים עם הכנסות נוספות, בזמן ובדיוק." },
  { id: "bookkeeping", icon: "ledger", tag: "שוטף", title: "הנהלת חשבונות",
    text: "לעוסקים פטורים ומורשים: רישום חודשי, דיווחי מע״מ ומקדמות, כדי שהעסק יתנהל מסודר לאורך כל השנה." },
  { id: "capital", icon: "capital", tag: "לפי דרישה", title: "הצהרות הון",
    text: "הכנת הצהרת הון מלאה ומדויקת, כולל התאמה לשנים קודמות והסבר על כל סעיף." },
  { id: "representation", icon: "shield", tag: "מס הכנסה · מע״מ · ביטוח לאומי", title: "ייצוג מול הרשויות",
    text: "אנחנו עומדים מולם בשבילך: דיונים בשומות, השגות, ביקורות ותיאומי מס." },
  { id: "retirement", icon: "retire", tag: "טופס 161", title: "ייעוץ פרישה",
    text: "תכנון נכון של מענקי פרישה, קצבאות ופריסת מס, כדי שיישאר לך יותר אחרי הפרישה." },
  { id: "more", icon: "more", tag: "ועוד", title: "שאלה אחרת?",
    text: "פתיחת תיק במס הכנסה, סגירת עסק, מיסוי שכר דירה ועוד. ספרו לנו במה מדובר." },
];

export const reasons: { title: string; text: string; icon: IconName }[] = [
  { icon: "person", title: "איש קשר אחד",
    text: "אין מוקד ואין העברות בין נציגים. מדברים ישירות עם מי שמכיר את התיק שלך." },
  { icon: "speech", title: "הסבר בשפה פשוטה",
    text: "לפני כל הגשה מסבירים מה מוגש, למה, וכמה זה צפוי לעלות או להחזיר לך." },
  { icon: "clock", title: "עמידה בזמנים",
    text: "מעקב אחרי מועדי הגשה ותזכורות מראש, כדי שלא יגיעו קנסות ולא מכתבים מפתיעים." },
  { icon: "shield", title: "ניסיון מול הרשויות",
    text: "יותר מ-25 שנה של דיונים בשומות וביקורות. יודעים מה מבקשים ואיך להציג את הדברים נכון." },
];

export const steps = [
  { title: "שיחה ראשונה", text: "מספרים לנו במה מדובר, בוואטסאפ, במייל או בטופס באתר." },
  { title: "בדיקת מסמכים", text: "אנחנו אומרים בדיוק אילו מסמכים צריך ובודקים מה מגיע לך." },
  { title: "טיפול עד הסוף", text: "מגישים, עוקבים ומעדכנים אותך עד שהעניין סגור." },
];
