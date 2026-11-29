# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
# SeriesHub (React)

אפליקציית קטלוג סדרות ב־React המציגה סדרות, סינון לפי מצב שידור, מיון לפי שנת התחלה, שמירת סדרות ופתיחת עונות ופרקים עם הצבעה.

## הרצת הפרויקט

```bash
npm install
npm run dev
1. למה המסך לא השתנה בתקלה #3 ומה useState עושה אחרת?
משתנה רגיל (let votes) לא מחובר למחזור החיים של React, ולכן שינוי הערך שלו לא מודיע ל־React שצריך לרנדר מחדש את הרכיב וגם מתאפס בכל רינדור חדש. useState שומר את הערך בין רינדורים ומפעיל רינדור מחדש של הרכיב בכל פעם שקוראים לפונקציית העדכון שלו, כך שהמסך מתעדכן לערך החדש.

2. איזה key בחרתם ב־SeriesList, ולמה לא כדאי להשתמש ב־index?
בחרתי ב־item.id כמפתח ייחודי לכל כרטיס סדרה. שימוש ב־index עלול לגרום לבלבול של React בזיהוי רכיבים כאשר הסדר משתנה במיון או כאשר פריטים מוסרים בסינון, משום שהאינדקס מייצג מיקום ברשימה ולא את הזהות האמיתית של הסדרה.

3. למה מיינתם עותק בחלק C3 ומה היה קורה למיון ישיר של series?
מתודת sort ממיינת את המערך במקום ומשנה אותו ישירות. מיון של series עצמו היה משנה את הסדר המקורי של הנתונים לכל אורך חיי האפליקציה, ולכן ביטול המיון או חישוב חוזר היו עלולים להסתמך על סדר שכבר השתנה. יצירת עותק ([...series]) שומרת על עקרון האי־שינוי (immutability) ומאפשרת לחשב את התצוגה בצורה נקייה ובטוחה.