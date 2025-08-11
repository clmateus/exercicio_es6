const arrayAlunos = [{
    nome: "João",
    nota: 10
},
{
    nome: "Maria",
    nota: 5
},
{
    nome: "José",
    nota: 7
}]

function retornaNotaMaiorOuIgualA6(listaDeAlunos) {
  return listaDeAlunos.filter(aluno => aluno.nota >= 6);
}

const alunosAprovados = retornaNotaMaiorOuIgualA6(arrayAlunos);

console.log(alunosAprovados);