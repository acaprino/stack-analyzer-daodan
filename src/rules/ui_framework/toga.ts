import { register } from '../../register.js';

register({
  tech: 'toga',
  name: 'Toga',
  type: 'ui_framework',
  dependencies: [
    { type: 'python', name: 'toga' },
    { type: 'python', name: 'toga-core' },
  ],
});
