import React from 'react';

function Hello() {
  return <h2>Hello</h2>;
}

function HelloWithoutJSX() {
  return React.createElement('h2', null, 'Hello without JSX');
}

export { Hello, HelloWithoutJSX };