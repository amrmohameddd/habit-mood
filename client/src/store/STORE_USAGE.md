# 📊 Redux Store Usage Guide

## 📋 Overview

هذا الملف يحتوي على شرح كامل لكيفية استخدام Redux Store المتزامن مع Backend API

---

## 🔐 Authentication Slice (authSlice)

### Available Thunks:

- `loginUser` - تسجيل الدخول
- `registerUser` - إنشاء حساب جديد
- `getProfile` - جلب بيانات الملف الشخصي
- `updateProfile` - تحديث بيانات الملف الشخصي
- `updatePassword` - تغيير كلمة المرور
- `uploadProfileImage` - رفع صورة الملف الشخصي
- `deleteProfileImage` - حذف صورة الملف الشخصي

### State Structure:

```javascript
{
  user: null,              // بيانات المستخدم الحالي
  loading: false,          // حالة التحميل الرئيسية (Login/Register/GetProfile)
  profileUpdating: false,  // حالة تحديث الملف الشخصي
  error: null             // رسالة الخطأ
}
```

### Example Usage in Component:

```javascript
import { useDispatch, useSelector } from 'react-redux';
import {
  loginUser,
  getProfile,
  updateProfile,
  logout
} from '../store/slices/authSlice';

export const LoginComponent = () => {
  const dispatch = useDispatch();
  const { loading, error, user } = useSelector(state => state.auth);

  const handleLogin = (email, password) => {
    dispatch(loginUser({ email, password }));
  };

  const handleFetchProfile = () => {
    dispatch(getProfile());
  };

  const handleUpdateProfile = (updateData) => {
    dispatch(updateProfile(updateData));
  };

  return (
    // Your JSX
  );
};
```

---

## 💪 Health Slice (healthSlice)

### Available Thunks:

- `addHealthRecord` - إضافة سجل صحي جديد
- `getMyRecords` - جلب جميع السجلات الصحية
- `getLatestRecord` - جلب آخر سجل صحي

### State Structure:

```javascript
{
  records: [],           // قائمة السجلات الصحية
  latestRecord: null,    // آخر سجل صحي
  lastAddedRecord: null, // آخر سجل تم إضافته
  loading: false,        // حالة التحميل
  error: null           // رسالة الخطأ
}
```

### Example Usage in Component:

```javascript
import { useDispatch, useSelector } from 'react-redux';
import {
  addHealthRecord,
  getMyRecords,
  getLatestRecord
} from '../store/slices/healthSlice';

export const HealthComponent = () => {
  const dispatch = useDispatch();
  const { records, latestRecord, loading, error } = useSelector(state => state.health);

  const handleAddRecord = (recordData) => {
    dispatch(addHealthRecord(recordData));
  };

  const handleFetchRecords = () => {
    dispatch(getMyRecords());
  };

  const handleFetchLatest = () => {
    dispatch(getLatestRecord());
  };

  return (
    // Your JSX
  );
};
```

---

## 📈 Dashboard Slice (dashboardSlice)

### Available Thunks:

- `getDashboard` - جلب بيانات لوحة التحكم

### State Structure:

```javascript
{
  data: null,     // بيانات الـ Dashboard
  loading: false, // حالة التحميل
  error: null    // رسالة الخطأ
}
```

### Example Usage in Component:

```javascript
import { useDispatch, useSelector } from 'react-redux';
import { getDashboard } from '../store/slices/dashboardSlice';

export const DashboardComponent = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector(state => state.dashboard);

  useEffect(() => {
    dispatch(getDashboard());
  }, [dispatch]);

  if (loading) return <Loader />;
  if (error) return <Error message={error} />;

  return (
    // Your Dashboard JSX
  );
};
```

---

## 🎯 Best Practices

### 1️⃣ **Always handle loading state**

```javascript
const { loading, error, data } = useSelector((state) => state.auth);

if (loading) return <LoadingSpinner />;
if (error) return <ErrorMessage error={error} />;
```

### 2️⃣ **Use useEffect for fetching data**

```javascript
useEffect(() => {
  dispatch(getProfile());
}, [dispatch]); // Add dispatch to dependency array
```

### 3️⃣ **Use clearError action to clear error messages**

```javascript
import { clearError } from "../store/slices/authSlice";

// Clear error when component unmounts or when user dismisses error
useEffect(() => {
  return () => {
    dispatch(clearError());
  };
}, [dispatch]);
```

### 4️⃣ **Handle FormData for image uploads**

```javascript
import { uploadProfileImage } from "../store/slices/authSlice";

const handleImageUpload = (file) => {
  const formData = new FormData();
  formData.append("image", file);
  dispatch(uploadProfileImage(formData));
};
```

### 5️⃣ **Check token before making authenticated requests**

```javascript
useEffect(() => {
  const token = localStorage.getItem("token");
  if (token) {
    dispatch(getProfile());
  }
}, [dispatch]);
```

---

## 🔄 API Endpoints Mapping

| Function             | Method | Endpoint             | Authenticated |
| -------------------- | ------ | -------------------- | ------------- |
| `loginUser`          | POST   | `/user/login`        | ❌            |
| `registerUser`       | POST   | `/user/register`     | ❌            |
| `getProfile`         | GET    | `/user/profile`      | ✅            |
| `updateProfile`      | PUT    | `/user/update`       | ✅            |
| `updatePassword`     | PUT    | `/user/password`     | ✅            |
| `uploadProfileImage` | POST   | `/user/upload-image` | ✅            |
| `deleteProfileImage` | DELETE | `/user/delete-image` | ✅            |
| `getDashboard`       | GET    | `/dashboard`         | ✅            |
| `addHealthRecord`    | POST   | `/health/add`        | ✅            |
| `getMyRecords`       | GET    | `/health/my-records` | ✅            |
| `getLatestRecord`    | GET    | `/health/latest`     | ✅            |

---

## ⚠️ Error Handling

جميع الـ thunks تعيد `rejectWithValue(err.message)` عند حدوث خطأ. يمكنك الوصول إليه من `state.error`:

```javascript
const { error } = useSelector((state) => state.auth);

if (error) {
  console.error("Auth Error:", error);
  // Show error notification
}
```

---

## 📝 Notes

- Token يتم حفظه تلقائياً في localStorage عند Login/Register
- Token يتم حذفه من localStorage عند Logout
- جميع الـ Protected Routes تتطلب token صحيح
- Authorization header يتم إرساله بصيغة: `Bearer <token>`
