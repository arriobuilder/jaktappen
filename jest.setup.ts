// Gemensam testinställning. Lagringen i telefonen ersätts med en minnesvariant i alla tester.
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
