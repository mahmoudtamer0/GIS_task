# GIS Feature Manager Task
مشروع FUll-Stack بيسمح انك ترسم Point ,LineString , Polygon وتحفظهم و تعدل عليهم

التقنيات: 
Node.js , React.js, PostgreSql + PostGIS, Vitest - Supertest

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


# تنزيل و تشغيل المشروع

git clone :
cd 

إعداد قاعدة البيانات:

اعمل db جديدة علي pgAdmin او psql


cd backend
npm install
cp .env.example .env
