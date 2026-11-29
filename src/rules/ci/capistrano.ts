import { register } from '../../register.js';

register({
  tech: 'capistrano',
  name: 'Capistrano',
  type: 'ci',
  dependencies: [{ type: 'ruby', name: 'capistrano' }],
});
