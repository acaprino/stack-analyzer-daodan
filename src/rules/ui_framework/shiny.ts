import { register } from '../../register.js';

register({
  tech: 'shiny',
  name: 'Shiny',
  type: 'ui_framework',
  dependencies: [{ type: 'python', name: 'shiny' }],
});
