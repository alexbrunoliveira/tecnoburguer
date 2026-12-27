window.SITE = {
  nome: "Tecno Burguer",
  delivery: {
    ifood: "https://www.ifood.com.br/delivery/sao-paulo-sp/tecno-burguer-jardim-brasilia-zona-leste/33b9266c-c0b6-440b-aa53-734f832d152d",
    app99: "https://oia.99app.com/dlp9/4CEMQq"
  },
  contato: {
    email: "contato@tecnoburguer.com.br",
    web3formsChave: "",
    assunto: "Novo contato pelo site Tecno Burguer",
    sucesso: "Recebemos sua mensagem. A Tecno Burguer responde no seu e-mail.",
    falha: "Não foi possível enviar agora. Faça seu pedido direto pelo iFood ou 99Food."
  },
  frames: {
    total: 144,
    desktop: "assets/frames/desktop-1280/f_{n}.webp",
    mobile: "assets/frames/desktop-1280/f_{n}.webp",
    silhuetas: "assets/frames/silhuetas.webp",
    silhuetasMobile: "assets/frames/silhuetas.webp",
    silhuetasInicio: "assets/frames/silhuetas-inicio.webp",
    silhuetasInicioMobile: "assets/frames/silhuetas-inicio.webp"
  },
  horario: {
    dias: [0, 2, 3, 4, 5, 6],
    abre: 18,
    fecha: 23,
    fuso: "America/Sao_Paulo"
  },
  montador: {
    etapas: [
      { id: "pao", titulo: "Pão", pergunta: "Escolha o pão", regra: "um", obrigatoria: !0 },
      { id: "carne", titulo: "Carne", pergunta: "Escolha a carne", regra: "um", obrigatoria: !0 },
      { id: "queijo", titulo: "Queijo", pergunta: "Escolha o queijo", regra: "um", obrigatoria: !1 },
      { id: "extras", titulo: "Extras", pergunta: "Verduras e extras", regra: "varios", obrigatoria: !1 },
      { id: "molho", titulo: "Molho", pergunta: "Escolha o molho", regra: "varios", obrigatoria: !1, limite: 2 }
    ],
    itens: {
      pao: [
        { id: "tradicional", nome: "Tradicional", detalhe: "Brioche com gergelim", preco: 0, img: "pao-tradicional" },
        { id: "australiano", nome: "Australiano", detalhe: "Massa escura, levemente adocicada", preco: 2, img: "pao-australiano" },
        { id: "tomate-seco", nome: "Tomate seco", detalhe: "Massa com tomate seco e orégano", preco: 2, img: "pao-tomate-seco" }
      ],
      carne: [
        { id: "bovina", nome: "Bovina", detalhe: "Selada na chapa", preco: 24, img: "carne-bovina" },
        { id: "costela", nome: "Costela", detalhe: "Costela bovina selada na chapa", preco: 29, img: "carne-costela" },
        { id: "suina", nome: "Suína", detalhe: "Selada na chapa", preco: 26, img: "carne-suina" },
        { id: "frango", nome: "Frango", detalhe: "Selada na chapa", preco: 22, img: "carne-frango" }
      ],
      queijo: [
        { id: "mussarela", nome: "Mussarela", preco: 4, img: "queijo-mussarela" },
        { id: "prato", nome: "Prato", preco: 4, img: "queijo-prato" },
        { id: "cheddar", nome: "Cheddar", preco: 4, img: "queijo-cheddar" },
        { id: "coalho", nome: "Coalho na chapa", preco: 5, img: "queijo-coalho" }
      ],
      extras: [
        { id: "alface", nome: "Alface", preco: 0, img: "alface" },
        { id: "tomate", nome: "Tomate", preco: 0, img: "tomate" },
        { id: "pepino", nome: "Pepino", preco: 1, img: "pepino" },
        { id: "bacon", nome: "Bacon", preco: 5, img: "bacon" },
        { id: "cebola-roxa", nome: "Cebola roxa", preco: 0, img: "cebola-roxa" },
        { id: "cebola-caramelizada", nome: "Cebola caramelizada", preco: 3, img: "cebola-caramelizada" }
      ],
      molho: [
        { id: "barbecue", nome: "Barbecue", preco: 3, img: "derrame-barbecue", cor: "#6a1a0c" },
        { id: "cheddar", nome: "Cheddar", preco: 3, img: "derrame-cheddar", cor: "#f2a516" },
        { id: "gorgonzola", nome: "Gorgonzola", preco: 4, img: "derrame-gorgonzola", cor: "#e9dcbc" },
        { id: "defumado", nome: "Defumado", preco: 3, img: "derrame-defumado", cor: "#3b120a" }
      ]
    },
    pagamentos: ["iFood", "99Food", "Pix"]
  },
  casa: [
    { id: "classico", nome: "Tecno Burguer", escolhas: { pao: "tradicional", carne: "bovina", queijo: "cheddar", extras: ["alface", "tomate"], molho: ["defumado"] } },
    { id: "costela", nome: "Costela na chapa", escolhas: { pao: "australiano", carne: "costela", queijo: "prato", extras: ["cebola-caramelizada", "bacon"], molho: ["barbecue"] } },
    { id: "coalho", nome: "Coalho na chapa", escolhas: { pao: "tomate-seco", carne: "suina", queijo: "coalho", extras: ["cebola-roxa", "alface"], molho: ["defumado"] } },
    { id: "frango", nome: "Frango e gorgonzola", escolhas: { pao: "tomate-seco", carne: "frango", queijo: "mussarela", extras: ["alface", "tomate"], molho: ["gorgonzola"] } }
  ]
};
