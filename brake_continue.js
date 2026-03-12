let carros_estacionados=0;
const limitemaximo=10;
console.log('---ininciando verifiação de vagas---');
for(let vaga=1;vaga<10;vaga++){
    if(vaga===4||vaga===7||vaga===3){
        console.log(`vaga ${vaga}:[interditada]-pulando...`);
        continue }
        carros_estacionados++;
        console.log(`vaga ${vaga}:[livre] -> carro estacionado!(total:${carros_estacionados}`)
if(carros_estacionados===limitemaximo){
    console.log("---limite atingido! fechar portão---");
    break;
}
  console.log('relatorio final:o portão de entrada encerrado');
    }
