function agendarConsulta() {

    let nome = document.getElementById("nome").value;
    let especialidade = document.getElementById("especialidade").value;
    let data = document.getElementById("data").value;
    let horario = document.getElementById("horario").value;

    if (!nome || !data || !horario) {
        alert("Por favor, preencha todos os campos");
        return;
    }


    let hora = Number(horario.split(":")[0]);

    if (hora < 7 || hora >= 23) {
        alert("Horário indisponível (08:00 - 22:00)");
        return;
    }


    let partes = data.split("-");
    let dataConsulta = new Date(partes[0], partes[1] - 1, partes[2]);

    let diaSemana = dataConsulta.getDay();

    if (diaSemana === 0 || diaSemana === 6) {
        alert("Não é possível agendar no sábado ou domingo.");
        return;
    }


    localStorage.removeItem("dataConsulta");
    localStorage.removeItem("horarioConsulta");


    localStorage.setItem("dataConsulta", data);
    localStorage.setItem("horarioConsulta", horario);

    document.getElementById("mensagem").innerHTML =
        "Consulta agendada com sucesso para " +
        nome + " - " + especialidade +
        " no dia " + data + " às " + horario + ".";

    verificarLembrete();
}



function verificarLembrete() {

    let dataSalva = localStorage.getItem("dataConsulta");
    let horarioSalvo = localStorage.getItem("horarioConsulta");

    let lembrete = document.getElementById("lembrete");

    if (!dataSalva || !horarioSalvo) {
        lembrete.innerHTML = "";
        return;
    }

    let partes = dataSalva.split("-");
    let consulta = new Date(partes[0], partes[1] - 1, partes[2]);
    let hoje = new Date();

    consulta.setHours(0,0,0,0);
    hoje.setHours(0,0,0,0);

    let diff = Math.round((consulta - hoje) / (1000 * 60 * 60 * 24));


    if (diff < 0) {
        limparConsulta();
        return;
    }

    if (diff === 0) {
        lembrete.innerHTML = "Lembrete: sua consulta é HOJE às " + horarioSalvo + ".";
        return;
    }

    if (diff === 1) {
        lembrete.innerHTML = "Lembrete: sua consulta é AMANHÃ às " + horarioSalvo + ".";
        return;
    }

    lembrete.innerHTML = "";
}



function limparConsulta() {
    localStorage.removeItem("dataConsulta");
    localStorage.removeItem("horarioConsulta");

    document.getElementById("lembrete").innerHTML = "";
    document.getElementById("mensagem").innerHTML = "";
}



window.onload = verificarLembrete;