# تحسينات مشروع Product Catalog

## أهم باج: نوع الـ category غلط (string بدل number)
- قبل كده: `<option [value]="category.Id">` بيخلّي `selectedCategory` يتحوّل لـ **string** ("1", "2") بدل number.
- كان شغّال "بالغلط" بس بسبب المقارنة المرنة `==`. لو حد غيّرها لـ `===` كان هيقع.
- الحل: استخدمت `[ngValue]` بدل `[value]` فالقيمة بتفضل number، وبقت المقارنة `===` سليمة 100%.

## رفعت الكمبوننت على Signals
- `searchText` و `selectedCategory` و `cartCounter` و `productList` بقوا `signal`.
- الفلترة بقت `computed` بدل getter — الـ getter كان بيتنفّذ في كل دورة change detection؛ الـ computed بيتحسب بس لما حاجة فعلاً تتغيّر.
- الـ ngModel اترَبط بالـ signals عن طريق `[ngModel]="x()"` + `(ngModelChange)="x.set($event)"`.

## العربة (addToCart)
- بقى تحديث immutable للـ `productList` (نسخة جديدة) عشان الـ computed يعيد الحساب صح، بدل ما نعدّل الكائن in-place.

## الصور
- أضفت fallback: لو صورة المنتج فشلت تحمّل، بتظهر صورة بديلة (SVG inline data-URI) بدل الأيقونة المكسورة.

## تنضيف
- `product.css` كان بيعمل `@import bootstrap.css` تاني — وده بيكرّر الفريمورك كله جوّه الكمبوننت. اتشال (بوتستراب متحمّل عالمياً في `styles.css`).
- `app.ts` اتشال منه `RouterOutlet` (مستورد ومش مستخدم) و `title` signal الغير مستخدمة.
- متغيّر اللوب اتسمّى `product` (lowercase) بدل `Product` اللي كان بيتعارض مع اسم الكلاس.

## اللي اتظبط في الـ UI
- لاي آوت مرتّب بـ Bootstrap (row/cols responsive)، labels للـ a11y، `form-control` و `form-select` بالحجم الصح بدل `input-group-lg`، وكروت بنفس الارتفاع وزرار Buy تحت.

## app.spec.ts
- شِلت تست قديمة فاشلة بتدوّر على `<h1>Hello, Lab2</h1>` مش موجود.

## ملاحظة
- أسماء خصائص الـ interfaces (`Id`, `Name`, ...) سبتها PascalCase زي ما هي عشان تفضل متطابقة مع شكل الـ JSON اللي راجع من الـ API.
