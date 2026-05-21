// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter, Route, Switch, Redirect } from "react-router-dom";

// import "assets/plugins/nucleo/css/nucleo.css";
// import "@fortawesome/fontawesome-free/css/all.min.css";
// import "assets/scss/argon-dashboard-react.scss";

// import AdminLayout from "layouts/Admin.js";
// import AuthLayout from "layouts/Auth.js";

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(
//   <BrowserRouter>
//     <Switch>
//       <Route path="/admin" render={(props) => <AdminLayout {...props} />} />
//       <Route path="/auth" render={(props) => <AuthLayout {...props} />} />
//       <Redirect from="/" to="/admin/index" />
//     </Switch>
//   </BrowserRouter>
// );


import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import {I18nextProvider} from "react-i18next";
import i18next from "i18next";
import common_en from "./i18n/en/common.json";
import common_cn from "./i18n/cn/common.json";
import bazi_en from "./i18n/en/bazi.json";
import bazi_cn from "./i18n/cn/bazi.json";
import qimen_en from "./i18n/en/qimen.json";
import qimen_cn from "./i18n/cn/qimen.json";

// const head = ReactDOM.createRoot(document.getElementById('header'));
const root = ReactDOM.createRoot(document.getElementById('root'));

i18next.init({
    interpolation: { escapeValue: false },  // React already does escaping
    lng: 'cn',                              // language to use
    resources: {
        en: {
            common: common_en ,              // 'common' is our custom namespace
			bazi: bazi_en,
			qimen: qimen_en
        },
        cn: {
            common: common_cn,
			bazi: bazi_cn,
			qimen: qimen_cn
        },
    },
});

root.render(
    <React.StrictMode>
        <I18nextProvider i18n={i18next}>
            <App />
        </I18nextProvider>
    </React.StrictMode>
);