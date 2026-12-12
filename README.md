# GIS Feature Manager Task
مشروع Full-Stack بيسمح انك ترسم Point ,LineString , Polygon وتحفظهم و تعدل عليهم

معملتش auth system عشان مكنش مطلوب فالتاسك و مرضتش اعملو عشان معقدش الموضوع ويبقي المطلوب فال task بس

future work: caching , auth system 

التقنيات: 
Node.js , React.js, PostgreSql + PostGIS, Leaflet, react-leaflet, Vitest - Supertest 

هيكل المشروع : 

## هيكل المشروع

```
├── README.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── src/
│   │   ├── server.js
│   │   ├── app.js
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── migrations/
│   │   │   ├── 001_create_features_spatial.sql   # table + GIST index
│   │   │   └── migrate.js                        # runs each SQL file once
│   │   ├── routes/
│   │   │   └── feature.routes.js
│   │   ├── controllers/
│   │   │   └── feature.controller.js
│   │   ├── services/
│   │   │   └── feature.service.js                # SQL + PostGIS queries
│   │   ├── validators/
│   │   │   └── feature.validator.js              # Joi schemas
│   │   ├── middlewares/
│   │   │   ├── validate.middleware.js            # runs Joi on body/query/params
│   │   │   └── error.middleware.js               # global error handler
│   │   └── utils/
│   │       ├── ApiError.js
│   │       └── catchAsync.js
│   └── tests/
│       └── features.test.js                      # Vitest + Supertest
└── frontend/
    ├── .env.example
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        ├── index.css
        ├── styles/
        │   └── theme.css                         # primary color lives here
        ├── api/
        │   └── features.js                       # all API calls in one place
        ├── utils/
        │   ├── geo.js                            # map bounds -> bbox string
        │   └── theme.js                          # read CSS variables
        ├── hooks/
        │   ├── useFeatures.js
        │   ├── useFilters.js
        │   ├── useDebounce.js
        │   ├── useDrawing.js
        │   ├── useCreateFeature.js
        │   ├── useUpdateFeature.js
        │   └── useFeatureActions.js
        └── components/
            ├── mapView/
            │   ├── MapView.jsx
            │   ├── BoundsWatcher.jsx
            │   ├── FlyToSelected.jsx
            │   ├── ClickHandler.jsx
            │   ├── FeaturesLayer.jsx
            │   └── DraftLayer.jsx
            ├── sidebar/
            │   └── Sidebar.jsx
            ├── toolbar/
            │   └── Toolbar.jsx
            └── featureModal/
                └── FeatureModal.jsx
```

# تنزيل وتشغيل المشروع

## 1) تنزيل المشروع

```bash
git clone https://github.com/mahmoudtamer0/GIS_task
cd GIS_task
```

## 2) إعداد قاعدة البيانات

اعمل db جديدة على pgAdmin أو psql.

## 3) تشغيل الـ Backend

```bash
cd backend
npm install
cp .env.example .env
```

```env
PORT=5000
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/gis_task
```

بعدها شغّل الـ migration عشان الجداول تتعمل:

```bash
npm run migrate
```

وبعدين شغّل السيرفر:

```bash
npm run dev
```

السيرفر هيشتغل على `http://localhost:5000`، والـ API على `http://localhost:5000/api/v1/features`.

## 4) تشغيل الـ Frontend

في terminal تاني:

```bash
cd frontend
npm install
cp .env.example .env
```

```env
VITE_API_URL=http://localhost:5000/api/v1
```

وشغّله:

```bash
npm run dev
```

وافتح `http://localhost:5173` في كروم.

## 5) تشغيل الاختبارات

```bash
cd backend
npm test
```

لازم تكون الـ database اتعملت الأول وعملت `npm run migrate`.

---

شكرًا، وأتمنى إنه يعجب حضرتك.

محمود تامر
