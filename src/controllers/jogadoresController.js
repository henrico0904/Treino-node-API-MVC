import dados from "../models/dados.js"
const {jogadores} = dados

//pega todos os jogadores
const getAllJogadores = (req,res) =>{
    res.status(200).json({
        total: jogadores.length,
        jogadores: jogadores
    })
}

//pega um jogador especifico pelo ID
const getById = (req, res) =>{
    let id = parseInt(req.params.id)
    const jogador = jogadores.find(j => j.id === id)

    if(jogador){
        res.status(200).json({
            sucess: true,
            jogador: jogador
        })
    }
    res.status(400).json({
        sucess: false,
        message: "Jogador não encontrado"
    })
}

//cria um jogador
const createJogador = (req, res) =>{
    const {nome, timeAtual, anoDraft, ativo, posicao} = req.body
    const timesLista = ["Boston Celtics",
        "Brooklyn Nets",
        "New York Knicks",
        "Philadelphia 76ers",
        "Toronto Raptors",
        "Chicago Bulls",
        "Cleveland Cavaliers",
        "Detroit Pistons",
        "Indiana Pacers",
        "Milwaukee Bucks",
        "Atlanta Hawks",
        "Charlotte Hornets",
        "Miami Heat",
        "Orlando Magic",
        "Washington Wizards",
        "Golden State Warriors",
        "Los Angeles Clippers",
        "Los Angeles Lakers",
        "Phoenix Suns",
        "Sacramento Kings",
        "Dallas Mavericks",
        "Houston Rockets",
        "Memphis Grizzlies",
        "New Orleans Pelicans",
        "San Antonio Spurs",
        "Denver Nuggets",
        "Minnesota Timberwolves",
        "Oklahoma City Thunder",
        "Portland Trail Blazers",
        "Utah Jazz",]
    const posicaoLista = ["armador", "ala armador", "ala", "ala pivo", "pivo"]

     if(!nome) {
        return res.status(400).json({
            sucess: false,
            message: "o campo 'nome' é obrigatório"
        })
     }
     if(!timeAtual || timesLista.includes(time.toLowerCase())){
        return res.status(400).json({
            sucess: false,
            message: `o campo 'timeAtual' é obrigatório e deve conter um desses times ${timesLista.join(", ")}` 
        })
     }
     if(!anoDraft){
        res.status(400).json({
            sucess: false,
            message: "o campo 'anoDraft' é obrigatório"
        })
     }
     if(ativo === undefined){
        return res.status(400).json({
            sucess: false,
            message: "o campo 'ativo' é obrigatório"
        })
     }
     if(!posicao || posicaoLista.includes(posicao.toLowerCase())){
        return res.status(400).json({
            sucess: false,
            message:`o campo 'posicao' é obrigatório e deve conter um desses itens ${posicaoLista.join(", ")}`
        })
     }


    const novoJogador = {
        id: jogadores.length +1,
        nome,
        timeAtual: timeAtual.toLowerCase(),
        anoDraft,
        ativo,
        posicao: posicao.toLowerCase()
    }
    jogadores.push(novoJogador)
    res.status(201).json({
        sucess: true,
        message: "Jogador adicionado com sucesso",
        jogador: novoJogador
    })
}

//deleta um jogador
const deleteJogador = (req, res) =>{
    let id = parseInt(req.params.id)
    const jogadorParaDeletar = jogadores.find(j => j.id === id)

    if(!jogadorParaDeletar){
        return res.status(400).json({
            suvess: false,
            message: "Esse jogador não existe"
        })
    }
    const jogadoresFiltrados = jogadores.filter(j => j.id !== id)
    jogadores.splice(0, jogadores.length, ...jogadoresFiltrados)

    res.status(200).json({
        sucess: true,
        message: "Jogador deletado com sucesso",
        jogadoreDeletado: jogadorParaDeletar
    })
}

//atualiza(update) um jogador
const updateJogador = (req, res) =>{
    const id = parseInt(req.params.id)

    const{nome, timeAtual, anoDraft, ativo, posicao } = req.body

    const timesLista = [
        "Boston Celtics",
        "Brooklyn Nets",
        "New York Knicks",
        "Philadelphia 76ers",
        "Toronto Raptors",
        "Chicago Bulls",
        "Cleveland Cavaliers",
        "Detroit Pistons",
        "Indiana Pacers",
        "Milwaukee Bucks",
        "Atlanta Hawks",
        "Charlotte Hornets",
        "Miami Heat",
        "Orlando Magic",
        "Washington Wizards",
        "Golden State Warriors",
        "Los Angeles Clippers",
        "Los Angeles Lakers",
        "Phoenix Suns",
        "Sacramento Kings",
        "Dallas Mavericks",
        "Houston Rockets",
        "Memphis Grizzlies",
        "New Orleans Pelicans",
        "San Antonio Spurs",
        "Denver Nuggets",
        "Minnesota Timberwolves",
        "Oklahoma City Thunder",
        "Portland Trail Blazers",
        "Utah Jazz",
    ]

    const posicaoLista = ["armador", "ala armador", "ala", "ala pivo", "pivo"]

    if(isNaN(id)) {
        return res.status(400)({
            sucess: false,
            message: " o id deve ser um número válido"
        })
    }
    const jogadorExiste = jogadores.find(j => j.id ===id)

    if(!jogadorExiste) {
        return res.status(400).json({
            sucess: false,
            message: "o jogador não existe"
        })
    }

    if(time){
        if(!timesLista.includes(time.toLowerCase())){
            return res.status(400).json({
                sucess: false,
                message: `o campo 'time' deve ser uma das opções: ${timesLista.join(", ")}`
            })
        }
    }
    if(posicao){
        if(!posicaoLista.includes(posicao.toLowerCase())){
            return res.status(400).json({
                sucess: false,
                message: `o campo 'posicao' deve ter uma das opções: ${posicaoLista.join(", ")} `
            })
        }
    }

    const jogadoresAtualizados = jogadores.map(j => {
        return jogador.id ===id?{
            ...jogador,
            ...(nome && {nome}),
            ...(timeAtual && {timeAtual}),
            ...(anoDraft && {anoDraft}),
            ...(ativo !== undefined && {ativo}),
            ...(posicao && {posicao}),
        }
        : jogador
    })
    
    jogadores.splice(0, jogadores.length, ...jogadoresAtualizados)

    const jogadorNovo = jogadores.find(j => j.id === id)
    res.status(200).json({
        sucess: true,
        message: "Jogador atualizado com sucesso",
        jogador: jogadorNovo
    })

}



export {getAllJogadores, getById, createJogador, deleteJogador, updateJogador}