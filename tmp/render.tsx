import React from 'react';
import ReactDOMServer from 'react-dom/server';
import App from '../src/App';

(globalThis as any).window = {
  location: { href: '' },
  addEventListener: () => {},
  removeEventListener: () => {},
  gtagSendEvent: () => {}
};

const html = ReactDOMServer.renderToStaticMarkup(React.createElement(App));
console.log(html.slice(0, 5000));
