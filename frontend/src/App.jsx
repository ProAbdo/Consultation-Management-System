import React from "react";
import { App as AntdApp, ConfigProvider } from "antd";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import appRoutes from "./routes";
import themeConfig from "./theme/themeConfig";

function renderRoutes(routes) {
  return routes.map((route) => {
    const key = route.index ? `index-${route.path || "root"}` : route.path;
    if (route.index) {
      return <Route key={key} index element={route.element} />;
    }

    return (
      <Route key={key} path={route.path} element={route.element}>
        {route.children ? renderRoutes(route.children) : null}
      </Route>
    );
  });
}

export default function App() {
  return (
    <ConfigProvider theme={themeConfig}>
      <AntdApp>
        <BrowserRouter>
          <Routes>{renderRoutes(appRoutes)}</Routes>
        </BrowserRouter>
      </AntdApp>
    </ConfigProvider>
  );
}
