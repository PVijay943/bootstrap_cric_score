import { injectQuery as __vite__injectQuery } from "/@vite/client";import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/main.js");var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/main.ts
import { platformBrowser } from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_platform-browser.js?v=662c5fda";

// src/app/app-module.ts
import { NgModule as NgModule2, provideBrowserGlobalErrorListeners } from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
import { BrowserModule } from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_platform-browser.js?v=662c5fda";

// src/app/app-routing-module.ts
import { NgModule } from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
import { RouterModule } from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_router.js?v=662c5fda";

// src/app/login/login.ts
import { Component as Component5 } from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
import { FormGroup, Validators } from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_forms.js?v=662c5fda";
import * as i05 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
import * as i1 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_forms.js?v=662c5fda";
import * as i2 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_router.js?v=662c5fda";
import * as i3 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_common.js?v=662c5fda";

// src/app/app.ts
var app_exports = {};
__export(app_exports, {
  App: () => App
});
import { Component, signal } from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
import * as i0 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
var App = class _App {
  title = signal("curd", ...ngDevMode ? [{ debugName: "title" }] : []);
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ i0.\u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], standalone: false, decls: 1, vars: 0, template: function App_Template(rf, ctx) {
    if (rf & 1) {
      i0.\u0275\u0275element(0, "app-login");
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", standalone: false, template: "<app-login></app-login>" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i0.\u0275setClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 9 });
})();
(() => {
  const id = "src%2Fapp%2Fapp.ts%40App";
  function App_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i0.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i0.\u0275\u0275replaceMetadata(App, m.default, [i0], [Component], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && App_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && App_HmrLoad(d.timestamp)));
})();

// src/app/dashboard/dashboard.ts
var dashboard_exports = {};
__export(dashboard_exports, {
  Dashboard: () => Dashboard
});
import { Component as Component2 } from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
import * as i02 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
var Dashboard = class _Dashboard {
  static \u0275fac = function Dashboard_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Dashboard)();
  };
  static \u0275cmp = /* @__PURE__ */ i02.\u0275\u0275defineComponent({ type: _Dashboard, selectors: [["app-dashboard"]], standalone: false, decls: 3, vars: 0, template: function Dashboard_Template(rf, ctx) {
    if (rf & 1) {
      i02.\u0275\u0275elementStart(0, "p");
      i02.\u0275\u0275text(1, "dashboard works!");
      i02.\u0275\u0275elementEnd();
      i02.\u0275\u0275element(2, "router-outlet");
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassMetadata(Dashboard, [{
    type: Component2,
    args: [{ selector: "app-dashboard", standalone: false, template: "<p>dashboard works!</p>\n<router-outlet></router-outlet>" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i02.\u0275setClassDebugInfo(Dashboard, { className: "Dashboard", filePath: "src/app/dashboard/dashboard.ts", lineNumber: 9 });
})();
(() => {
  const id = "src%2Fapp%2Fdashboard%2Fdashboard.ts%40Dashboard";
  function Dashboard_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i02.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i02.\u0275\u0275replaceMetadata(Dashboard, m.default, [i02], [Component2], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Dashboard_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Dashboard_HmrLoad(d.timestamp)));
})();

// src/app/view/view.ts
var view_exports = {};
__export(view_exports, {
  View: () => View
});
import { Component as Component3 } from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
import * as i03 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
var View = class _View {
  static \u0275fac = function View_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _View)();
  };
  static \u0275cmp = /* @__PURE__ */ i03.\u0275\u0275defineComponent({ type: _View, selectors: [["app-view"]], standalone: false, decls: 2, vars: 0, template: function View_Template(rf, ctx) {
    if (rf & 1) {
      i03.\u0275\u0275elementStart(0, "p");
      i03.\u0275\u0275text(1, "view works!");
      i03.\u0275\u0275elementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassMetadata(View, [{
    type: Component3,
    args: [{ selector: "app-view", standalone: false, template: "<p>view works!</p>\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i03.\u0275setClassDebugInfo(View, { className: "View", filePath: "src/app/view/view.ts", lineNumber: 9 });
})();
(() => {
  const id = "src%2Fapp%2Fview%2Fview.ts%40View";
  function View_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i03.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i03.\u0275\u0275replaceMetadata(View, m.default, [i03], [Component3], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && View_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && View_HmrLoad(d.timestamp)));
})();

// src/app/add/add.ts
var add_exports = {};
__export(add_exports, {
  Add: () => Add
});
import { Component as Component4 } from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
import * as i04 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
var Add = class _Add {
  static \u0275fac = function Add_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Add)();
  };
  static \u0275cmp = /* @__PURE__ */ i04.\u0275\u0275defineComponent({ type: _Add, selectors: [["app-add"]], standalone: false, decls: 2, vars: 0, template: function Add_Template(rf, ctx) {
    if (rf & 1) {
      i04.\u0275\u0275elementStart(0, "p");
      i04.\u0275\u0275text(1, "add works!");
      i04.\u0275\u0275elementEnd();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassMetadata(Add, [{
    type: Component4,
    args: [{ selector: "app-add", standalone: false, template: "<p>add works!</p>\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i04.\u0275setClassDebugInfo(Add, { className: "Add", filePath: "src/app/add/add.ts", lineNumber: 9 });
})();
(() => {
  const id = "src%2Fapp%2Fadd%2Fadd.ts%40Add";
  function Add_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i04.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i04.\u0275\u0275replaceMetadata(Add, m.default, [i04], [Component4], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Add_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Add_HmrLoad(d.timestamp)));
})();

// src/app/login/login.ts
var Login = class _Login {
  fb;
  router;
  loginForm = new FormGroup("");
  constructor(fb, router) {
    this.fb = fb;
    this.router = router;
    this.loginForm = this.fb.group({
      username: ["", Validators.required],
      password: ["", Validators.required]
    });
  }
  check() {
    if (this.loginForm.value.password == "1234") {
      alert("success");
      this.router.navigateByUrl("/dashboard");
      localStorage.setItem("loggedin", JSON.stringify(this.loginForm.value));
    } else {
      alert("failed");
    }
  }
  static \u0275fac = function Login_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Login)(i05.\u0275\u0275directiveInject(i1.FormBuilder), i05.\u0275\u0275directiveInject(i2.Router));
  };
  static \u0275cmp = /* @__PURE__ */ i05.\u0275\u0275defineComponent({ type: _Login, selectors: [["app-login"]], standalone: false, decls: 16, vars: 1, consts: [[1, "row"], [1, "col-md-4"], [3, "ngSubmit", "formGroup"], [1, "form-group"], ["for", "", 1, "form-label"], ["type", "text", "name", "", "formControlName", "username", 1, "form-group"], ["type", "password", "name", "", "formControlName", "password", 1, "form-group"], ["type", "submit", 1, "btn", "btn-success"], ["type", "reset", 1, "btn", "btn-success"]], template: function Login_Template(rf, ctx) {
    if (rf & 1) {
      i05.\u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "form", 2);
      i05.\u0275\u0275listener("ngSubmit", function Login_Template_form_ngSubmit_2_listener() {
        return ctx.check();
      });
      i05.\u0275\u0275elementStart(3, "div", 3)(4, "label", 4);
      i05.\u0275\u0275text(5, "username");
      i05.\u0275\u0275elementEnd();
      i05.\u0275\u0275element(6, "input", 5);
      i05.\u0275\u0275elementEnd();
      i05.\u0275\u0275elementStart(7, "div", 3)(8, "label", 4);
      i05.\u0275\u0275text(9, "password");
      i05.\u0275\u0275elementEnd();
      i05.\u0275\u0275element(10, "input", 6);
      i05.\u0275\u0275elementEnd();
      i05.\u0275\u0275elementStart(11, "div", 3)(12, "button", 7);
      i05.\u0275\u0275text(13, "login");
      i05.\u0275\u0275elementEnd();
      i05.\u0275\u0275elementStart(14, "button", 8);
      i05.\u0275\u0275text(15, "cancel");
      i05.\u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      i05.\u0275\u0275advance(2);
      i05.\u0275\u0275property("formGroup", ctx.loginForm);
    }
  }, dependencies: [i3.NgClass, i3.NgComponentOutlet, i3.NgForOf, i3.NgIf, i3.NgTemplateOutlet, i3.NgStyle, i3.NgSwitch, i3.NgSwitchCase, i3.NgSwitchDefault, i3.NgPlural, i3.NgPluralCase, i2.RouterOutlet, i2.RouterLink, i2.RouterLinkActive, i2.\u0275EmptyOutletComponent, i1.\u0275NgNoValidate, i1.NgSelectOption, i1.\u0275NgSelectMultipleOption, i1.DefaultValueAccessor, i1.NumberValueAccessor, i1.RangeValueAccessor, i1.CheckboxControlValueAccessor, i1.SelectControlValueAccessor, i1.SelectMultipleControlValueAccessor, i1.RadioControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MinLengthValidator, i1.MaxLengthValidator, i1.PatternValidator, i1.CheckboxRequiredValidator, i1.EmailValidator, i1.MinValidator, i1.MaxValidator, i1.NgModel, i1.NgModelGroup, i1.NgForm, i1.FormControlDirective, i1.FormGroupDirective, i1.FormControlName, i1.FormGroupName, i1.FormArrayName, App, Dashboard, View, Add, i3.AsyncPipe, i3.UpperCasePipe, i3.LowerCasePipe, i3.JsonPipe, i3.SlicePipe, i3.DecimalPipe, i3.PercentPipe, i3.TitleCasePipe, i3.CurrencyPipe, i3.DatePipe, i3.I18nPluralPipe, i3.I18nSelectPipe, i3.KeyValuePipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassMetadata(Login, [{
    type: Component5,
    args: [{ selector: "app-login", standalone: false, template: '\n<div class="row">\n    <div class="col-md-4">\n      <form [formGroup]="loginForm" (ngSubmit)="check()">\n          <div class="form-group" >\n            <label for="" class="form-label">username</label>\n            <input type="text" name="" class="form-group"formControlName="username">\n          </div>\n          <div class="form-group">\n            <label for="" class="form-label">password</label>\n            <input type="password" name="" class="form-group"formControlName="password">\n          </div>\n          <div class="form-group"> \n               <button type="submit" class="btn btn-success">login</button>\n               <button type="reset" class="btn btn-success">cancel</button>\n          </div>\n      </form>\n    </div>\n</div>\n' }]
  }], () => [{ type: i1.FormBuilder }, { type: i2.Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i05.\u0275setClassDebugInfo(Login, { className: "Login", filePath: "src/app/login/login.ts", lineNumber: 11 });
})();
(() => {
  const id = "src%2Fapp%2Flogin%2Flogin.ts%40Login";
  function Login_HmrLoad(t) {
    import(
      /* @vite-ignore */
      __vite__injectQuery(i05.\u0275\u0275getReplaceMetadataURL(id, t, import.meta.url), 'import')
    ).then((m) => m.default && i05.\u0275\u0275replaceMetadata(Login, m.default, [i05, i3, i2, i1, app_exports, dashboard_exports, view_exports, add_exports], [Component5], import.meta, id));
  }
  (typeof ngDevMode === "undefined" || ngDevMode) && Login_HmrLoad(Date.now());
  (typeof ngDevMode === "undefined" || ngDevMode) && (import.meta.hot && import.meta.hot.on("angular:component-update", (d) => d.id === id && Login_HmrLoad(d.timestamp)));
})();

// src/app/app-routing-module.ts
import { View as View2 } from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/lucide-react.js?v=662c5fda";
import * as i06 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
import * as i12 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_router.js?v=662c5fda";
var routes = [
  { path: "", component: Login },
  {
    path: "dash",
    component: Dashboard,
    children: [
      { path: "view", component: View2 }
    ]
  }
];
var AppRoutingModule = class _AppRoutingModule {
  static \u0275fac = function AppRoutingModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppRoutingModule)();
  };
  static \u0275mod = /* @__PURE__ */ i06.\u0275\u0275defineNgModule({ type: _AppRoutingModule });
  static \u0275inj = /* @__PURE__ */ i06.\u0275\u0275defineInjector({ imports: [RouterModule.forRoot(routes), RouterModule] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i06.\u0275setClassMetadata(AppRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forRoot(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/app-module.ts
import { FormsModule, ReactiveFormsModule } from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_forms.js?v=662c5fda";
import * as i07 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_core.js?v=662c5fda";
import * as i13 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_common.js?v=662c5fda";
import * as i22 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_router.js?v=662c5fda";
import * as i32 from "/@fs/Users/vijaygoud/Desktop/curd/.angular/cache/20.3.5/curd/vite/deps/@angular_forms.js?v=662c5fda";
var AppModule = class _AppModule {
  static \u0275fac = function AppModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AppModule)();
  };
  static \u0275mod = /* @__PURE__ */ i07.\u0275\u0275defineNgModule({ type: _AppModule, bootstrap: [App] });
  static \u0275inj = /* @__PURE__ */ i07.\u0275\u0275defineInjector({ providers: [
    provideBrowserGlobalErrorListeners()
  ], imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule
  ] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && i07.\u0275setClassMetadata(AppModule, [{
    type: NgModule2,
    args: [{
      declarations: [
        App,
        Login,
        Dashboard,
        View,
        Add
      ],
      imports: [
        BrowserModule,
        AppRoutingModule,
        FormsModule,
        ReactiveFormsModule
      ],
      providers: [
        provideBrowserGlobalErrorListeners()
      ],
      bootstrap: [App]
    }]
  }], null, null);
})();
i07.\u0275\u0275setComponentScope(App, [
  i13.NgClass,
  i13.NgComponentOutlet,
  i13.NgForOf,
  i13.NgIf,
  i13.NgTemplateOutlet,
  i13.NgStyle,
  i13.NgSwitch,
  i13.NgSwitchCase,
  i13.NgSwitchDefault,
  i13.NgPlural,
  i13.NgPluralCase,
  i22.RouterOutlet,
  i22.RouterLink,
  i22.RouterLinkActive,
  i22.\u0275EmptyOutletComponent,
  i32.\u0275NgNoValidate,
  i32.NgSelectOption,
  i32.\u0275NgSelectMultipleOption,
  i32.DefaultValueAccessor,
  i32.NumberValueAccessor,
  i32.RangeValueAccessor,
  i32.CheckboxControlValueAccessor,
  i32.SelectControlValueAccessor,
  i32.SelectMultipleControlValueAccessor,
  i32.RadioControlValueAccessor,
  i32.NgControlStatus,
  i32.NgControlStatusGroup,
  i32.RequiredValidator,
  i32.MinLengthValidator,
  i32.MaxLengthValidator,
  i32.PatternValidator,
  i32.CheckboxRequiredValidator,
  i32.EmailValidator,
  i32.MinValidator,
  i32.MaxValidator,
  i32.NgModel,
  i32.NgModelGroup,
  i32.NgForm,
  i32.FormControlDirective,
  i32.FormGroupDirective,
  i32.FormControlName,
  i32.FormGroupName,
  i32.FormArrayName,
  Login,
  Dashboard,
  View,
  Add
], [i13.AsyncPipe, i13.UpperCasePipe, i13.LowerCasePipe, i13.JsonPipe, i13.SlicePipe, i13.DecimalPipe, i13.PercentPipe, i13.TitleCasePipe, i13.CurrencyPipe, i13.DatePipe, i13.I18nPluralPipe, i13.I18nSelectPipe, i13.KeyValuePipe]);
i07.\u0275\u0275setComponentScope(Dashboard, [
  i13.NgClass,
  i13.NgComponentOutlet,
  i13.NgForOf,
  i13.NgIf,
  i13.NgTemplateOutlet,
  i13.NgStyle,
  i13.NgSwitch,
  i13.NgSwitchCase,
  i13.NgSwitchDefault,
  i13.NgPlural,
  i13.NgPluralCase,
  i22.RouterOutlet,
  i22.RouterLink,
  i22.RouterLinkActive,
  i22.\u0275EmptyOutletComponent,
  i32.\u0275NgNoValidate,
  i32.NgSelectOption,
  i32.\u0275NgSelectMultipleOption,
  i32.DefaultValueAccessor,
  i32.NumberValueAccessor,
  i32.RangeValueAccessor,
  i32.CheckboxControlValueAccessor,
  i32.SelectControlValueAccessor,
  i32.SelectMultipleControlValueAccessor,
  i32.RadioControlValueAccessor,
  i32.NgControlStatus,
  i32.NgControlStatusGroup,
  i32.RequiredValidator,
  i32.MinLengthValidator,
  i32.MaxLengthValidator,
  i32.PatternValidator,
  i32.CheckboxRequiredValidator,
  i32.EmailValidator,
  i32.MinValidator,
  i32.MaxValidator,
  i32.NgModel,
  i32.NgModelGroup,
  i32.NgForm,
  i32.FormControlDirective,
  i32.FormGroupDirective,
  i32.FormControlName,
  i32.FormGroupName,
  i32.FormArrayName,
  App,
  Login,
  View,
  Add
], [i13.AsyncPipe, i13.UpperCasePipe, i13.LowerCasePipe, i13.JsonPipe, i13.SlicePipe, i13.DecimalPipe, i13.PercentPipe, i13.TitleCasePipe, i13.CurrencyPipe, i13.DatePipe, i13.I18nPluralPipe, i13.I18nSelectPipe, i13.KeyValuePipe]);
i07.\u0275\u0275setComponentScope(View, [
  i13.NgClass,
  i13.NgComponentOutlet,
  i13.NgForOf,
  i13.NgIf,
  i13.NgTemplateOutlet,
  i13.NgStyle,
  i13.NgSwitch,
  i13.NgSwitchCase,
  i13.NgSwitchDefault,
  i13.NgPlural,
  i13.NgPluralCase,
  i22.RouterOutlet,
  i22.RouterLink,
  i22.RouterLinkActive,
  i22.\u0275EmptyOutletComponent,
  i32.\u0275NgNoValidate,
  i32.NgSelectOption,
  i32.\u0275NgSelectMultipleOption,
  i32.DefaultValueAccessor,
  i32.NumberValueAccessor,
  i32.RangeValueAccessor,
  i32.CheckboxControlValueAccessor,
  i32.SelectControlValueAccessor,
  i32.SelectMultipleControlValueAccessor,
  i32.RadioControlValueAccessor,
  i32.NgControlStatus,
  i32.NgControlStatusGroup,
  i32.RequiredValidator,
  i32.MinLengthValidator,
  i32.MaxLengthValidator,
  i32.PatternValidator,
  i32.CheckboxRequiredValidator,
  i32.EmailValidator,
  i32.MinValidator,
  i32.MaxValidator,
  i32.NgModel,
  i32.NgModelGroup,
  i32.NgForm,
  i32.FormControlDirective,
  i32.FormGroupDirective,
  i32.FormControlName,
  i32.FormGroupName,
  i32.FormArrayName,
  App,
  Login,
  Dashboard,
  Add
], [i13.AsyncPipe, i13.UpperCasePipe, i13.LowerCasePipe, i13.JsonPipe, i13.SlicePipe, i13.DecimalPipe, i13.PercentPipe, i13.TitleCasePipe, i13.CurrencyPipe, i13.DatePipe, i13.I18nPluralPipe, i13.I18nSelectPipe, i13.KeyValuePipe]);
i07.\u0275\u0275setComponentScope(Add, [
  i13.NgClass,
  i13.NgComponentOutlet,
  i13.NgForOf,
  i13.NgIf,
  i13.NgTemplateOutlet,
  i13.NgStyle,
  i13.NgSwitch,
  i13.NgSwitchCase,
  i13.NgSwitchDefault,
  i13.NgPlural,
  i13.NgPluralCase,
  i22.RouterOutlet,
  i22.RouterLink,
  i22.RouterLinkActive,
  i22.\u0275EmptyOutletComponent,
  i32.\u0275NgNoValidate,
  i32.NgSelectOption,
  i32.\u0275NgSelectMultipleOption,
  i32.DefaultValueAccessor,
  i32.NumberValueAccessor,
  i32.RangeValueAccessor,
  i32.CheckboxControlValueAccessor,
  i32.SelectControlValueAccessor,
  i32.SelectMultipleControlValueAccessor,
  i32.RadioControlValueAccessor,
  i32.NgControlStatus,
  i32.NgControlStatusGroup,
  i32.RequiredValidator,
  i32.MinLengthValidator,
  i32.MaxLengthValidator,
  i32.PatternValidator,
  i32.CheckboxRequiredValidator,
  i32.EmailValidator,
  i32.MinValidator,
  i32.MaxValidator,
  i32.NgModel,
  i32.NgModelGroup,
  i32.NgForm,
  i32.FormControlDirective,
  i32.FormGroupDirective,
  i32.FormControlName,
  i32.FormGroupName,
  i32.FormArrayName,
  App,
  Login,
  Dashboard,
  View
], [i13.AsyncPipe, i13.UpperCasePipe, i13.LowerCasePipe, i13.JsonPipe, i13.SlicePipe, i13.DecimalPipe, i13.PercentPipe, i13.TitleCasePipe, i13.CurrencyPipe, i13.DatePipe, i13.I18nPluralPipe, i13.I18nSelectPipe, i13.KeyValuePipe]);

// src/main.ts
platformBrowser().bootstrapModule(AppModule, {
  ngZoneEventCoalescing: true
}).catch((err) => console.error(err));


//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9tYWluLnRzIiwic3JjL2FwcC9hcHAtbW9kdWxlLnRzIiwic3JjL2FwcC9hcHAtcm91dGluZy1tb2R1bGUudHMiLCJzcmMvYXBwL2xvZ2luL2xvZ2luLnRzIiwic3JjL2FwcC9sb2dpbi9sb2dpbi5odG1sIiwic3JjL2FwcC9hcHAudHMiLCJzcmMvYXBwL2FwcC5odG1sIiwic3JjL2FwcC9kYXNoYm9hcmQvZGFzaGJvYXJkLnRzIiwic3JjL2FwcC9kYXNoYm9hcmQvZGFzaGJvYXJkLmh0bWwiLCJzcmMvYXBwL3ZpZXcvdmlldy50cyIsInNyYy9hcHAvdmlldy92aWV3Lmh0bWwiLCJzcmMvYXBwL2FkZC9hZGQudHMiLCJzcmMvYXBwL2FkZC9hZGQuaHRtbCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBwbGF0Zm9ybUJyb3dzZXIgfSBmcm9tICdAYW5ndWxhci9wbGF0Zm9ybS1icm93c2VyJztcbmltcG9ydCB7IEFwcE1vZHVsZSB9IGZyb20gJy4vYXBwL2FwcC1tb2R1bGUnO1xuXG5wbGF0Zm9ybUJyb3dzZXIoKS5ib290c3RyYXBNb2R1bGUoQXBwTW9kdWxlLCB7XG4gIG5nWm9uZUV2ZW50Q29hbGVzY2luZzogdHJ1ZSxcbn0pXG4gIC5jYXRjaChlcnIgPT4gY29uc29sZS5lcnJvcihlcnIpKTtcbiIsImltcG9ydCB7IE5nTW9kdWxlLCBwcm92aWRlQnJvd3Nlckdsb2JhbEVycm9yTGlzdGVuZXJzIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBCcm93c2VyTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvcGxhdGZvcm0tYnJvd3Nlcic7XG5cbmltcG9ydCB7IEFwcFJvdXRpbmdNb2R1bGUgfSBmcm9tICcuL2FwcC1yb3V0aW5nLW1vZHVsZSc7XG5pbXBvcnQgeyBBcHAgfSBmcm9tICcuL2FwcCc7XG5pbXBvcnQgeyBMb2dpbiB9IGZyb20gJy4vbG9naW4vbG9naW4nO1xuaW1wb3J0IHsgRGFzaGJvYXJkIH0gZnJvbSAnLi9kYXNoYm9hcmQvZGFzaGJvYXJkJztcbmltcG9ydCB7IFZpZXcgfSBmcm9tICcuL3ZpZXcvdmlldyc7XG5pbXBvcnQgeyBBZGQgfSBmcm9tICcuL2FkZC9hZGQnO1xuaW1wb3J0IHsgRm9ybXNNb2R1bGUsIFJlYWN0aXZlRm9ybXNNb2R1bGUgfSBmcm9tICdAYW5ndWxhci9mb3Jtcyc7XG5cbkBOZ01vZHVsZSh7XG4gIGRlY2xhcmF0aW9uczogW1xuICAgIEFwcCxcbiAgICBMb2dpbixcbiAgICBEYXNoYm9hcmQsXG4gICAgVmlldyxcbiAgICBBZGRcbiAgXSxcbiAgaW1wb3J0czogW1xuICAgIEJyb3dzZXJNb2R1bGUsXG4gICAgQXBwUm91dGluZ01vZHVsZSxcbiAgICBGb3Jtc01vZHVsZSxcbiAgICBSZWFjdGl2ZUZvcm1zTW9kdWxlXG4gIF0sXG4gIHByb3ZpZGVyczogW1xuICAgIHByb3ZpZGVCcm93c2VyR2xvYmFsRXJyb3JMaXN0ZW5lcnMoKVxuICBdLFxuICBib290c3RyYXA6IFtBcHBdXG59KVxuZXhwb3J0IGNsYXNzIEFwcE1vZHVsZSB7IH1cbiIsImltcG9ydCB7IE5nTW9kdWxlIH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5pbXBvcnQgeyBSb3V0ZXJNb2R1bGUsIFJvdXRlcyB9IGZyb20gJ0Bhbmd1bGFyL3JvdXRlcic7XG5pbXBvcnQgeyBMb2dpbiB9IGZyb20gJy4vbG9naW4vbG9naW4nO1xuaW1wb3J0IHsgRGFzaGJvYXJkIH0gZnJvbSAnLi9kYXNoYm9hcmQvZGFzaGJvYXJkJztcbmltcG9ydCB7IFZpZXcgfSBmcm9tICdsdWNpZGUtcmVhY3QnO1xuXG5jb25zdCByb3V0ZXM6IFJvdXRlcyA9IFtcbiAge3BhdGg6JycsY29tcG9uZW50OkxvZ2lufSxcbiAge3BhdGg6J2Rhc2gnLGNvbXBvbmVudDpEYXNoYm9hcmQsXG4gICAgIGNoaWxkcmVuOltcbiAgICAgIHtwYXRoOid2aWV3Jyxjb21wb25lbnQ6Vmlld31cbiAgICAgXVxuICB9XG5cbl07XG5cbkBOZ01vZHVsZSh7XG4gIGltcG9ydHM6IFtSb3V0ZXJNb2R1bGUuZm9yUm9vdChyb3V0ZXMpXSxcbiAgZXhwb3J0czogW1JvdXRlck1vZHVsZV1cbn0pXG5leHBvcnQgY2xhc3MgQXBwUm91dGluZ01vZHVsZSB7IH1cbiIsImltcG9ydCB7IENvbXBvbmVudCB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgRm9ybUJ1aWxkZXIsIEZvcm1Hcm91cCwgVmFsaWRhdG9ycyB9IGZyb20gJ0Bhbmd1bGFyL2Zvcm1zJztcbmltcG9ydCB7IFJvdXRlciB9IGZyb20gJ0Bhbmd1bGFyL3JvdXRlcic7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1sb2dpbicsXG4gIHN0YW5kYWxvbmU6IGZhbHNlLFxuICB0ZW1wbGF0ZVVybDogJy4vbG9naW4uaHRtbCcsXG4gIHN0eWxlVXJsOiAnLi9sb2dpbi5jc3MnXG59KVxuZXhwb3J0IGNsYXNzIExvZ2luIHtcbiAgbG9naW5Gb3JtOkZvcm1Hcm91cD1uZXcgRm9ybUdyb3VwKFwiXCIpO1xuICBjb25zdHJ1Y3RvciggcHJpdmF0ZSBmYjpGb3JtQnVpbGRlcixwcml2YXRlIHJvdXRlcjpSb3V0ZXIpe1xuICAgIHRoaXMubG9naW5Gb3JtPXRoaXMuZmIuZ3JvdXAoe1xuICAgICAgdXNlcm5hbWU6WycnLFZhbGlkYXRvcnMucmVxdWlyZWRdLFxuICAgICAgcGFzc3dvcmQ6WycnLFZhbGlkYXRvcnMucmVxdWlyZWRdXG4gICAgfSlcblxuICB9XG4gIFxuICBjaGVjaygpe1xuICAgIGlmKHRoaXMubG9naW5Gb3JtLnZhbHVlLnBhc3N3b3JkPT1cIjEyMzRcIil7XG4gICAgICBhbGVydChcInN1Y2Nlc3NcIilcbiAgICAgIHRoaXMucm91dGVyLm5hdmlnYXRlQnlVcmwoXCIvZGFzaGJvYXJkXCIpXG4gICAgICBsb2NhbFN0b3JhZ2Uuc2V0SXRlbShcImxvZ2dlZGluXCIsSlNPTi5zdHJpbmdpZnkodGhpcy5sb2dpbkZvcm0udmFsdWUpKVxuICAgIH1cbiAgICBlbHNle1xuICAgICAgYWxlcnQoXCJmYWlsZWRcIilcbiAgICB9XG4gIH1cbiBcbn1cbiIsIlxuPGRpdiBjbGFzcz1cInJvd1wiPlxuICAgIDxkaXYgY2xhc3M9XCJjb2wtbWQtNFwiPlxuICAgICAgPGZvcm0gW2Zvcm1Hcm91cF09XCJsb2dpbkZvcm1cIiAobmdTdWJtaXQpPVwiY2hlY2soKVwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJmb3JtLWdyb3VwXCIgPlxuICAgICAgICAgICAgPGxhYmVsIGZvcj1cIlwiIGNsYXNzPVwiZm9ybS1sYWJlbFwiPnVzZXJuYW1lPC9sYWJlbD5cbiAgICAgICAgICAgIDxpbnB1dCB0eXBlPVwidGV4dFwiIG5hbWU9XCJcIiBjbGFzcz1cImZvcm0tZ3JvdXBcImZvcm1Db250cm9sTmFtZT1cInVzZXJuYW1lXCI+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImZvcm0tZ3JvdXBcIj5cbiAgICAgICAgICAgIDxsYWJlbCBmb3I9XCJcIiBjbGFzcz1cImZvcm0tbGFiZWxcIj5wYXNzd29yZDwvbGFiZWw+XG4gICAgICAgICAgICA8aW5wdXQgdHlwZT1cInBhc3N3b3JkXCIgbmFtZT1cIlwiIGNsYXNzPVwiZm9ybS1ncm91cFwiZm9ybUNvbnRyb2xOYW1lPVwicGFzc3dvcmRcIj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZm9ybS1ncm91cFwiPiBcbiAgICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cInN1Ym1pdFwiIGNsYXNzPVwiYnRuIGJ0bi1zdWNjZXNzXCI+bG9naW48L2J1dHRvbj5cbiAgICAgICAgICAgICAgIDxidXR0b24gdHlwZT1cInJlc2V0XCIgY2xhc3M9XCJidG4gYnRuLXN1Y2Nlc3NcIj5jYW5jZWw8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZm9ybT5cbiAgICA8L2Rpdj5cbjwvZGl2PlxuIiwiaW1wb3J0IHsgQ29tcG9uZW50LCBzaWduYWwgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLXJvb3QnLFxuICB0ZW1wbGF0ZVVybDogJy4vYXBwLmh0bWwnLFxuICBzdGFuZGFsb25lOiBmYWxzZSxcbiAgc3R5bGVVcmw6ICcuL2FwcC5jc3MnXG59KVxuZXhwb3J0IGNsYXNzIEFwcCB7XG4gIHByb3RlY3RlZCByZWFkb25seSB0aXRsZSA9IHNpZ25hbCgnY3VyZCcpO1xufVxuIiwiPGFwcC1sb2dpbj48L2FwcC1sb2dpbj4iLCJpbXBvcnQgeyBDb21wb25lbnQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLWRhc2hib2FyZCcsXG4gIHN0YW5kYWxvbmU6IGZhbHNlLFxuICB0ZW1wbGF0ZVVybDogJy4vZGFzaGJvYXJkLmh0bWwnLFxuICBzdHlsZVVybDogJy4vZGFzaGJvYXJkLmNzcydcbn0pXG5leHBvcnQgY2xhc3MgRGFzaGJvYXJkIHtcblxufVxuIiwiPHA+ZGFzaGJvYXJkIHdvcmtzITwvcD5cbjxyb3V0ZXItb3V0bGV0Pjwvcm91dGVyLW91dGxldD4iLCJpbXBvcnQgeyBDb21wb25lbnQgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcblxuQENvbXBvbmVudCh7XG4gIHNlbGVjdG9yOiAnYXBwLXZpZXcnLFxuICBzdGFuZGFsb25lOiBmYWxzZSxcbiAgdGVtcGxhdGVVcmw6ICcuL3ZpZXcuaHRtbCcsXG4gIHN0eWxlVXJsOiAnLi92aWV3LmNzcydcbn0pXG5leHBvcnQgY2xhc3MgVmlldyB7XG5cbn1cbiIsIjxwPnZpZXcgd29ya3MhPC9wPlxuIiwiaW1wb3J0IHsgQ29tcG9uZW50IH0gZnJvbSAnQGFuZ3VsYXIvY29yZSc7XG5cbkBDb21wb25lbnQoe1xuICBzZWxlY3RvcjogJ2FwcC1hZGQnLFxuICBzdGFuZGFsb25lOiBmYWxzZSxcbiAgdGVtcGxhdGVVcmw6ICcuL2FkZC5odG1sJyxcbiAgc3R5bGVVcmw6ICcuL2FkZC5jc3MnXG59KVxuZXhwb3J0IGNsYXNzIEFkZCB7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RUFDQTtFQUVBO0FBQUcsR0FBQSxDQUFBLGVBQUEsbUJBQUEsbUJBQUEsY0FBQSxlQUFBLGlCQUFBLGlCQUFBLG1CQUFBLGtCQUFBLGNBQUEsb0JBQUEsb0JBQUEsZ0JBQUEsQ0FBQTtrQ0FBSCxLQUFHO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFBQTtFQUFBO0VBQUE7RUFKSDtFQUNBO0VBQ0E7RUFDQTtBQUFJLEdBQUEsQ0FBQSxlQUFBLG1CQUFBLG1CQUFBLGNBQUEsZUFBQSxpQkFBQSxpQkFBQSxtQkFBQSxrQkFBQSxjQUFBLG9CQUFBLG9CQUFBLGdCQUFBLENBQUE7OztBRGJSLGdCQUFlLEVBQUcsZ0JBQWdCLFdBQVc7RUFDM0MsdUJBQXVCO0NBQ3hCLEVBQ0UsTUFBTSxTQUFPLFFBQVEsTUFBTSxHQUFHLENBQUM7IiwibmFtZXMiOlsiTmdNb2R1bGUiLCJDb21wb25lbnQiLCJDb21wb25lbnQiLCJpMCIsIkNvbXBvbmVudCIsImkwIiwiQ29tcG9uZW50IiwiaTAiLCJDb21wb25lbnQiLCJpMCIsIlZpZXciLCJOZ01vZHVsZSJdfQ==