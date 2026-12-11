import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from './module';
import pluginJson from './plugin.json';

jest.mock('@grafana/data', () => ({
  AppPlugin: class {
    setRootPage() {
      return this;
    }
  },
}));

describe('app routes', () => {
  it.each([
    ['/', 'Page One'],
    ['/one', 'Page one'],
    ['/two', 'Page two'],
    ['/two/123', 'Page two'],
    ['/three', 'Page three'],
    ['/unknown', 'Page One'],
  ])('renders %s', (path, content) => {
    render(
      <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText(content)).toBeInTheDocument();
  });

  it('links each navigation page to its route', () => {
    expect(pluginJson.includes.map(({ path }) => path)).toEqual([
      '/a/%PLUGIN_ID%',
      '/a/%PLUGIN_ID%/one',
      '/a/%PLUGIN_ID%/two',
      '/a/%PLUGIN_ID%/three',
    ]);
  });
});
