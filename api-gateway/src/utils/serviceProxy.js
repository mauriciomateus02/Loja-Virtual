import axios from 'axios';

export const encaminharRequisicao = async (req, res, servicoDestino) => {
  try {
    const url = `${servicoDestino}${req.originalUrl}`;
    const metodo = req.method.toLowerCase();
    let config = {
      method: metodo,
      url,
      headers: { 
        ...req.headers,
        'Content-Type': 'application/json' 
      },//{ ...req.headers },
      data: req.body,
    };

    if(req.user){
      config ={
        ...config,
        params: {user:req.user}
      }
    }

    const resposta = await axios(config);
    res.status(resposta.status).json(resposta.data);
  } catch (erro) {
    if (erro.response) {
      return res.status(erro.response.status).json(erro.response.data);
    }
    console.error('Erro ao encaminhar:', erro.message);
    res.status(500).json({ erro: 'Falha no gateway' });
  }
};
