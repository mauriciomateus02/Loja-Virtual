import PaymentTransaction from '../models/PaymentTransaction.js';

export const registrarPagamento = async (data, userId, method) => {
  return await PaymentTransaction.create({
    userId,
    method,
    amount: data.amount,
    discountApplied: !!data.discount,
    status: data.status,
    transactionCode: data.txId
  });
};

export const listPaymentsUsers = async () =>{
  let where = {}
  return await PaymentTransaction.findAll({where});
}

export const clientListPayment = async(id) =>{
  return await PaymentTransaction.findAll({
    where:{
      userId:id,
    }
  });
}
