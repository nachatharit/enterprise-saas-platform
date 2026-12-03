export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      1,
      'always',
      ['backend', 'frontend', 'db', 'auth', 'rbac', 'docker', 'ci', 'docs', 'deps', 'repo'],
    ],
  },
};
