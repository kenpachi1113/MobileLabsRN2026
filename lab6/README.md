# Лабораторна робота №6 — React Native

**Тема:** Firebase Authentication та Firestore у React Native із використанням Expo Router.

**Студент:** Божко Кирило Дмитрович  
**Група:** ВТ-22-2

---

## Інструкція запуску

1. Клонувати репозиторій:
```bash
git clone https://github.com/MobileLabsRN2026/lab6.git
cd lab6
```

2. Встановити залежності:
```bash
npm install --legacy-peer-deps
```

3. Налаштувати Firebase:
   - Перейти на [console.firebase.google.com](https://console.firebase.google.com)
   - Створити новий проєкт
   - Увімкнути **Authentication → Email/Password**
   - Увімкнути **Firestore Database**
   - Скопіювати конфігурацію у `firebase.js`

4. Запустити:
```bash
npx expo start --clear
```

Відсканувати QR-код у застосунку **Expo Go** або запустити на емуляторі.

---

## Структура маршрутів (File-based routing)

```
app/
├── _layout.jsx                  # Кореневий макет (AuthProvider + Stack)
├── +not-found.jsx               # Екран 404
├── (auth)/
│   ├── _layout.jsx              # Макет публічних екранів (редирект якщо авторизований)
│   ├── login.jsx                # Вхід → /login
│   ├── register.jsx             # Реєстрація → /register
│   └── forgot-password.jsx      # Відновлення паролю → /forgot-password
└── (app)/
    ├── _layout.jsx              # Захищений макет (перевірка авторизації)
    ├── index.jsx                # Головний екран → /
    ├── profile.jsx              # Редагування профілю → /profile
    └── delete-account.jsx       # Видалення акаунту → /delete-account
```

---

## Опис реалізованого функціоналу

### Firebase Authentication (`context/AuthContext.jsx`)

| Метод | Опис |
|---|---|
| `register(email, password, name)` | Реєстрація через `createUserWithEmailAndPassword` + запис профілю у Firestore |
| `login(email, password)` | Вхід через `signInWithEmailAndPassword` |
| `logout()` | Вихід через `signOut` |
| `resetPassword(email)` | Відправка листа через `sendPasswordResetEmail` |
| `updateProfile(data)` | Оновлення даних у Firestore `users/{uid}` |
| `deleteAccount(password)` | Повторна автентифікація + `deleteUser` |

### Структура Firestore

**Колекція:** `users/{uid}`

```json
{
  "name": "Іван Петренко",
  "email": "ivan@example.com",
  "age": 21,
  "city": "Київ",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Правила безпеки Firestore

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Публічні екрани — група `(auth)`

- **Вхід** (`/login`) — поля Email та Пароль, посилання «Забули пароль?» та «Зареєструватися»
- **Реєстрація** (`/register`) — поля Ім'я, Email, Пароль, Підтвердження з валідацією
- **Відновлення паролю** (`/forgot-password`) — відправка листа на email через Firebase

### Захищені екрани — група `(app)`

- **Головний екран** (`/`) — відображення профілю (ім'я, email, вік, місто), кнопки редагування та виходу
- **Редагування профілю** (`/profile`) — зміна імені, віку та міста з оновленням у Firestore
- **Видалення акаунту** (`/delete-account`) — введення паролю, повторна автентифікація (`reauthenticateWithCredential`), видалення акаунту

### Повторна автентифікація

Перед видаленням акаунту викликається:
```js
const credential = EmailAuthProvider.credential(user.email, password);
await reauthenticateWithCredential(user, credential);
await deleteUser(user);
```
Це вимога Firebase для небезпечних операцій (видалення, зміна email).

### Слухач стану авторизації

```js
useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
    if (firebaseUser) {
      setUser(firebaseUser);
      await loadProfile(firebaseUser.uid);
    } else {
      setUser(null);
      setProfile(null);
    }
    setLoading(false);
  });
  return unsubscribe;
}, []);
```

---

## Скріншоти

![Екран входу](assets/screenshots/login.png)
![Реєстрація](assets/screenshots/register.png)
![Відновлення паролю](assets/screenshots/forgot_password.png)
![Головний екран](assets/screenshots/home.png)
![Редагування профілю](assets/screenshots/profile.png)
![Видалення акаунту](assets/screenshots/delete_account.png)

---

## Висновки

**1. Як Firebase Authentication відрізняється від власної реалізації авторизації (як у lab5)?**  
Firebase надає готову інфраструктуру: зашифроване зберігання паролів, управління сесіями, відновлення паролю, токени JWT — все це не потрібно реалізовувати вручну. У lab5 стан авторизації зберігався лише у пам'яті (React Context без бекенду), тому при перезавантаженні застосунку користувач виходив із системи. Firebase через `onAuthStateChanged` автоматично відновлює сесію між запусками.

**2. Для чого потрібна повторна автентифікація перед видаленням акаунту?**  
Firebase вимагає підтвердження особи перед небезпечними операціями (видалення акаунту, зміна email чи пароля). Це захист від сценарію, коли зловмисник отримав доступ до розблокованого телефону: без повторного введення паролю він не зможе видалити акаунт.

**3. Чим відрізняються `setDoc` та `updateDoc` у Firestore?**  
`setDoc` перезаписує весь документ — якщо поле не передане, воно зникне. `updateDoc` оновлює лише передані поля, залишаючи решту незміненими. Тому при реєстрації використовується `setDoc` (створення нового документа), а при редагуванні профілю — `updateDoc` (часткове оновлення).

**4. Як Firestore Security Rules захищають дані?**  
Правила `allow read, write: if request.auth != null && request.auth.uid == userId` гарантують, що читати та змінювати документ `users/{userId}` може лише той користувач, чий UID збігається з назвою документа. Навіть якщо зловмисник знає UID іншого користувача, він не зможе отримати або змінити його дані.

**5. Навіщо використовується `onAuthStateChanged` замість прямого зчитування `auth.currentUser`?**  
`auth.currentUser` може бути `null` одразу після завантаження застосунку, поки Firebase ще не перевірив збережений токен (асинхронна операція). `onAuthStateChanged` — це реактивний слухач: він автоматично спрацьовує після відновлення сесії, входу, виходу або скасування токена. Використання `auth.currentUser` напряму призведе до «миготіння» екрана логіну при перезапуску.
