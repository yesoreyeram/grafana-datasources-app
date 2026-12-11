// Jest setup provided by Grafana scaffolding
import './.config/jest-setup';
import { clearImmediate, setImmediate } from 'timers';

Object.assign(global, { clearImmediate, setImmediate });
