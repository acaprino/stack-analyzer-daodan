import { register } from '../../register.js';

register({
  tech: 'reflex',
  name: 'Reflex',
  type: 'ui_framework',
  files: ['rxconfig.py'],
  dependencies: [{ type: 'python', name: 'reflex' }],
});
