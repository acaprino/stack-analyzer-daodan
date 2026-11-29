import { register } from '../../register.js';

register({
  tech: 'fastlane',
  name: 'fastlane',
  type: 'ci',
  dependencies: [{ type: 'ruby', name: 'fastlane' }],
});
