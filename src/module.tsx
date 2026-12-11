import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppPlugin } from '@grafana/data';

export const App = () => (
  <Routes>
    <Route path="one" element={<>Page one</>} />
    <Route path="two/:id?" element={<>Page two</>} />
    <Route path="three" element={<>Page three</>} />
    <Route path="*" element={<>Page One</>} />
  </Routes>
);

export const plugin = new AppPlugin<{}>().setRootPage(App);
