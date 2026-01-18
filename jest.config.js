module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/koans/setup.js"],
  testMatch: ["<rootDir>/koans/koans.test.js"],
  bail: 1,
  runInBand: true,
};
