/** @type {import('jest').Config} */
module.exports = {
  // Report to Orangebeard only where a token is configured (the pipelines)
  reporters: process.env.ORANGEBEARD_TOKEN ? ['default', '@orangebeard-io/jest-listener'] : ['default'],
};
