import express from 'express';
import fs from 'fs';
import path from 'path';
import { clientListPayment, listPaymentsUsers, registrarPagamento } from '../controllers/paymentController.js'

export default (plugins) => {

  const router = express.Router();
  const configPath = path.resolve('./decision-model.json');

  const getDecisionModel = () => JSON.parse(fs.readFileSync(configPath, 'utf-8'));


  router.post('/pay/:method', async (req, res) => {
    const { method } = req.params;

    const plugin = plugins[method]
    if (!plugin) { return res.status(400).json({ erro: 'Método não suportado' }); }

    try {
      const userId = req.query.user?.id;
      const result = await plugin.pay(req.body);
      await registrarPagamento(
        {
          amount: req.body.amount,
          discount: req.headers['x-applied-discount'],
          status: result.status,
          txId: result.txId
        },
        userId,
        method
      );

      return res.status(200).json({ sucesso: true, result });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ erro: 'Erro ao processar pagamento' });
    }
  });

  router.get('/pay/list', async (req, res) => {
    try {
      const userId = req.query.user?.id;
      const role = req.query.user?.role;
      let result = {}
      if (role != 'admin') {
        result = await clientListPayment(userId);
      }
      else {
        result = await listPaymentsUsers();
      }
      res.status(200).json({ result: result });
    } catch (e) {
      res.status(500).json({ erro: 'Erro na listagem dos pagamentos' });
    }
  });


  router.get('/config', (req, res) => {
    const decisionModel = getDecisionModel();
    return res.json({ discountEnabled: decisionModel.features.payment.discountEnabled });
  });

  router.put('/config', (req, res) => {
    const decisionModel = getDecisionModel();
    const { discountEnabled } = req.body;

    decisionModel.features.payment.discountEnabled = discountEnabled;
    fs.writeFileSync(configPath, JSON.stringify(decisionModel, null, 2));

    return res.json({ sucesso: true, discountEnabled });
  });

  return router;
};
