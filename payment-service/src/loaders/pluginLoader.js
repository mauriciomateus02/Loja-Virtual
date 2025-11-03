import { Card } from '../plugins/card.js';
import { Pix } from '../plugins/pix.js';

export const loadPaymentPlugins = () => {
  const plugins = {Card, Pix};

  return plugins;
};
