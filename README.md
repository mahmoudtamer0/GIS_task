# GIS Feature Manager Task
مشروع FUll-Stack بيسمح انك ترسم Point ,LineString , Polygon وتحفظهم و تعدل عليهم

التقنيات: 
Node.js , React.js, PostgreSql + PostGIS, Vitest - Supertest

هيكل المشروع : 

├── backend/
│   ├── .env.example             أسماء متغيرات البيئة المطلوبة
│   ├── package.json
│   ├── src/
│   │   ├── server.js           
│   │   ├── app.js              
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── migrations/
│   │   │   ├── 001_create_features_spatial.sql   الجدول + فهرس GIST
│   │   │   └── migrate.js       بيطبّق ملفات SQL مرة واحدة لكل ملف
│   │   ├── routes/
│   │   │   └── feature.routes.js
│   │   ├── controllers/
│   │   │   └── feature.controller.js
│   │   ├── services/
│   │   │   └── feature.service.js
│   │   ├── validators/
│   │   │   └── feature.validator.js  بيتاكد من ال data ب JOI
│   │   ├── middlewares/
│   │   │   ├── validate.middleware.js  تشغيل الـ Joi على body/query/params
│   │   │   └── error.middleware.js     global error handler
│   │   └── utils/
│   │       ├── ApiError.js             error class
│   │       └── catchAsync.js           بيمسك أخطاء الدوال async
│   └── tests/
│       └── features.test.js     اختبارات الـ API (Vitest + Supertest)
└── frontend/
    ├── .env.example
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        ├── index.css
        ├── api/
        │   └── features.js      مكان واحد لل api 

        ├── utils/
        │   ├── geo.js          

        ├── hooks/
        │   ├── useFeatures.js       
        │   ├── useFilters.js          
        │   ├── useDebounce.js       
        │   ├── useDrawing.js        
        │   ├── useCreateFeature.js  
        │   ├── useUpdateFeature.js  
        │   └── useFeatureActions.js 
        └── components/
            ├── mapView/  اجزاء الخريطة كلها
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


# تنزيل و تشغيل المشروع

git clone :
cd 

إعداد قاعدة البيانات:

اعمل db جديدة علي pgAdmin او psql


cd backend
npm install
cp .env.example .env