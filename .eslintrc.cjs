module.exports = {
  root: true,
  extends: ['next'],
  rules: {
    'import/prefer-default-export': 'off',
    // TODO: figure out why this causes issues when we destructure props
    // in the body of the component, not the signature
    'react/destructuring-assignment': 'off',
    'react/jsx-fragments': ['error', 'syntax'],
    'react-hooks/exhaustive-deps': 'off',
    'react/function-component-definition': [
      'error',
      {
        namedComponents: 'function-declaration',
        unnamedComponents: 'arrow-function',
      },
    ],
  },
};
